import { documentHref, documentIdPattern, documentsPath } from '../../utils/adminDocumentMarkdown';
import { documentGraphHref, layoutDocumentGraph, projectDocumentGraph, type GraphDocument } from '../../utils/adminDocumentGraph';
import { createDocumentStore } from './adminDocumentsStore';
import { createDocumentGraphDiagram } from './adminDocumentGraphDiagram';

const relationPage = 20;

export async function initializeAdminDocumentGraph(userId: string, local: boolean) {
  const root = document.querySelector<HTMLElement>('#admin-document-graph')!;
  const el = <T extends HTMLElement = HTMLElement>(id: string) => root.querySelector<T>(`#docgraph-${id}`)!;
  const select = (id: string) => el<HTMLSelectElement>(id);
  const input = (id: string) => el<HTMLInputElement>(id);
  const diagram = createDocumentGraphDiagram(root);
  const store = createDocumentStore(userId, local);
  const params = new URLSearchParams(location.search);
  const initial = (key: string, max = 180) => (params.get(key) ?? '').slice(0, max);
  const from = initial('from', 36).toLowerCase();
  let workspace = initial('workspace', 36).toLowerCase();
  let documents: GraphDocument[] = [];
  let byId = new Map<string, GraphDocument>();
  let projection: ReturnType<typeof projectDocumentGraph>;
  let relationOffset = 0;
  let busy = false;

  function status(text: string, kind = '') {
    const message = el('status');
    message.textContent = text;
    message.hidden = !text;
    message.dataset.kind = kind;
  }

  function filters() {
    return {
      focus: select('focus').value, depth: Number(select('depth').value) || 1,
      query: input('query').value.trim(), folder: select('folder').value,
      tag: select('tag').value, archive: input('archive').checked,
    };
  }

  function syncNavigation(config: ReturnType<typeof filters>) {
    const url = new URL(documentGraphHref(workspace, config.focus, from && byId.has(from) ? from : ''), location.origin);
    if (config.focus && config.depth !== 1) url.searchParams.set('depth', String(config.depth));
    if (config.query) url.searchParams.set('q', config.query);
    if (config.folder) url.searchParams.set('folder', config.folder);
    if (config.tag) url.searchParams.set('tag', config.tag);
    if (config.archive) url.searchParams.set('archive', '1');
    history.replaceState(null, '', url);

    const back = el<HTMLAnchorElement>('return');
    back.href = byId.has(from) ? documentHref(from) : `${documentsPath}?${new URLSearchParams({ workspace })}`;
    back.textContent = byId.has(from) ? 'К документу' : 'К документам';
  }

  function link(text: string, doc: GraphDocument) {
    const anchor = document.createElement('a');
    anchor.href = documentHref(doc.id);
    anchor.textContent = text;
    return anchor;
  }

  function renderDirection(container: HTMLElement, title: string, ids: string[]) {
    if (!ids.length) return;
    const heading = document.createElement('p');
    heading.textContent = `${title} · ${ids.length}`;
    const list = document.createElement('ul');
    for (const id of ids) {
      const target = byId.get(id)!;
      const item = document.createElement('li');
      item.append(link(target.title, target));
      list.append(item);
    }
    container.append(heading, list);
  }

  function relationItem(doc: GraphDocument) {
    const item = document.createElement('li');
    const details = document.createElement('details');
    details.className = 'docgraph-relation';
    const summary = document.createElement('summary');
    const connections = projection.links.get(doc.id)!;
    summary.textContent = `${doc.title}${doc.archived ? ' · Архив' : ''} · Входящие ${connections.incoming.length} · Исходящие ${connections.outgoing.length}`;
    if (doc.folder) summary.title = doc.folder;
    details.append(summary);
    details.addEventListener('toggle', () => {
      if (!details.isConnected || !details.open || details.childElementCount > 1) return;
      const actions = document.createElement('div');
      actions.className = 'docgraph-bar';
      const open = link('Открыть документ', doc);
      open.className = 'ghost-button';
      open.setAttribute('aria-label', `Открыть документ «${doc.title}»`);
      actions.append(open);
      if (projection.focus?.id !== doc.id) {
        const localGraph = document.createElement('button');
        localGraph.type = 'button';
        localGraph.className = 'ghost-button';
        localGraph.textContent = 'Связи документа';
        localGraph.setAttribute('aria-label', `Связи документа «${doc.title}»`);
        localGraph.addEventListener('click', () => {
          select('focus').value = doc.id;
          render();
          el('title').focus();
        });
        actions.append(localGraph);
      }
      details.append(actions);
      renderDirection(details, 'Этот документ ссылается на', connections.outgoing);
      renderDirection(details, 'На этот документ ссылаются', connections.incoming);
    });
    item.append(details);
    return item;
  }

  function appendRelations() {
    const items = projection.nodes.slice(relationOffset, relationOffset + relationPage).map(relationItem);
    el('relation-list').append(...items);
    relationOffset += items.length;
    el('more').hidden = relationOffset >= projection.nodes.length;
    return items[0]?.querySelector('summary');
  }

  function render() {
    status('');
    const config = filters();
    projection = projectDocumentGraph(documents, config);
    const { nodes, edges, focus } = projection;
    el('depth-field').hidden = !config.focus;
    el('title').textContent = focus ? `Связи документа «${focus.title}»` : 'Граф рабочего пространства';
    el('result').hidden = false;
    el('visual').hidden = nodes.length === 0;
    el('alternative').hidden = nodes.length === 0;
    relationOffset = 0;
    el('relation-list').replaceChildren();
    if (nodes.length) {
      const layout = layoutDocumentGraph(projection);
      const limited = layout.nodes.length !== nodes.length || layout.edges.length !== edges.length;
      el('count').textContent = `Документов ${nodes.length} · Связей ${edges.length}${limited
        ? `. На схеме ${layout.nodes.length} документов и ${layout.edges.length} связей. Полная выборка доступна в списке связей.` : ''}`;
      diagram.render(layout, config.focus);
      appendRelations();
    } else {
      diagram.clear();
      el('count').textContent = documents.length ? 'Подходящих документов нет. Измените фильтры.' : 'В рабочем пространстве пока нет документов.';
    }
    syncNavigation(config);
  }

  function setOptions(config: ReturnType<typeof filters>) {
    const ordered = [...documents].sort((a, b) => a.title.localeCompare(b.title, 'ru') || a.folder.localeCompare(b.folder, 'ru'));
    select('focus').replaceChildren(new Option('Всё пространство', ''), ...ordered.map(doc =>
      new Option([doc.title, doc.folder, doc.archived ? 'Архив' : ''].filter(Boolean).join(' · '), doc.id)));
    const fill = (id: 'folder' | 'tag', all: string, values: string[]) => {
      const options = [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
      select(id).replaceChildren(new Option(all, ''), ...options.map(value => new Option(value, value)));
      select(id).value = options.includes(config[id]) ? config[id] : '';
    };
    fill('folder', 'Все папки', documents.map(doc => doc.folder));
    fill('tag', 'Все метки', documents.flatMap(doc => doc.tags));
    select('focus').value = byId.has(config.focus) ? config.focus : '';
    select('depth').value = config.depth >= 1 && config.depth <= 4 ? String(config.depth) : '1';
    input('query').value = config.query;
    input('archive').checked = config.archive;
  }

  function clearResult() {
    documents = [];
    byId.clear();
    el('result').hidden = true;
    el('relation-list').replaceChildren();
    diagram.clear();
  }

  async function load(requested: string, config: ReturnType<typeof filters>) {
    if (busy) return;
    busy = true;
    latestRequest = config;
    const workspaceInput = select('workspace');
    const refresh = el<HTMLButtonElement>('refresh');
    const fields = el<HTMLFieldSetElement>('fields');
    const apply = el<HTMLButtonElement>('apply');
    const reset = el<HTMLButtonElement>('reset');
    const wasWorkspace = document.activeElement === workspaceInput;
    refresh.setAttribute('aria-disabled', 'true');
    workspaceInput.disabled = fields.disabled = apply.disabled = reset.disabled = true;
    el('result').hidden = true;
    status('Загружаем связи…');
    try {
      await store.checkAccess();
      const workspaces = await store.workspaces();
      workspaceInput.replaceChildren(...workspaces.map(item => new Option(item.title, item.id)));
      if (!workspaces.length) {
        el('controls').hidden = true;
        clearResult();
        status('Нет доступных рабочих пространств. Доступ назначается в разделе «Команда».');
        return;
      }
      const next = workspaces.find(item => item.id === requested) ?? workspaces[0];
      workspaceInput.value = next.id;
      documents = await store.summaries(next.id);
      workspace = next.id;
      byId = new Map(documents.map(doc => [doc.id, doc]));
      setOptions(config);
      el('controls').hidden = false;
      render();
      if (config.focus && !byId.has(config.focus)) status('Документ для локального графа недоступен. Открыт общий граф.');
    } catch (error) {
      clearResult();
      el('controls').hidden = true;
      const denied = error instanceof Error && error.message === 'admin_document_forbidden';
      status(denied ? 'Доступ к документам отозван.' : 'Не удалось загрузить граф. Нажмите «Обновить», чтобы повторить.', 'error');
    } finally {
      busy = false;
      refresh.removeAttribute('aria-disabled');
      workspaceInput.disabled = fields.disabled = apply.disabled = reset.disabled = false;
      if (wasWorkspace && !el('controls').hidden) workspaceInput.focus();
    }
  }

  const defaults = { focus: '', depth: 1, query: '', folder: '', tag: '', archive: false };
  let latestRequest = { ...defaults,
    focus: documentIdPattern.test(initial('focus', 36)) ? initial('focus', 36).toLowerCase() : '',
    depth: Number(params.get('depth')), query: initial('q'), folder: initial('folder', 240),
    tag: initial('tag', 40), archive: params.get('archive') === '1',
  };

  el('refresh').addEventListener('click', () => void load(workspace, el('controls').hidden ? latestRequest : filters()));
  select('workspace').addEventListener('change', () => {
    workspace = select('workspace').value;
    void load(workspace, defaults);
  });
  select('focus').addEventListener('change', () => { el('depth-field').hidden = !select('focus').value; });
  el('filters').addEventListener('submit', event => { event.preventDefault(); if (!busy) render(); });
  el('reset').addEventListener('click', () => {
    if (busy) return;
    setOptions({ ...defaults, focus: select('focus').value });
    render();
  });
  el('more').addEventListener('click', () => { appendRelations()?.focus(); });
  await load(workspace, latestRequest);
}
