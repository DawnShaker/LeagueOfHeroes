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
  function filter() {
    let count = 0;
    for (const card of cards) {
      const ok = available(card) && (!group.value || card.dataset.group?.split('|').includes(group.value))
        && matchesExplorationQuery(normalizeExplorationQuery(card.dataset.aliases + ' ' + card.textContent), query.value);
      card.hidden = !ok;
      root.querySelector<HTMLAnchorElement>('[data-jump="' + card.id + '"]')!.hidden = !ok;
      if (ok) count++;
    }
    root.querySelector('#skill-count')!.textContent = 'Найдено навыков — ' + count;
    root.querySelector<HTMLElement>('#skill-empty')!.hidden = count !== 0;
  }

  function update() {
    filter();
    const url = new URL(location.href);
    if (query.value && !master) url.searchParams.set('q', query.value);
    else url.searchParams.delete('q');
    if (group.value) url.searchParams.set('group', group.value);
    else url.searchParams.delete('group');
    if (cards.some(c => '#' + c.id === url.hash && c.hidden)) url.hash = '';
    history.replaceState(history.state, '', url);
  }
  function reveal() {
    if (master) {
      const groups = new Set(cards.filter(available).flatMap(c => c.dataset.group!.split('|')));
      for (const option of group.options) option.hidden = !!option.value && !groups.has(option.value);
      if (groups.size && group.selectedOptions[0]?.hidden) group.value = '';
    }
    filter();
    const card = cards.find(c => '#' + c.id === location.hash);
    if (!card || !available(card)) return;
    if (card.hidden) {
      query.value = group.value = '';
      update();
    }
    card.open = true;
    card.querySelector('summary')!.focus({ preventScroll: true });
    card.scrollIntoView({ block: 'start' });
  }
  query.addEventListener('input', update);
  group.addEventListener('change', update);
  root.querySelectorAll('[data-reset]').forEach(b => b.addEventListener('click', () => {
    query.value = group.value = '';
    update();
    query.focus();
  }));
  root.querySelectorAll<HTMLAnchorElement>('[data-jump], a.exploration-permalink').forEach(a =>
    a.addEventListener('click', () => {
      if (a.hash === location.hash && a.pathname === location.pathname) reveal();
    }));
  window.addEventListener('hashchange', reveal);
  root.addEventListener('skills-ready', reveal);
  let closed: HTMLDetailsElement[] = [];
  window.addEventListener('beforeprint', () => {
    closed = cards.filter(c => !c.open && !c.hidden);
    closed.forEach(c => c.open = true);
  });
  window.addEventListener('afterprint', () => closed.forEach(c => c.open = false));
  reveal();
}
