import { collectDocumentLinks, documentBodyLimit, documentHref, documentIdPattern, documentsPath, renderDocumentMarkdown } from '../../utils/adminDocumentMarkdown';
import { createDocumentStore, documentVersionPage, type AdminDocument, type DocumentFields, type DocumentSummary, type DocumentVersion } from './adminDocumentsStore';
import { initializeDocumentAttachments } from './adminDocumentAttachments';
import type { LiveDocumentEditor } from './adminDocumentLiveEditor';
import { documentGraphHref } from '../../utils/adminDocumentGraph';
import { documentCanvasHref } from '../../utils/adminDocumentCanvas';

const templates: Record<string, string> = {
  agenda: '## Цель встречи\n\n## Вопросы\n\n- [ ] Первый вопрос\n\n## Материалы\n',
  minutes: '## Участники\n\n## Обсудили\n\n## Решили\n\n## Следующие шаги\n\n- [ ] Действие, ответственный, срок\n',
  decision: '## Решение\n\n## Причина\n\n## Что меняется\n\n## Ответственный и срок\n',
};
const formats: Record<string, [string, string, string]> = {
  heading: ['## ', '', 'Заголовок'], bold: ['**', '**', 'текст'], italic: ['*', '*', 'текст'],
  list: ['- ', '', 'Пункт'], check: ['- [ ] ', '', 'Задача'], quote: ['> ', '', 'Цитата'],
  table: ['', '', '| Вопрос | Решение |\n| --- | --- |\n|  |  |'], link: ['[', '](https://)', 'Текст ссылки'],
};
const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short', timeStyle: 'short' });
const teamHref = (workspace: string, card?: string | null) => {
  const query = new URLSearchParams({ workspace });
  if (card) query.set('card', card);
  return `/test/cabinet/team/?${query}`;
};

