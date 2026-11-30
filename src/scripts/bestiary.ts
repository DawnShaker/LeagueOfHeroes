import { normalizeSearchText } from '../utils/siteSearch';

const form = document.querySelector<HTMLFormElement>('#bestiary-filters');
const count = document.querySelector<HTMLElement>('#bestiary-count');
const rows = [...document.querySelectorAll<HTMLLIElement>('#bestiary-list > li')];
const views = [...document.querySelectorAll<HTMLAnchorElement>('[data-bestiary-view]')];
const query = form?.querySelector<HTMLInputElement>('input[type="search"]');
const reset = form?.querySelector<HTMLButtonElement>('button[type="reset"]');

if (form && count && query && reset) {
  query.value = new URL(location.href).searchParams.get('q') ?? '';

  const searchUrl = (href: string) => {
    const url = new URL(href);
    const value = query.value.trim();
    if (value) url.searchParams.set(query.name, value);
    else url.searchParams.delete(query.name);
    return url;
  };

  const rememberSearch = () => {
    const url = searchUrl(location.href);
    if (url.href !== location.href) history.replaceState(history.state, '', url);
  };

  const refresh = () => {
    const terms = normalizeSearchText(query.value).split(' ').filter(Boolean);
    let visible = 0;
    for (const row of rows) {
      row.hidden = !terms.every(term => row.dataset.search?.includes(term));
      if (!row.hidden) visible++;
    }
    count.textContent = visible ? `Найдено ${visible} из ${rows.length}` : 'Подходящих блоков статистики нет.';
    reset.hidden = !query.value;
    for (const link of views) link.href = searchUrl(link.href).href;
  };

  for (const link of views) link.addEventListener('click', rememberSearch);
  form.addEventListener('submit', event => {
    event.preventDefault();
    rememberSearch();
  });
  form.addEventListener('input', refresh);
  form.addEventListener('reset', () => requestAnimationFrame(() => {
    refresh();
    rememberSearch();
    query.focus();
  }));
  refresh();
  form.hidden = false;
}
