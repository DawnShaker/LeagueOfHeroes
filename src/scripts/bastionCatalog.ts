import { normalizeSearchText } from '../utils/siteSearch';

interface CatalogEntry {
  disclosure: HTMLDetailsElement;
  summary: HTMLElement;
  article: HTMLElement;
  names: string;
}

export function initializeBastionCatalog(root = document.querySelector<HTMLElement>('[data-bastion-catalog]')) {
  if (!root) return;
  const catalog = root;

  const form = catalog.querySelector<HTMLFormElement>('[data-catalog-form]')!;
  const search = form.querySelector<HTMLInputElement>('input[type="search"]')!;
  const filters = form.querySelector<HTMLDetailsElement>('[data-filters]')!;
  const filterCount = filters.querySelector<HTMLElement>('[data-filter-count]')!;
  const resultsCount = form.querySelector<HTMLElement>('[data-results-count]')!;
  const choices = Array.from(form.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
  const results = catalog.querySelector<HTMLElement>('[data-catalog-results]')!;
  const emptyResults = catalog.querySelector<HTMLElement>('[data-empty-results]')!;
  const reader = results.querySelector<HTMLElement>('[data-facility-reader]')!;
  const readerPlaceholder = reader.querySelector<HTMLElement>('[data-reader-placeholder]')!;
  const wideScreen = window.matchMedia('(min-width: 960px)');

  const entries: CatalogEntry[] = Array.from(results.querySelectorAll<HTMLDetailsElement>('[data-facility]'))
    .map(disclosure => ({
      disclosure,
      summary: disclosure.querySelector('summary')!,
      article: disclosure.querySelector('article')!,
      names: Array.from(disclosure.querySelector('[data-facility-names]')!.children)
        .map(name => normalizeSearchText(name.textContent || '')).join(' '),
    }));
  const entriesById = new Map(entries.map(entry => [entry.article.id, entry]));

  let selected: CatalogEntry | undefined;

  function placeSelected() {
    reader.hidden = !wideScreen.matches;
    readerPlaceholder.hidden = Boolean(selected);
    if (!selected) return;

    // Keep one copy of the details for both layouts and for browser find-in-page.
    const target = wideScreen.matches ? reader : selected.disclosure;
    if (selected.article.parentElement === target) return;
    const focused = document.activeElement;
    target.append(selected.article);
    if (focused instanceof HTMLElement && selected.article.contains(focused)) {
      focused.focus({ preventScroll: true });
    }
  }

  function closeSelected(restoreFocus = false) {
    if (!selected) return;
    const entry = selected;
    selected = undefined;
    entry.disclosure.open = false;
    if (entry.article.parentElement !== entry.disclosure) entry.disclosure.append(entry.article);
    readerPlaceholder.hidden = false;
    if (restoreFocus) entry.summary.focus();
  }

  function selectEntry(entry: CatalogEntry) {
    if (entry !== selected) {
      closeSelected();
      selected = entry;
      entry.disclosure.open = true;
    }
    placeSelected();
  }

  function updateResults() {
    const query = normalizeSearchText(search.value);
    const checked = choices.filter(choice => choice.checked);
    const levels = checked.filter(choice => choice.name === 'level').map(choice => choice.value);
    const requirements = checked.filter(choice => choice.name === 'requirement').map(choice => choice.value);
    let count = 0;
    for (const entry of entries) {
      const { level, requirement } = entry.disclosure.dataset;
      const matches = entry.names.includes(query)
        && (!levels.length || levels.includes(level || ''))
        && (!requirements.length || requirements.includes(requirement || ''));
      entry.disclosure.hidden = !matches;
      if (matches) count++;
    }
    if (selected?.disclosure.hidden) closeSelected();
    results.hidden = count === 0;
    emptyResults.hidden = count !== 0;
    resultsCount.textContent = `Показано ${count} из ${entries.length}`;
    filterCount.textContent = `(${checked.length})`;
    filterCount.hidden = checked.length === 0;
  }

  function writeLocation(selection?: CatalogEntry) {
    const url = new URL(window.location.href);
    for (const key of ['q', 'level', 'requirement']) url.searchParams.delete(key);
    if (search.value.trim()) url.searchParams.set('q', search.value.trim());
    for (const choice of choices) {
      if (choice.checked) url.searchParams.append(choice.name, choice.value);
    }
    if (selection) url.hash = selection.article.id;
    else if (!selected && entriesById.has(url.hash.slice(1))) url.hash = catalog.id;
    if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
  }

  function updateFromControls() {
    updateResults();
    writeLocation();
  }

  function revealFragment() {
    const entry = entriesById.get(window.location.hash.slice(1));
    if (!entry) return;
    if (entry.disclosure.hidden) {
      form.reset();
      updateResults();
    }
    selectEntry(entry);
    writeLocation(entry);
    window.requestAnimationFrame(() => entry.article.scrollIntoView({ block: 'start' }));
  }

  function restoreFromLocation() {
    const params = new URLSearchParams(window.location.search);
    search.value = (params.get('q') || '').slice(0, search.maxLength);
    for (const choice of choices) {
      choice.checked = params.getAll(choice.name).includes(choice.value);
    }
    updateResults();
    revealFragment();
  }

  for (const entry of entries) {
    entry.summary.addEventListener('click', event => {
      if (!wideScreen.matches) return;
      event.preventDefault();
      if (entry === selected) {
        closeSelected();
        writeLocation();
        return;
      }
      selectEntry(entry);
      writeLocation(entry);
      if ((event as MouseEvent).detail === 0) entry.article.focus();
      const top = entry.article.getBoundingClientRect().top;
      const scrollMargin = Number.parseFloat(getComputedStyle(entry.article).scrollMarginBlockStart) || 0;
      if (top < scrollMargin || top > window.innerHeight) entry.article.scrollIntoView({ block: 'start' });
    });

    entry.disclosure.addEventListener('toggle', () => {
      if (entry.disclosure.open && !entry.disclosure.hidden && selected !== entry) {
        selectEntry(entry);
        writeLocation(entry);
      } else if (!entry.disclosure.open && selected === entry) {
        closeSelected();
        writeLocation();
      }
    });

    const closeButton = entry.article.querySelector<HTMLButtonElement>('[data-close-facility]')!;
    closeButton.hidden = false;
    closeButton.addEventListener('click', () => {
      closeSelected(true);
      writeLocation();
    });
  }

  catalog.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !(event.target instanceof HTMLElement)) return;
    if (filters.open && filters.contains(event.target)) {
      event.preventDefault();
      filters.open = false;
      filters.querySelector('summary')?.focus();
    } else if (selected && (selected.disclosure.contains(event.target) || selected.article.contains(event.target))) {
      event.preventDefault();
      closeSelected(true);
      writeLocation();
    }
  });

  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('input', updateFromControls);
  form.querySelector('[data-reset-filters]')?.addEventListener('click', () => {
    for (const choice of choices) choice.checked = false;
    updateFromControls();
  });
  emptyResults.querySelector('[data-reset-all]')?.addEventListener('click', () => {
    form.reset();
    updateFromControls();
    search.focus();
  });

  catalog.dataset.enhanced = '';
  form.hidden = false;
  placeSelected();
  restoreFromLocation();
  wideScreen.addEventListener('change', placeSelected);
  window.addEventListener('hashchange', revealFragment);
  window.addEventListener('popstate', restoreFromLocation);
}
