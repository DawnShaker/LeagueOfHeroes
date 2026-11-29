import { normalizeMaterialSearch } from '../utils/materialCatalog.ts';

function initSpeciesCatalog() {
  const form = document.querySelector<HTMLFormElement>('#species-filters');
  const catalog = document.querySelector<HTMLElement>('#species-catalog');
  if (!form || !catalog) return;

  const search = form.querySelector<HTMLInputElement>('#species-search')!;
  const source = form.querySelector<HTMLSelectElement>('#source-filter')!;
  const size = form.querySelector<HTMLSelectElement>('#size-filter')!;
  const list = form.querySelector<HTMLInputElement>('[value=list]')!;
  const gallery = form.querySelector<HTMLInputElement>('[value=gallery]')!;
  const wideScreen = window.matchMedia('(min-width: 768px)');
  const status = document.querySelector<HTMLElement>('#species-count')!;
  const empty = document.querySelector<HTMLElement>('#species-empty')!;
  const reset = document.querySelector<HTMLButtonElement>('#species-reset')!;
  const entries = [...catalog.querySelectorAll<HTMLLIElement>('li')].map(row => ({
    row,
    link: row.querySelector<HTMLAnchorElement>('[data-species-href]')!,
    name: row.dataset.search ?? '',
    source: row.dataset.source,
    sizes: row.dataset.sizes?.split('|') ?? [],
    variant: row.hasAttribute('data-variant'),
  }));
  let announcement: number | undefined;

  function render(announce = false) {
    const terms = normalizeMaterialSearch(search.value).split(' ').filter(Boolean);
    const filtered = terms.length > 0 || !!source.value || !!size.value;
    catalog!.dataset.view = gallery.checked ? 'gallery' : 'list';
    let count = 0;

    for (const entry of entries) {
      const { row, link } = entry;
      row.hidden = (entry.variant && !filtered)
        || !terms.every(term => entry.name.includes(term))
        || (!!source.value && source.value !== entry.source)
        || (!!size.value && !entry.sizes.includes(size.value));
      if (row.hidden) continue;

      count++;
      const target = new URL(link.dataset.speciesHref!, location.origin);
      target.searchParams.set('catalog', location.search + '#' + row.id);
      link.href = target.pathname + target.search;

      const portrait = gallery.checked && link.querySelector<HTMLTemplateElement>('template');
      if (portrait) {
        const image = portrait.content.querySelector('img')!.cloneNode(true) as HTMLImageElement;
        if (count === 1) {
          image.loading = 'eager';
          image.fetchPriority = 'high';
        }
        portrait.replaceWith(image);
      }
    }

    reset.hidden = !filtered && !search.value;
    empty.hidden = count > 0;
    const message = filtered ? `Найдено: ${count}` : `Видов: ${count}`;
    window.clearTimeout(announcement);
    if (announce) announcement = window.setTimeout(() => { status.textContent = message; }, 180);
    else status.textContent = message;
  }

  function restoreResult() {
    const id = location.hash.slice(1) || history.state?.speciesResult;
    if (!id) return;
    const entry = entries.find(({ row }) => row.id === id && !row.hidden);
    if (!entry) return;
    requestAnimationFrame(() => {
      entry.link.focus({ preventScroll: true });
      entry.link.scrollIntoView({ block: 'nearest' });
    });
  }

  function selectView(view: string | null) {
    gallery.checked = view === 'gallery' || (view !== 'list' && wideScreen.matches);
    list.checked = !gallery.checked;
  }

  function readLocation() {
    const params = new URLSearchParams(location.search);
    search.value = params.get('q') ?? '';
    source.value = params.get('source') ?? '';
    size.value = params.get('size') ?? '';
    if (source.selectedIndex === -1) source.value = '';
    if (size.selectedIndex === -1) size.value = '';
    selectView(params.get('view'));
    render();
    restoreResult();
  }

  function update(view?: string) {
    const url = new URL(location.href);
    for (const [key, value] of Object.entries({
      q: search.value.trim(),
      source: source.value,
      size: size.value,
    })) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (view) url.searchParams.set('view', view);
    url.hash = '';
    if (url.href !== location.href) history.replaceState({ ...history.state, speciesResult: null }, '', url);
    render(true);
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    update();
  });
  search.addEventListener('input', () => update());
  for (const control of [source, size]) control.addEventListener('change', () => update());
  for (const control of [list, gallery]) control.addEventListener('change', () => update(control.value));
  reset.addEventListener('click', () => {
    search.value = source.value = size.value = '';
    search.focus();
    update();
  });
  catalog.addEventListener('click', event => {
    if (!(event.target instanceof Element) || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const entry = event.target.closest('[data-species-href]')?.closest('li');
    if (entry) history.replaceState({ ...history.state, speciesResult: entry.id }, '');
  });
  window.addEventListener('popstate', readLocation);
  window.addEventListener('pageshow', event => { if (event.persisted) restoreResult(); });
  wideScreen.addEventListener('change', () => {
    const wasGallery = gallery.checked;
    selectView(new URLSearchParams(location.search).get('view'));
    if (gallery.checked !== wasGallery) render();
  });

  document.querySelector<HTMLElement>('#species-search-controls')!.hidden = false;
  document.querySelector<HTMLElement>('#species-catalog-status')!.hidden = false;
  readLocation();
}

initSpeciesCatalog();
