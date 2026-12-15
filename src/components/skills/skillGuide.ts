import { matchesExplorationQuery, normalizeExplorationQuery } from '../../utils/exploration';

export function initSkillGuide() {
  const root = document.querySelector<HTMLElement>('#skill-guide')!;
  const query = root.querySelector<HTMLInputElement>('#skill-query')!;
  const group = root.querySelector<HTMLSelectElement>('#skill-group')!;
  const cards = Array.from(root.querySelectorAll<HTMLDetailsElement>('[data-card]'));
  const master = root.classList.contains('skills-master');
  const path = new URL(location.href);
  const test = master && path.searchParams.get('from') === 'test';
  if (test) {
    const back = root.querySelector<HTMLAnchorElement>('#skill-back')!;
    back.href = '/test/cabinet/test-master/#master-skills';
    back.textContent = '← Кабинет тестового мастера';
  }
  if (!master) query.value = path.searchParams.get('q') ?? '';
  group.value = path.searchParams.get('group') ?? '';
  if (group.selectedIndex < 0) group.selectedIndex = 0;

  const available = (card: HTMLDetailsElement) => !master || !!card.querySelector('.scene:not([hidden])');
  const uses = Array.from(root.querySelectorAll<HTMLDetailsElement>('[data-use]'));
  const seasonal = Array.from(root.querySelectorAll<HTMLDetailsElement>('[data-season]'));
  const destinations = [...cards, ...uses, ...seasonal];
  const examples = cards.map(card => ({
    card,
    section: card.querySelector<HTMLElement>('.skill-examples')!,
    items: uses.filter(item => card.contains(item))
  }));
  function filter() {
    let count = 0;
    const pilot = group.value === 'Пробная игра';
    for (const topic of seasonal) {
      const matchesGroup = !group.value || pilot || (topic.id === 'skill-knowledge' && group.value === 'Изучение');
      topic.hidden = !matchesGroup || !matchesExplorationQuery(
        normalizeExplorationQuery(topic.dataset.aliases + ' ' + topic.textContent), query.value);
    }
    const topics = seasonal.filter(item => !item.hidden).length;
    for (const { card, section, items } of examples) {
      const heading = card.querySelector('summary .exploration-rule-title')!.textContent;
      const prefix = card.dataset.aliases + ' ' + heading + ' ';
      const matches = (body: string) => matchesExplorationQuery(normalizeExplorationQuery(prefix + body), query.value);
      const allowed = available(card);
      const groupMatches = !group.value || card.dataset.group!.split('|').includes(group.value);
      const general = matches(Array.from(card.querySelectorAll(
        ':scope > summary, :scope > .exploration-rule-body > .exploration-rule-text, footer'
      ), el => el.textContent).join(' '));
      for (const item of items) {
        item.hidden = !allowed || (!!group.value && item.dataset.group !== group.value)
          || !(general || matches(item.textContent || ''));
      }
      section.hidden = items.every(item => item.hidden);
      const ok = allowed && groupMatches && (general || !section.hidden);
      card.hidden = !ok;
      root.querySelector<HTMLAnchorElement>('[data-jump="' + card.id + '"]')!.hidden = !ok;
      if (ok) count++;
    }
    root.querySelector('#skill-count')!.textContent = (pilot?'':'Найдено навыков — ' + count)
      + (topics || pilot ? (pilot?'':' · ') + 'Правил пробы — ' + topics : '');
    root.querySelector<HTMLElement>('#skill-empty')!.hidden = count + topics !== 0;
  }

  function update() {
    filter();
    const url = new URL(location.href);
    if (query.value && !master) url.searchParams.set('q', query.value);
    else url.searchParams.delete('q');
    if (group.value) url.searchParams.set('group', group.value);
    else url.searchParams.delete('group');
    if (destinations.some(c => '#' + c.id === url.hash && c.hidden)) url.hash = '';
    history.replaceState(history.state, '', url);
  }
  function reveal() {
    if (master) {
      const groups = new Set(cards.filter(available).flatMap(c => c.dataset.group!.split('|')));
      if (groups.size) groups.add('Пробная игра');
      for (const option of group.options) option.hidden = !!option.value && !groups.has(option.value);
      if (groups.size && group.selectedOptions[0]?.hidden) group.value = '';
    }
    filter();
    const special = [...seasonal, ...root.querySelectorAll<HTMLDetailsElement>('#skill-odds, #knowledge-prep, #skill-basics')]
      .find(el => location.hash === '#' + el.id);
    if (special) {
      if (special.hidden && seasonal.includes(special)) {
        query.value = group.value = '';
        update();
      }
      special.open = true;
      if (special.getClientRects().length) {
        special.querySelector('summary')!.focus({ preventScroll: true });
        special.scrollIntoView({ block: 'start' });
      }
      return;
    }
    const target = destinations.find(c => '#' + c.id === location.hash);
    const card = target?.closest<HTMLDetailsElement>('[data-card]');
    if (!target || !card || !available(card)) return;
    if (card.hidden || target.hidden) {
      query.value = group.value = '';
      update();
    }
    card.open = true;
    target.open = true;
    target.querySelector('summary')!.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }
  query.addEventListener('input', update);
  group.addEventListener('change', update);
  root.querySelectorAll('[data-reset]').forEach(b => b.addEventListener('click', () => {
    query.value = group.value = '';
    update();
    query.focus();
  }));
  root.querySelectorAll<HTMLAnchorElement>('a[href^="#"], a.exploration-permalink, a.use-link').forEach(a =>
    a.addEventListener('click', () => {
      if (a.hash === location.hash && a.pathname === location.pathname) reveal();
    }));
  window.addEventListener('hashchange', reveal);
  root.addEventListener('skills-ready', reveal);
  let closed: HTMLDetailsElement[] = [];
  window.addEventListener('beforeprint', () => {
    closed = [...destinations,...seasonal.filter(c=>!c.hidden).flatMap(c=>Array.from(c.querySelectorAll('details')))]
      .filter(c => !c.open && !c.hidden);
    closed.forEach(c => c.open = true);
  });
  window.addEventListener('afterprint', () => closed.forEach(c => c.open = false));
  reveal();
  // Initial fragment navigation can move focus back to the body after the script runs.
  if (location.hash && document.readyState !== 'complete') {
    window.addEventListener('load', () => {
      if (document.activeElement === document.body) reveal();
    }, { once: true });
  }
}
