import { canvasAttachmentFile, canvasDocumentFile, canvasFileTarget, canvasLimits, documentCanvasHref, parseDocumentCanvas,
  safeCanvasUrl, translateCanvasDocuments, type CanvasEdge, type CanvasNode, type DocumentCanvas } from '../../utils/adminDocumentCanvas';
import { attachmentFromKey, type DocumentAttachment } from '../../utils/adminDocumentFiles';
import { documentHref, documentsPath, renderDocumentMarkdown } from '../../utils/adminDocumentMarkdown';
import { createDocumentFileStore } from './adminDocumentFileStore';
import { createDocumentStore, type DocumentSummary } from './adminDocumentsStore';
import { canvasVersionPage, createCanvasStore, type CanvasSummary, type SavedCanvas } from './adminDocumentCanvasStore';
import { createCanvasStage } from './adminDocumentCanvasStage';

const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'short', timeStyle: 'short' });
const emptyCanvas = (): DocumentCanvas => ({ nodes: [], edges: [] });
const nodeColors = ['Без цвета', 'Красный', 'Оранжевый', 'Жёлтый', 'Зелёный', 'Голубой', 'Фиолетовый'];
const coordinateFields = ['x', 'y', 'width', 'height'] as const;

export async function initializeAdminDocumentCanvas(userId: string, local: boolean) {
  const root = document.querySelector<HTMLElement>('#admin-document-canvas')!;
  const el = <T extends HTMLElement = HTMLElement>(id: string) => root.querySelector<T>(`#doccanvas-${id}`)!;
  const select = (id: string) => el<HTMLSelectElement>(id);
  const input = (id: string) => el<HTMLInputElement>(id);
  const button = (id: string) => el<HTMLButtonElement>(id);
  const text = el<HTMLTextAreaElement>('text');
  const editor = el('editor');
  const library = el('library');
  const docStore = createDocumentStore(userId, local);
  const fileStore = createDocumentFileStore(userId, local);
  const store = createCanvasStore(userId, local);
  const params = new URLSearchParams(location.search);
  const origin = params.get('from') ?? '';
  let workspace = '';
  let documents: DocumentSummary[] = [];
  let byId = new Map<string, DocumentSummary>();
  let saved: CanvasSummary[] = [];
  let draft = emptyCanvas();
  let id = '', change = '', nodeId = '', edgeId = '';
  let revision = 0, restore: number | null = null, historyOffset = 0;
  let dirty = false, busy = false, conflict = false;
  let writable = false;
  let fileEpoch = 0;
  let fileChoices: DocumentAttachment[] = [];
  const fileLists = new Map<string, DocumentAttachment[]>();
  const imageUrls = new Map<string, string>();

  function status(message: string, error = false) {
    const target = el('status');
    target.hidden = !message;
    target.textContent = message;
    target.dataset.kind = error ? 'error' : '';
  }

  function setDirty(value: boolean) {
    dirty = value;
    if (value) window.addEventListener('beforeunload', beforeUnload);
    else window.removeEventListener('beforeunload', beforeUnload);
  }
  function beforeUnload(event: BeforeUnloadEvent) {
    if (!root.isConnected) return;
    event.preventDefault();
    event.returnValue = true;
  }
  const canLeave = () => !dirty || window.confirm('Оставить холст без сохранения правок?');
  const activeNode = () => draft.nodes.find(node => node.id === nodeId);
  const activeEdge = () => draft.edges.find(edge => edge.id === edgeId);
  const opened = () => Boolean(id) && !editor.hidden && !busy && !stage.dragging();
  const editable = () => writable && opened();

  async function action(run: () => Promise<void>) {
    if (busy || stage.dragging()) return;
    const focused = document.activeElement as HTMLElement | null;
    busy = true;
    editor.setAttribute('aria-busy', 'true');
    editor.inert = true;
    for (const control of [select('workspace'), select('boards'), button('new'), input('import')]) control.disabled = true;
    button('refresh').setAttribute('aria-disabled', 'true');
    try { await run(); }
    catch (error) {
      const message = error instanceof Error ? error.message : '';
      if (message === 'admin_document_forbidden') {
        documents = []; byId.clear(); saved = []; cleanEditor(); library.hidden = true;
        status('Доступ к холстам отозван.', true);
      } else if (message === 'admin_document_write_forbidden') {
        status('Права изменились. Для сохранения нужна роль редактора или руководителя пространства.', true);
      } else status(message.startsWith('admin_canvas_') || !message
        ? 'Не удалось выполнить действие с холстом. Проверьте подключение и попробуйте ещё раз.'
        : message, true);
    } finally {
      busy = false;
      editor.inert = false;
      editor.removeAttribute('aria-busy');
      for (const control of [select('workspace'), select('boards'), button('new'), input('import')]) control.disabled = false;
      button('refresh').removeAttribute('aria-disabled');
      if (conflict && !el('conflict').hidden) button('open-latest').focus();
      else if (document.activeElement === document.body && focused?.isConnected && focused.getClientRects().length) focused.focus();
    }
  }

  function draftChange() { change = ''; setDirty(true); updateRevision(); }

  function updateRevision() {
    el('revision').textContent = `${revision ? `Версия ${revision}` : 'Новый холст'}${restore ? ` · на основе версии ${restore}` : ''}${dirty ? ' · Есть несохранённые правки' : ''}`;
  }

  function fileTarget(node: Extract<CanvasNode, { type: 'file' }>) {
    const ref = canvasFileTarget(node.file);
    const attachment = ref?.key ? attachmentFromKey(ref.key) : null;
    const doc = ref && (!ref.key || attachment) ? byId.get(ref.documentId) : undefined;
    return { doc, attachment, path: node.file };
  }

  function name(node: CanvasNode) {
    if (node.type === 'group') return node.label?.trim() || 'Группа';
    if (node.type === 'text') return node.text.trim().split('\n')[0].replace(/^#+\s+/, '').slice(0, 80) || 'Текст';
    if (node.type === 'link') { const url = safeCanvasUrl(node.url); return url ? new URL(url).host : 'Веб-ссылка'; }
    const { doc, attachment } = fileTarget(node);
    return doc ? attachment?.name ?? doc.title : node.file.split(/[\\/]/).at(-1) || 'Файл';
  }

  function anchor(href: string, label: string) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    return a;
  }

  function fileLink(doc: DocumentSummary, attachment: DocumentAttachment, body: HTMLElement) {
    const download = document.createElement('button');
    download.type = 'button';
    download.className = 'ghost-button';
    download.textContent = attachment.extension === 'pdf' ? 'Скачать PDF' : 'Открыть изображение';
    const key = `${doc.id}/${attachment.key}`;
    const show = (url: string) => {
      const image = document.createElement('img');
      image.src = url;
      image.alt = attachment.name;
      const link = anchor(url, 'Скачать изображение');
      link.download = attachment.name;
      body.replaceChildren(image, link);
    };
    const cached = imageUrls.get(key);
    if (cached) { show(cached); return; }
    download.addEventListener('click', () => void action(async () => {
      const file = await fileStore.get(doc.id, attachment);
      if (!body.isConnected) return;
      if (attachment.extension === 'pdf') downloadBlob(file, attachment.name);
      else {
        const url = URL.createObjectURL(file);
        imageUrls.set(key, url);
        show(url);
        requestAnimationFrame(() => body.querySelector('a')?.focus());
      }
      status('');
    }));
    body.append(download);
  }

  const stage = createCanvasStage(root, {
    name, locked: () => busy || !writable, writable: () => writable,
    select: node => { if (nodeId !== node.id) { nodeId = node.id; select('node-select').value = node.id; showNode(); } },
    commit: () => { draftChange(); showCoordinates(); },
    content(node, body) {
      if (node.type === 'text') {
        renderDocumentMarkdown(body, node.text, documents);
      } else if (node.type === 'link') {
        const url = safeCanvasUrl(node.url);
        if (url) {
          const link = anchor(url, url);
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          body.append(link);
        } else body.textContent = 'Укажите адрес в настройках карточки.';
      } else if (node.type === 'file') {
        const { doc, attachment } = fileTarget(node);
        if (doc && attachment) fileLink(doc, attachment, body);
        else if (doc) body.append(anchor(documentHref(doc.id), 'Открыть документ'));
        else body.textContent = `Файл для привязки: ${node.file}`;
      }
    },
  });

  function clearImages() {
    for (const url of imageUrls.values()) URL.revokeObjectURL(url);
    imageUrls.clear();
  }

  function optionsFor(control: HTMLSelectElement, placeholder: string, choices: { id: string; title: string }[], value = control.value) {
    control.replaceChildren(new Option(placeholder, ''), ...choices.map(choice => new Option(choice.title, choice.id)));
    control.value = choices.some(choice => choice.id === value) ? value : '';
  }

  function refreshMenus() {
    const nodeNames = draft.nodes.map(node => ({ id: node.id, title: name(node) }));
    const names = new Map(nodeNames.map(node => [node.id, node.title]));
    optionsFor(select('node-select'), 'Выберите карточку', nodeNames, nodeId);
    optionsFor(select('edge-from'), 'Начальная карточка', nodeNames);
    optionsFor(select('edge-to'), 'Конечная карточка', nodeNames);
    optionsFor(select('edge-select'), 'Новая связь', draft.edges.map(edge => ({ id: edge.id,
      title: `${names.get(edge.fromNode)} → ${names.get(edge.toNode)}${edge.label ? ` · ${edge.label}` : ''}`,
    })), edgeId);
  }

  function draw(reset = false) {
    refreshMenus();
    stage.render(draft, reset);
    stage.select(nodeId);
  }

  function showCoordinates() {
    const node = activeNode();
    if (node) for (const key of coordinateFields) input(key).value = String(node[key]);
  }

  async function listFiles(target: string, key = '') {
    const epoch = ++fileEpoch;
    fileChoices = [];
    optionsFor(select('file-attachment'), target ? 'Загрузка файлов…' : 'Сначала выберите документ', [], '');
    if (!byId.has(target)) return;
    try {
      const files = fileLists.get(target) ?? await fileStore.list(target);
      if (epoch !== fileEpoch || !root.isConnected) return;
      fileLists.set(target, files);
      fileChoices = files;
      optionsFor(select('file-attachment'), files.length ? 'Выберите файл' : 'У документа нет вложений', files.map(file => ({ id: file.key, title: file.name })), key);
    } catch {
      if (epoch === fileEpoch) optionsFor(select('file-attachment'), 'Не удалось загрузить файлы', [], '');
    }
  }

  function showNode() {
    stage.select(nodeId);
    const node = activeNode();
    el('node-fields').hidden = !node;
    fileEpoch++;
    fileChoices = [];
    if (!node) return;
    for (const kind of ['text', 'link', 'group', 'file'] as const) {
      const field = { text: 'text-field', link: 'url-field', group: 'label-field', file: 'file-fields' }[kind];
      el(field).hidden = node.type !== kind;
    }
    if (node.type === 'text') text.value = node.text;
    if (node.type === 'link') input('url').value = node.url;
    if (node.type === 'group') input('label').value = node.label ?? '';
    if (node.type === 'file') {
      const { doc, attachment, path } = fileTarget(node);
      el('file-reference').textContent = doc ? `${doc.title}${attachment ? ` · ${attachment.name}` : ''}` : `Путь в холсте: ${path}`;
      const preferred = doc?.id ?? (byId.has(origin) ? origin : '');
      optionsFor(select('file-doc'), 'Выберите документ', documents, preferred);
      void listFiles(select('file-doc').value, attachment?.key);
    }
    const colors = nodeColors.slice(1).map((title, index) => ({ id: String(index + 1), title }));
    if (node.color?.startsWith('#')) colors.push({ id: node.color, title: node.color });
    optionsFor(select('color'), nodeColors[0], colors, node.color ?? '');
    showCoordinates();
  }

  function showEdge() {
    const edge = activeEdge();
    const back = edge?.fromEnd === 'arrow', forward = edge?.toEnd !== 'none';
    select('edge-from').value = edge?.fromNode ?? '';
    select('edge-to').value = edge?.toNode ?? '';
    select('edge-end').value = back ? forward ? 'both' : 'back' : forward ? 'forward' : 'line';
    input('edge-label').value = edge?.label ?? '';
    button('edge-save').textContent = edge ? 'Сохранить связь' : 'Добавить связь';
    button('edge-remove').hidden = !edge;
  }

  function syncNavigation() {
    history.replaceState(null, '', documentCanvasHref(workspace, byId.has(origin) ? origin : '', revision ? id : ''));
    const back = el<HTMLAnchorElement>('return');
    back.href = byId.has(origin) ? documentHref(origin) : `${documentsPath}?${new URLSearchParams({ workspace })}`;
    back.textContent = byId.has(origin) ? 'К документу' : 'К документам';
    optionsFor(select('boards'), 'Выберите холст', saved, revision ? id : '');
  }

  function hideHistory() {
    historyOffset = 0;
    el('versions').hidden = true;
    button('history').setAttribute('aria-expanded', 'false');
    el('history-list').replaceChildren();
    button('history-more').hidden = true;
    el('history-panel').hidden = !revision;
  }

  function cleanEditor() {
    id = ''; revision = 0; change = ''; nodeId = ''; edgeId = ''; restore = null; draft = emptyCanvas();
    input('title').value = '';
    conflict = false; fileEpoch++; setDirty(false);
    clearImages(); hideHistory(); editor.hidden = true;
    // Remove the previous workspace's rendered document and file labels as well.
    draw(); showNode(); showEdge();
  }

  function edit(next: { id?: string; title: string; data: DocumentCanvas; revision?: number }, asDraft: boolean) {
    id = next.id ?? crypto.randomUUID();
    revision = next.revision ?? 0;
    draft = next.data;
    change = ''; nodeId = ''; edgeId = ''; restore = null; conflict = false;
    input('title').value = next.title;
    clearImages(); hideHistory(); editor.hidden = false; el('conflict').hidden = true;
    setDirty(asDraft); updateRevision(); draw(true); showNode(); showEdge(); syncNavigation();
  }

  async function load(space: string, requested = '') {
    await docStore.checkAccess();
    const workspaces = await docStore.workspaces();
    if (!workspaces.length) {
      documents = []; byId.clear(); saved = []; fileLists.clear();
      writable = false;
      cleanEditor(); library.hidden = true;
      status('Нет доступных рабочих пространств. Доступ назначается в разделе «Команда».');
      return;
    }
    const next = workspaces.find(item => item.id === space) ?? workspaces[0];
    const [nextDocs, nextSaved, canWrite] = await Promise.all([docStore.summaries(next.id), store.list(next.id), docStore.canWrite(next.id)]);
    const nextBoard = requested && nextSaved.some(summary => summary.id === requested) ? await store.get(next.id, requested) : null;
    writable = canWrite;
    for (const control of root.querySelectorAll<HTMLElement>('[data-canvas-write]')) control.hidden = !writable;
    el('read-only').hidden = writable;
    input('title').readOnly = !writable;
    if (writable) el('viewport').setAttribute('aria-describedby', 'doccanvas-move-help');
    else el('viewport').removeAttribute('aria-describedby');
    workspace = next.id;
    documents = nextDocs.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    byId = new Map(documents.map(doc => [doc.id, doc]));
    saved = nextSaved.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    fileLists.clear();
    select('workspace').replaceChildren(...workspaces.map(item => new Option(item.title, item.id)));
    select('workspace').value = workspace;
    library.hidden = false;
    if (nextBoard) openSaved(nextBoard);
    else { cleanEditor(); syncNavigation(); }
    status(requested && !nextBoard ? 'Холст недоступен в выбранном пространстве.' : nextBoard || saved.length ? '' : 'В этом пространстве пока нет холстов.');
  }

  function openSaved(board: SavedCanvas) { edit({ ...board, data: parseDocumentCanvas(board.data) }, false); }

  function downloadBlob(data: Blob, filename: string) {
    const url = URL.createObjectURL(data);
    const link = anchor(url, filename);
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function save() {
    const title = input('title').value.trim();
    if (!title) { status('Введите название холста.', true); input('title').focus(); return; }
    const data = parseDocumentCanvas(draft);
    change ||= crypto.randomUUID();
    let next: number;
    try { next = await store.save({ id, workspace_id: workspace, title, data, revision, change, restored: restore }); }
    catch (error) {
      if (!(error instanceof Error) || error.message !== 'admin_canvas_conflict') throw error;
      conflict = true;
      el('conflict').hidden = false;
      button('open-latest').focus();
      status('На сервере есть более свежая версия. Ваш черновик сохранён в редакторе.', true);
      return;
    }
    revision = next; restore = null; change = ''; conflict = false;
    saved = saved.filter(board => board.id !== id).concat({ id, workspace_id: workspace, title, revision, updated_at: new Date().toISOString() });
    saved.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    input('title').value = title;
    setDirty(false); hideHistory(); updateRevision(); syncNavigation(); el('conflict').hidden = true;
    status(`Холст сохранён. Версия ${revision}.`);
  }

  function addNode() {
    if (!editable()) return;
    if (draft.nodes.length >= canvasLimits.nodes) { status(`На одном холсте помещается до ${canvasLimits.nodes} карточек.`, true); return; }
    const kind = select('type').value;
    const selected = activeNode();
    const x = Math.min(canvasLimits.coordinate, selected ? selected.x + (selected.type === 'group' ? 24 : selected.width + 48) : 36);
    const y = Math.min(canvasLimits.coordinate, selected ? selected.y + (selected.type === 'group' ? 60 : 0) : 36);
    const box = { id: crypto.randomUUID(), x, y, width: kind === 'group' ? 540 : 248, height: kind === 'group' ? 360 : 158 };
    let node: CanvasNode;
    if (kind === 'group') node = { ...box, type: 'group', label: '' };
    else if (kind === 'text') node = { ...box, type: 'text', text: '' };
    else if (kind === 'link') node = { ...box, type: 'link', url: '' };
    else if (kind === 'document') {
      const defaultDoc = byId.get(origin) ?? documents[0];
      if (!defaultDoc) { status('Создайте документ в этом пространстве, чтобы добавить ссылку на него.', true); return; }
      node = { ...box, type: 'file', file: canvasDocumentFile(defaultDoc.id) };
    } else node = { ...box, type: 'file', file: 'Выберите вложение' };
    if (node.type === 'group') draft.nodes.unshift(node); else draft.nodes.push(node);
    nodeId = node.id;
    draftChange(); draw(); showNode(); stage.reveal(node); status('');
    (kind === 'text' ? text : kind === 'link' ? input('url') : kind === 'group' ? input('label') : select('file-doc')).focus();
  }

  function removeNode() {
    if (!editable() || !activeNode()) return;
    draft.nodes = draft.nodes.filter(node => node.id !== nodeId);
    draft.edges = draft.edges.filter(edge => edge.fromNode !== nodeId && edge.toNode !== nodeId);
    nodeId = '';
    if (!activeEdge()) edgeId = '';
    draftChange(); draw(); showNode(); showEdge(); select('node-select').focus();
    status('Карточка и её связи убраны из черновика.');
  }

  async function loadHistory() {
    const items = await store.versions(id, historyOffset);
    const list = el('history-list');
    for (const version of items) {
      const item = document.createElement('li');
      item.append(`Версия ${version.revision} · ${version.author_name} · ${dateFormat.format(new Date(version.created_at))}${version.restored_from ? ` · из версии ${version.restored_from}` : ''} `);
      if (version.revision !== revision) {
        const control = document.createElement('button');
        control.type = 'button'; control.className = 'ghost-button'; control.textContent = writable ? 'Открыть как черновик' : 'Просмотреть';
        control.setAttribute('aria-label', `Открыть версию ${version.revision}${writable ? ' как черновик' : ''}`);
        control.addEventListener('click', () => { if (opened() && canLeave()) void action(async () => {
          const snapshot = await store.version(id, version.revision);
          if (!snapshot) { status('Версия холста недоступна.', true); return; }
          const data = parseDocumentCanvas(snapshot.data);
          if (!writable) {
            edit({ id, revision: snapshot.revision, title: snapshot.title, data }, false);
            status(`Открыта версия ${snapshot.revision}. Нажмите «Обновить», чтобы вернуться к последней версии.`);
            requestAnimationFrame(() => el('viewport').focus());
            return;
          }
          edit({ id, revision, title: snapshot.title, data }, true);
          restore = snapshot.revision;
          updateRevision();
          status('Сохраните черновик, чтобы создать новую версию холста.');
          requestAnimationFrame(() => input('title').focus());
        }); });
        item.append(control);
      }
      list.append(item);
    }
    historyOffset += items.length;
    button('history-more').hidden = items.length < canvasVersionPage;
  }

  el('refresh').addEventListener('click', () => { if (!busy && !stage.dragging() && canLeave()) void action(() => load(workspace, revision ? id : params.get('board') ?? '')); });
  select('workspace').addEventListener('change', () => {
    const next = select('workspace').value;
    select('workspace').value = workspace;
    if (!busy && canLeave()) void action(() => load(next));
  });
  select('boards').addEventListener('change', () => {
    const next = select('boards').value;
    select('boards').value = revision ? id : '';
    if (!next || busy || !canLeave()) return;
    void action(async () => {
      const board = await store.get(workspace, next);
      if (!board) { status('Холст недоступен в выбранном пространстве.', true); return; }
      openSaved(board); status('');
    });
  });
  button('new').addEventListener('click', () => {
    if (!writable || !workspace || busy || !canLeave()) return;
    edit({ title: '', data: emptyCanvas() }, false); status(''); input('title').focus();
  });
  input('import').addEventListener('change', () => {
    const file = input('import').files?.[0];
    input('import').value = '';
    if (!file || !writable || !workspace || busy || !canLeave()) return;
    void action(async () => {
      if (!/\.canvas$/i.test(file.name) || file.size > 1048576) { status('Выберите файл .canvas размером до 1 МБ.', true); return; }
      let raw: unknown;
      try { raw = JSON.parse(await file.text()); } catch { status('Не удалось прочитать JSON в файле .canvas.', true); return; }
      const data = translateCanvasDocuments(parseDocumentCanvas(raw), documents, 'site');
      edit({ title: file.name.replace(/\.canvas$/i, '').slice(0, 180), data }, true);
      status('Импорт открыт как новый холст. Сохраните его, чтобы добавить в пространство.');
    });
  });
  el('save-form').addEventListener('submit', event => { event.preventDefault(); if (editable()) void action(save); });
  input('title').addEventListener('input', () => { if (editable()) draftChange(); });
  button('export').addEventListener('click', () => {
    if (!opened()) return;
    void action(async () => {
      const data = translateCanvasDocuments(parseDocumentCanvas(draft), documents, 'vault');
      const title = input('title').value.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '_') || 'Холст';
      downloadBlob(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), `${title}.canvas`);
    });
  });
  button('open-latest').addEventListener('click', () => { if (editable() && conflict && canLeave()) void action(async () => {
    const next = await store.get(workspace, id);
    if (next) { openSaved(next); status('Загружена последняя версия холста.'); }
    else status('Последняя версия холста недоступна.', true);
  }); });
  button('save-copy').addEventListener('click', () => { if (editable() && conflict) void action(async () => {
    id = crypto.randomUUID(); revision = 0; restore = null; change = ''; conflict = false;
    input('title').value = `${input('title').value.trim().slice(0, 172)} (копия)`;
    hideHistory(); el('conflict').hidden = true; draftChange(); syncNavigation();
    await save();
  }); });
  button('add').addEventListener('click', addNode);
  button('remove-node').addEventListener('click', removeNode);
  select('node-select').addEventListener('change', () => { if (editable()) { nodeId = select('node-select').value; showNode(); } });
  for (const key of coordinateFields) input(key).addEventListener('change', () => {
    const node = activeNode();
    if (!editable() || !node) return;
    const field = input(key);
    if (!field.value || !field.checkValidity() || !Number.isInteger(field.valueAsNumber)) {
      status(`Введите целое число от ${field.min} до ${field.max}.`, true);
      showCoordinates(); return;
    }
    const value = field.valueAsNumber;
    if (node[key] === value) return;
    if (key === 'x' || key === 'y') stage.move(node, key === 'x' ? value : node.x, key === 'y' ? value : node.y);
    else node[key] = value;
    draftChange(); draw(); showCoordinates(); status('');
  });
  for (const key of ['text', 'url', 'label'] as const) {
    const field = el<HTMLInputElement | HTMLTextAreaElement>(key);
    field.addEventListener('input', () => {
      const node = activeNode();
      if (!editable() || !node) return;
      if (key === 'text' && node.type === 'text') node.text = field.value;
      if (key === 'url' && node.type === 'link') node.url = field.value.trim();
      if (key === 'label' && node.type === 'group') node.label = field.value;
      draftChange();
    });
    field.addEventListener('change', () => {
      const node = activeNode();
      if (!busy && node) { stage.refreshNode(node); refreshMenus(); }
    });
  }
  select('color').addEventListener('change', () => {
    const node = activeNode();
    if (editable() && node) { node.color = select('color').value || undefined; draftChange(); draw(); }
  });
  select('file-doc').addEventListener('change', () => { if (editable()) void listFiles(select('file-doc').value); });
  for (const id of ['use-document', 'use-attachment']) button(id).addEventListener('click', () => {
    const node = activeNode();
    if (!editable() || node?.type !== 'file') return;
    const documentId = select('file-doc').value;
    if (!byId.has(documentId)) { status('Выберите документ из рабочего пространства.', true); return; }
    const attachment = fileChoices.find(file => file.key === select('file-attachment').value);
    if (id === 'use-attachment' && !attachment) { status('Выберите вложение из списка.', true); return; }
    node.file = id === 'use-attachment' ? canvasAttachmentFile(documentId, attachment!.key) : canvasDocumentFile(documentId);
    delete node.subpath;
    draftChange(); draw(); showNode(); status('');
  });

  select('edge-select').addEventListener('change', () => { if (editable()) { edgeId = select('edge-select').value; showEdge(); } });
  el('edge-form').addEventListener('submit', event => {
    event.preventDefault();
    if (!editable()) return;
    if (!edgeId && draft.edges.length >= canvasLimits.edges) { status(`На одном холсте доступно до ${canvasLimits.edges} связей.`, true); return; }
    const fromNode = select('edge-from').value, toNode = select('edge-to').value;
    if (!draft.nodes.some(node => node.id === fromNode) || !draft.nodes.some(node => node.id === toNode)) return;
    const desired = select('edge-end').value;
    const existing = activeEdge();
    const edge: CanvasEdge = { ...existing, id: existing?.id ?? crypto.randomUUID(), fromNode, toNode,
      label: input('edge-label').value.trim() || undefined,
      fromEnd: ['both', 'back'].includes(desired) ? 'arrow' : 'none', toEnd: ['both', 'forward'].includes(desired) ? 'arrow' : 'none',
    };
    if (existing) Object.assign(existing, edge); else draft.edges.push(edge);
    edgeId = edge.id;
    draftChange(); draw(); showEdge(); status('Связь сохранена в черновике.');
  });
  button('edge-remove').addEventListener('click', () => {
    if (!editable() || !activeEdge()) return;
    draft.edges = draft.edges.filter(edge => edge.id !== edgeId);
    edgeId = '';
    draftChange(); draw(); showEdge(); select('edge-select').focus(); status('Связь убрана из черновика.');
  });
  button('history').addEventListener('click', () => {
    if (!opened() || !revision) return;
    if (!el('versions').hidden) { hideHistory(); return; }
    void action(async () => { await loadHistory(); el('versions').hidden = false; button('history').setAttribute('aria-expanded', 'true'); });
  });
  button('history-more').addEventListener('click', () => { if (opened()) void action(loadHistory); });
  window.addEventListener('pagehide', clearImages);
  window.addEventListener('pageshow', event => { if (event.persisted && id) draw(); });
  await action(() => load(params.get('workspace') ?? '', params.get('board') ?? ''));
}