export async function initializeAdminDocuments(userId: string, local: boolean) {
  const root = document.querySelector<HTMLElement>('#admin-documents')!;
  const el = <T extends HTMLElement = HTMLElement>(id: string) => root.querySelector<T>(`#docs-${id}`)!;
  const select = (id: string) => el<HTMLSelectElement>(id);
  const input = (id: string) => el<HTMLInputElement>(id);
  const button = (id: string) => el<HTMLButtonElement>(id);
  const editor = el<HTMLFormElement>('editor');
  const body = el<HTMLTextAreaElement>('body');
  const liveMount = el('live-editor');
  const store = createDocumentStore(userId, local);
  const attachments = initializeDocumentAttachments(root, userId, local, text => {
    const end = textSelection().to;
    selectText(end, end);
    insert('\n\n', '\n\n', text);
  });
  const params = new URLSearchParams(location.search);
  const initialId = params.get('doc') ?? '';
  let workspace = params.get('workspace') ?? '';
  let cardFilter = params.get('card') ?? '';
  let workspaces: Awaited<ReturnType<typeof store.workspaces>> = [];
  let cards: Awaited<ReturnType<typeof store.cards>> = [];
  let summaries: DocumentSummary[] = [];
  let current: AdminDocument | null = null;
  let version: DocumentVersion | null = null;
  let latest: AdminDocument | null = null;
  let query = '';
  let matches: Set<string> | null = null;
  let openId = '';
  let expected = 0;
  let change = '';
  let dirty = false;
  let busy = false;
  let writable = false;
  let versionsLoaded = 0;
  let previewTimer: ReturnType<typeof setTimeout>;
  let liveEditor: LiveDocumentEditor | null = null;
  let editorGeneration = 0;
  let visualMode = true;

  el('local').hidden = !local;
  const message = (text: string, kind = '') => {
    const status = el('status');
    status.textContent = text;
    status.hidden = !text;
    status.dataset.kind = kind;
  };
  const beforeLeave = (event: BeforeUnloadEvent) => {
    if (editor.isConnected) { event.preventDefault(); event.returnValue = true; }
  };
  function setDirty(value: boolean) {
    dirty = value;
    if (value) window.addEventListener('beforeunload', beforeLeave);
    else window.removeEventListener('beforeunload', beforeLeave);
  }

  function canLeave() {
    return !dirty || window.confirm('Оставить документ без сохранения?');
  }

  async function action(task: () => Promise<void>) {
    if (busy) return;
    busy = true;
    el('results').setAttribute('aria-busy', 'true');
    const active = document.activeElement as HTMLElement | null;
    try {
      await task();
    } catch (error) {
      const reason = error instanceof Error ? error.message : '';
      const known = {
        admin_document_forbidden: 'Доступ к документам отозван.',
        admin_document_write_forbidden: 'Права изменились. Для сохранения нужна роль редактора или руководителя пространства. Обновите список, чтобы получить новые права.',
        admin_document_card: 'Карточка недоступна в этом пространстве. Выберите другую карточку.',
        admin_document_links: 'Один из связанных документов недоступен. Обновите список и проверьте ссылки.',
        admin_document_conflict: 'Документ уже изменился. Обновите его и попробуйте ещё раз.',
      } as Record<string, string>;
      message(known[reason] ?? 'Не удалось выполнить действие. Повторите попытку. Если ошибка повторяется, проверьте подключение и установку миграции.', 'error');
      if (reason === 'admin_document_forbidden') {
        clearDocument();
        setWorkspaceWrite(false);
        el('layout').hidden = true;
      }
    } finally {
      busy = false;
      el('results').setAttribute('aria-busy', 'false');
      el<HTMLFieldSetElement>('fields').disabled = false;
      liveEditor?.setReadOnly(false);
      button('save').disabled = false;
      if (document.activeElement === document.body && active?.isConnected && active.getClientRects().length) active.focus();
    }
  }

  function option(value: string, label: string) { return new Option(label, value); }

  function updateUrl() {
    const url = new URL(documentsPath, location.origin);
    if (workspace) url.searchParams.set('workspace', workspace);
    if (cardFilter) url.searchParams.set('card', cardFilter);
    if (current) url.searchParams.set('doc', current.id);
    history.replaceState(null, '', url);
    el<HTMLAnchorElement>('team').href = workspace ? teamHref(workspace, cardFilter) : '/test/cabinet/team/';
    el<HTMLAnchorElement>('graph').href = documentGraphHref(workspace, '', current?.id);
    el<HTMLAnchorElement>('canvas').href = documentCanvasHref(workspace, current?.id);
  }

  function documentLink(doc: DocumentSummary, badge = false) {
    const link = document.createElement('a');
    link.href = documentHref(doc.id);
    link.dataset.docOpen = doc.id;
    link.textContent = `${doc.title}${badge && doc.archived ? ' · Архив' : ''}`;
    if (current?.id === doc.id) link.setAttribute('aria-current', 'page');
    return link;
  }

  function renderList() {
    const focused = document.activeElement instanceof HTMLAnchorElement ? document.activeElement.dataset.docOpen : undefined;
    const folders = [...new Set(summaries.map(doc => doc.folder).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ru'));
    const folderFilter = select('folder-filter');
    const chosenFolder = folderFilter.value;
    folderFilter.replaceChildren(option('', 'Все папки'), ...folders.map(folder => option(folder, folder)));
    if (folders.includes(chosenFolder)) folderFilter.value = chosenFolder;
    el('folders').replaceChildren(...folders.map(folder => option(folder, folder)));
    const result = el('results');
    result.replaceChildren();
    const visible = summaries.filter(doc => (input('archive-filter').checked || !doc.archived) &&
      (!folderFilter.value || doc.folder === folderFilter.value) && (!cardFilter || doc.card_id === cardFilter) &&
      (!matches || matches.has(doc.id)));
    const groups = new Map<string, DocumentSummary[]>();
    for (const doc of visible) {
      const group = groups.get(doc.folder) ?? [];
      group.push(doc);
      groups.set(doc.folder, group);
    }
    for (const folder of [...groups.keys()].sort((a, b) => a.localeCompare(b, 'ru'))) {
      const heading = document.createElement('strong');
      heading.textContent = folder || 'Без папки';
      const list = document.createElement('ul');
      for (const doc of groups.get(folder)!.sort((a, b) => a.title.localeCompare(b.title, 'ru'))) {
        const item = document.createElement('li');
        item.append(documentLink(doc, true));
        list.append(item);
      }
      result.append(heading, list);
    }
    if (!visible.length) {
      const empty = document.createElement('p');
      empty.textContent = query || cardFilter || folderFilter.value ? 'Подходящих документов нет.' : 'В этом пространстве пока нет документов.';
      result.append(empty);
    }
    button('clear').hidden = !query;
    el('card-filter').hidden = !cardFilter;
    el('card-filter-label').textContent = cards.find(card => card.id === cardFilter)?.title ?? 'Карточка планёрки';
    if (focused && documentIdPattern.test(focused)) result.querySelector<HTMLElement>(`[data-doc-open="${focused}"]`)?.focus();
  }

  function hideHistory() {
    versionsLoaded = 0;
    version = null;
    el('versions').hidden = true;
    button('history').setAttribute('aria-expanded', 'false');
    el('version-list').replaceChildren();
    el('version-view').hidden = true;
  }

  function showDetail(visible: boolean) {
    el('layout').dataset.detail = String(visible);
    button('to-list').hidden = !visible;
  }

  function renderMarkdown(id: string, source: string) {
    const target = el(id);
    attachments.clearRendered(target);
    return renderDocumentMarkdown(target, source, summaries, attachments.render);
  }

  function renderReading() {
    attachments.setDocument(current?.id ?? null);
    closeTextEditor();
    editor.hidden = true;
    el('reading').hidden = !current;
    el('empty').hidden = Boolean(current);
    el('empty').textContent = writable ? 'Выберите документ или создайте новый.' : 'Выберите документ для чтения.';
    hideHistory();
    showDetail(Boolean(current));
    if (!current) return;
    el('title').textContent = current.title;
    el<HTMLAnchorElement>('local-graph').href = documentGraphHref(current.workspace_id, current.id, current.id);
    el('meta').textContent = [current.archived ? 'Архив' : '', current.folder, current.tags.join(', '),
      `Версия ${current.revision}`, dateFormat.format(new Date(current.updated_at))].filter(Boolean).join(' · ');
    const card = el<HTMLAnchorElement>('card-link');
    card.hidden = !current.card_id;
    if (current.card_id) card.href = teamHref(current.workspace_id, current.card_id);
    const headings = renderMarkdown('content', current.body);
    const outline = el('outline');
    outline.hidden = !headings.length;
    const list = document.createElement('ul');
    for (const heading of headings) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent || 'Раздел';
      item.append(link);
      list.append(item);
    }
    outline.replaceChildren(list);
    const backlinks = summaries.filter(doc => doc.id !== current!.id && doc.linked_ids.includes(current!.id));
    el('backlinks').hidden = !backlinks.length;
    el('backlinks-list').replaceChildren(...backlinks.map(doc => {
      const item = document.createElement('li');
      item.append(documentLink(doc, true));
      return item;
    }));
  }

  function clearDocument() {
    current = latest = version = null;
    editor.reset();
    setDirty(false);
    renderReading();
    for (const target of ['results', 'title', 'meta', 'content', 'preview-body', 'conflict-body', 'version-body', 'version-label', 'outline', 'backlinks-list']) el(target).replaceChildren();
  }

  function setWorkspaceWrite(value: boolean) {
    writable = value;
    button('new').hidden = button('edit').hidden = !value;
    el('read-only').hidden = value;
  }

  async function loadWorkspace(next: string) {
    const [nextSummaries, nextCards, canWrite] = await Promise.all([store.summaries(next), store.cards(next), store.canWrite(next)]);
    summaries = nextSummaries;
    cards = nextCards;
    workspace = next;
    select('workspace').value = next;
    if (!cards.some(card => card.id === cardFilter)) cardFilter = '';
    setWorkspaceWrite(canWrite);
  }

  async function reload() {
    await store.checkAccess();
    workspaces = await store.workspaces();
    const workspacesSelect = select('workspace');
    workspacesSelect.replaceChildren(...workspaces.map(item => option(item.id, item.title)));
    if (!workspaces.length) {
      setWorkspaceWrite(false);
      clearDocument();
      el('layout').hidden = true;
      message('Нет доступных рабочих пространств. Доступ назначается в разделе «Команда».');
      return;
    }
    const next = workspaces.find(item => item.id === (current?.workspace_id ?? workspace)) ?? workspaces[0];
    if (current && current.workspace_id !== next.id) clearDocument();
    await loadWorkspace(next.id);
    if (!writable && !editor.hidden) {
      setDirty(false);
      renderReading();
      editor.reset();
    }
    matches = query ? new Set(await store.search(workspace, query)) : null;
    if (current && !dirty) current = await store.document(current.id);
    renderList();
    if (editor.hidden) renderReading();
    attachments.refreshOpen();
    updateUrl();
    el('layout').hidden = false;
    message('');
  }

  function togglePreview(show: boolean) {
    el('preview').hidden = !show;
    el('edit-panes').classList.toggle('has-preview', show);
    button('toggle-preview').setAttribute('aria-pressed', String(show));
    button('toggle-preview').textContent = show ? 'Скрыть предпросмотр' : 'Предпросмотр';
    if (show) renderMarkdown('preview-body', body.value);
    else liveEditor?.measure();
  }

  function showEditorMode() {
    const ready = Boolean(liveEditor);
    liveMount.hidden = !ready;
    liveMount.dataset.mode = visualMode ? 'visual' : 'source';
    body.hidden = ready;
    el('edit-modes').hidden = !ready;
    el('live-hint').hidden = !ready || !visualMode;
    button('mode-live').setAttribute('aria-pressed', String(ready && visualMode));
    button('mode-source').setAttribute('aria-pressed', String(!ready || !visualMode));
  }

  function closeTextEditor() {
    editorGeneration++;
    clearTimeout(previewTimer);
    liveEditor?.destroy();
    liveEditor = null;
    showEditorMode();
  }

  async function openTextEditor() {
    const generation = editorGeneration;
    const status = el('mode-status');
    status.hidden = true;
    try {
      const { createLiveDocumentEditor } = await import('./adminDocumentLiveEditor');
      if (generation !== editorGeneration || editor.hidden || !editor.isConnected) return;
      const wasFocused = document.activeElement === body;
      const selection = textSelection();
      liveMount.hidden = false;
      liveEditor = createLiveDocumentEditor({
        mount: liveMount, text: body.value, selection, live: visualMode,
        readOnly: el<HTMLFieldSetElement>('fields').disabled, limit: documentBodyLimit,
        onChange: text => { body.value = text; changed(); },
        onLimit: () => message('Превышен предел текста в 100 000 символов.', 'error'),
      });
      showEditorMode();
      if (wasFocused) liveEditor.focus();
    } catch {
      if (generation !== editorGeneration) return;
      showEditorMode();
      status.textContent = 'Визуальный редактор не загрузился. Редактирование Markdown доступно.';
      status.hidden = false;
    }
  }

  function textSelection() {
    return liveEditor?.selection() ?? { from: body.selectionStart, to: body.selectionEnd };
  }

  function selectText(from: number, to: number) {
    if (liveEditor) liveEditor.select(from, to);
    else body.setSelectionRange(from, to);
  }

  function replaceText(text: string, from: number, to: number, selection?: { from: number; to: number }) {
    if (liveEditor) liveEditor.replace(text, from, to, selection);
    else {
      body.setRangeText(text, from, to, 'end');
      if (selection) selectText(selection.from, selection.to);
      changed();
    }
  }

  function focusText() {
    if (!el('preview').hidden && window.matchMedia('(max-width: 48rem)').matches) togglePreview(false);
    if (liveEditor) liveEditor.focus();
    else body.focus();
  }

  function changed() {
    change = '';
    setDirty(true);
    if (!el('preview').hidden) {
      clearTimeout(previewTimer);
      previewTimer = setTimeout(() => renderMarkdown('preview-body', body.value), 160);
    }
  }

  function edit(doc: AdminDocument | null) {
    closeTextEditor();
    editor.reset();
    attachments.setDocument(doc?.id ?? null);
    current = doc;
    openId = doc?.id ?? crypto.randomUUID();
    expected = doc?.revision ?? 0;
    change = '';
    latest = null;
    el('conflict').hidden = true;
    el('editor-title').textContent = doc ? 'Редактирование документа' : 'Новый документ';
    input('edit-title').value = doc?.title ?? '';
    input('edit-folder').value = doc?.folder ?? select('folder-filter').value;
    input('edit-tags').value = doc?.tags.join(', ') ?? '';
    input('edit-archived').checked = doc?.archived ?? false;
    select('edit-card').replaceChildren(option('', 'Без карточки'), ...cards.map(card => option(card.id, card.title + (card.archived ? ' · Архив' : ''))));
    select('edit-card').value = doc?.card_id ?? (doc ? '' : cardFilter);
    select('link-select').replaceChildren(option('', 'Выберите документ'), ...summaries.filter(item => item.id !== doc?.id && !item.archived).map(item => option(item.id, item.title)));
    body.value = doc?.body ?? '';
    togglePreview(false);
    el('empty').hidden = el('reading').hidden = true;
    editor.hidden = false;
    showDetail(true);
    setDirty(false);
    message('');
    input('edit-title').focus();
    void openTextEditor();
  }

  function insert(before: string, after: string, fallback: string, prefixLines = false) {
    const { from: start, to: end } = textSelection();
    const selected = body.value.slice(start, end) || fallback;
    const text = prefixLines ? selected.split('\n').join(`\n${before}`) : selected;
    if (body.value.length - (end - start) + before.length + text.length + after.length > documentBodyLimit) {
      message('Превышен предел текста в 100 000 символов.', 'error');
      return;
    }
    const highlighted = start === end && (before || after)
      ? { from: start + before.length, to: start + before.length + text.length } : undefined;
    replaceText(before + text + after, start, end, highlighted);
    focusText();
  }

  async function save(fields: DocumentFields | null, restore?: number) {
    if (!writable) return;
    const id = restore === undefined ? openId : current!.id;
    const base = restore === undefined ? expected : current!.revision;
    if (restore === undefined) change ||= crypto.randomUUID();
    const token = restore === undefined ? change : crypto.randomUUID();
    try {
      if (restore === undefined) {
        el<HTMLFieldSetElement>('fields').disabled = true;
        liveEditor?.setReadOnly(true);
        button('save').disabled = true;
      }
      await store.save({ id, workspace, revision: base, change: token, fields, restore });
    } catch (error) {
      if (!(error instanceof Error) || error.message !== 'admin_document_conflict' || restore !== undefined) throw error;
      latest = await store.document(id);
      if (!latest) throw error;
      el('conflict-message').textContent = `Коллега сохранил версию ${latest.revision} «${latest.title}». Проверьте её текст ниже. Ваш черновик остался в редакторе.`;
      renderMarkdown('conflict-body', latest.body);
      el('conflict').hidden = false;
      button('accept-latest').focus();
      message('Обнаружена более свежая версия документа.', 'error');
      return;
    }
    current = await store.document(id);
    if (!current) throw new Error('admin_document_forbidden');
    setDirty(false);
    renderReading();
    updateUrl();
    el('title').focus();
    const confirmation = restore === undefined ? 'Документ сохранён.' : `Версия ${restore} восстановлена как версия ${current.revision}.`;
    try {
      await reload();
    } catch (error) {
      if (error instanceof Error && error.message === 'admin_document_forbidden') throw error;
      message(`${confirmation} Список не обновился. Нажмите «Обновить».`, 'error');
      return;
    }
    message(confirmation, 'success');
  }

  editor.addEventListener('input', event => {
    if ((event.target as HTMLElement).matches('#docs-edit-title,#docs-edit-folder,#docs-edit-tags,#docs-edit-archived,#docs-edit-card,#docs-body')) changed();
  });
  editor.addEventListener('submit', event => {
    event.preventDefault();
    if (!writable || editor.hidden) return;
    void action(async () => {
      const title = input('edit-title').value.trim();
      if (!title) { message('Введите название документа.', 'error'); input('edit-title').focus(); return; }
      const tags = [...new Set(input('edit-tags').value.split(',').map(tag => tag.trim()).filter(Boolean))];
      if (tags.length > 20 || tags.some(tag => tag.length > 40)) {
        message('Можно указать до 20 меток, по 40 символов в каждой.', 'error');
        input('edit-tags').focus();
        return;
      }
      const linked_ids = collectDocumentLinks(body.value, summaries).filter(id => id !== openId);
      if (linked_ids.length > 200) { message('Можно связать до 200 документов.', 'error'); return; }
      const folder = input('edit-folder').value.split('/').map(part => part.trim()).filter(Boolean).join(' / ');
      if (folder.length > 240) { message('Путь папки ограничен 240 символами.', 'error'); input('edit-folder').focus(); return; }
      await save({ title, folder, tags,
        body: body.value, card_id: select('edit-card').value || null, archived: input('edit-archived').checked, linked_ids });
    });
  });
  button('accept-latest').addEventListener('click', () => {
    if (busy || !latest) return;
    expected = latest.revision;
    change = '';
    editor.requestSubmit();
  });
  button('toggle-preview').addEventListener('click', () => togglePreview(el('preview').hidden));
  for (const [id, visual] of [['mode-live', true], ['mode-source', false]] as const) {
    button(id).addEventListener('click', () => {
      if (!liveEditor || visualMode === visual) return;
      visualMode = visual;
      liveEditor.mode(visual);
      showEditorMode();
      if (!el('preview').hidden && window.matchMedia('(max-width: 48rem)').matches) togglePreview(false);
    });
  }
  button('use-template').addEventListener('click', () => {
    const template = templates[select('template').value];
    if (template) {
      selectText(body.value.length, body.value.length);
      insert(body.value ? '\n\n' : '', '', template);
    }
  });
  const toolbar = el('format-toolbar');
  const formatControls = [...toolbar.querySelectorAll<HTMLButtonElement>('[data-doc-format]')];
  if (!('focusGroup' in HTMLElement.prototype)) {
    const rememberButton = (index: number) => formatControls.forEach((control, position) => { control.tabIndex = position === index ? 0 : -1; });
    rememberButton(0);
    toolbar.addEventListener('focusin', event => {
      const index = formatControls.indexOf(event.target as HTMLButtonElement);
      if (index !== -1) rememberButton(index);
    });
    toolbar.addEventListener('keydown', event => {
      const index = formatControls.indexOf(event.target as HTMLButtonElement);
      const count = formatControls.length;
      if (index === -1 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const offset = event.key === 'ArrowLeft' ? -1 : 1;
      const direction = getComputedStyle(toolbar).direction === 'rtl' ? -1 : 1;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? count - 1 : (index + offset * direction + count) % count;
      event.preventDefault();
      formatControls[next].focus();
    });
  }
  formatControls.forEach(control => control.addEventListener('click', () => {
    const format = control.dataset.docFormat ?? '';
    const [before, after, fallback] = formats[format];
    const { from, to } = textSelection();
    if (format === 'table') {
      selectText(to, to);
      insert('\n\n', '\n\n', fallback);
      return;
    }
    const block = ['heading', 'list', 'check', 'quote'].includes(format);
    if (block) {
      const start = from === 0 ? 0 : body.value.lastIndexOf('\n', from - 1) + 1;
      const cursorEnd = to > from && body.value[to - 1] === '\n' ? to - 1 : to;
      const nextLine = body.value.indexOf('\n', cursorEnd);
      selectText(start, nextLine === -1 ? body.value.length : nextLine);
    }
    insert(before, after, fallback, block);
  }));
  button('insert-link').addEventListener('click', () => {
    const doc = summaries.find(item => item.id === select('link-select').value);
    if (!doc) return;
    const { from, to } = textSelection();
    const label = (body.value.slice(from, to) || doc.title).replace(/[\\\[\]]/g, '\\$&').replace(/\s+/g, ' ');
    if (body.value.length - (to - from) + label.length + documentHref(doc.id).length + 4 > documentBodyLimit) {
      message('Превышен предел текста в 100 000 символов.', 'error');
      return;
    }
    replaceText(`[${label}](${documentHref(doc.id)})`, from, to);
    focusText();
  });
  input('import').addEventListener('change', () => void action(async () => {
    if (!writable || editor.hidden) return;
    const control = input('import');
    const file = control.files?.[0];
    control.value = '';
    if (!file) return;
    if (!/\.m(?:d|arkdown)$/i.test(file.name) || file.size > documentBodyLimit * 4) {
      message('Выберите файл Markdown размером до 400 КБ.', 'error'); return;
    }
    const text = await file.text();
    if (text.length > documentBodyLimit) { message('Превышен предел текста в 100 000 символов.', 'error'); return; }
    if (body.value && !window.confirm('Заменить текущий текст содержимым файла?')) return;
    if (!input('edit-title').value) input('edit-title').value = file.name.replace(/\.[^.]+$/, '').slice(0, 180);
    replaceText(text, 0, body.value.length);
    message('Текст загружен. Сохраните документ.');
  }));

  root.addEventListener('click', event => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[data-doc-open]');
    if (!(event instanceof MouseEvent) || !link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!canLeave()) return;
    void action(async () => {
      const found = await store.document(link.dataset.docOpen!);
      if (!found || found.workspace_id !== workspace) { message('Документ недоступен.', 'error'); return; }
      current = found;
      setDirty(false);
      renderReading();
      renderList();
      updateUrl();
      message('');
      el('title').focus();
    });
  });
  button('new').addEventListener('click', () => { if (writable && !busy && canLeave()) edit(null); });
  button('edit').addEventListener('click', () => { if (writable && !busy && current) edit(current); });
  button('cancel').addEventListener('click', () => {
    if (busy || !canLeave()) return;
    setDirty(false);
    renderReading();
    updateUrl();
    (current ? button('edit') : button('new')).focus();
    message('');
  });
  button('to-list').addEventListener('click', () => {
    if (busy || !canLeave()) return;
    if (!editor.hidden) { setDirty(false); renderReading(); updateUrl(); }
    showDetail(false);
    (el('results').querySelector('a[aria-current]') as HTMLElement | null ?? input('query')).focus();
  });
  button('refresh').addEventListener('click', () => void action(reload));
  select('workspace').addEventListener('change', () => {
    const next = select('workspace').value;
    select('workspace').value = workspace;
    if (busy || !canLeave()) return;
    void action(async () => {
      await loadWorkspace(next);
      current = null;
      cardFilter = query = input('query').value = select('folder-filter').value = '';
      matches = null;
      setDirty(false);
      renderReading();
      renderList();
      updateUrl();
      message('');
    });
  });
  el('search').addEventListener('submit', event => {
    event.preventDefault();
    void action(async () => {
      const term = input('query').value.trim();
      matches = term ? new Set(await store.search(workspace, term)) : null;
      query = term;
      renderList();
      message('');
    });
  });
  button('clear').addEventListener('click', () => {
    if (busy) return;
    query = input('query').value = '';
    matches = null;
    renderList();
    input('query').focus();
  });
  select('folder-filter').addEventListener('change', renderList);
  input('archive-filter').addEventListener('change', renderList);
  button('clear-card').addEventListener('click', () => { cardFilter = ''; renderList(); updateUrl(); input('query').focus(); });
  button('copy').addEventListener('click', () => void action(async () => {
    if (!current) return;
    await navigator.clipboard.writeText(new URL(documentHref(current.id), location.origin).href);
    message('Ссылка скопирована.', 'success');
  }));
  button('export').addEventListener('click', () => {
    if (!current) return;
    const link = document.createElement('a');
    const url = URL.createObjectURL(new Blob([current.body], { type: 'text/markdown;charset=utf-8' }));
    link.href = url;
    link.download = `${current.title.replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')}.md`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  async function moreVersions() {
    const rows = await store.versions(current!.id, versionsLoaded);
    let list = el('version-list').querySelector('ol');
    if (!list) list = el('version-list').appendChild(document.createElement('ol'));
    for (const row of rows) {
      const item = document.createElement('li');
      const open = document.createElement('button');
      open.type = 'button'; open.className = 'ghost-button';
      open.textContent = `Версия ${row.revision} · ${row.author_name} · ${dateFormat.format(new Date(row.created_at))}${row.restored_from ? ` · из версии ${row.restored_from}` : ''}`;
      open.addEventListener('click', () => void action(async () => {
        version = await store.version(current!.id, row.revision);
        if (!version) { message('Версия недоступна.', 'error'); return; }
        el('version-label').textContent = `Версия ${row.revision} · ${version.snapshot.title}`;
        renderMarkdown('version-body', version.snapshot.body);
        button('restore').hidden = !writable || version.revision === current!.revision;
        el('version-view').hidden = false;
        el('version-label').focus();
      }));
      item.append(open);
      list.append(item);
    }
    versionsLoaded += rows.length;
    button('more-versions').hidden = rows.length < documentVersionPage;
  }

  button('history').addEventListener('click', () => void action(async () => {
    if (!current) return;
    if (!el('versions').hidden) { hideHistory(); return; }
    await moreVersions();
    el('versions').hidden = false;
    button('history').setAttribute('aria-expanded', 'true');
  }));
  button('more-versions').addEventListener('click', () => void action(moreVersions));
  button('restore').addEventListener('click', () => {
    if (!writable || busy || !version || !window.confirm(`Создать новую версию из версии ${version.revision}?`)) return;
    const revision = version.revision;
    void action(() => save(null, revision));
  });

  window.addEventListener('pageshow', event => {
    if (!event.persisted) return;
    if (editor.hidden) renderReading();
    else if (!el('preview').hidden) renderMarkdown('preview-body', body.value);
    if (latest && !el('conflict').hidden) renderMarkdown('conflict-body', latest.body);
    attachments.refreshOpen();
  });

  await action(async () => {
    if (documentIdPattern.test(initialId)) current = await store.document(initialId.toLowerCase());
    await reload();
    if (initialId && !current) message('Документ недоступен.', 'error');
  });
}
