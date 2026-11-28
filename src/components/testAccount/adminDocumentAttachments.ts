import { attachmentFromKey, attachmentPrefix, prepareAttachment, type DocumentAttachment } from '../../utils/adminDocumentFiles';
import { createDocumentFileStore } from './adminDocumentFileStore';

export function initializeDocumentAttachments(root: HTMLElement, userId: string, local: boolean, insertMarkdown: (text: string) => void) {
  const el = <T extends HTMLElement = HTMLElement>(id: string) => root.querySelector<T>(`#docs-attachment-${id}`)!;
  const store = createDocumentFileStore(userId, local);
  const field = el<HTMLInputElement>('file');
  const upload = el<HTMLButtonElement>('upload');
  const reader = el<HTMLDetailsElement>('reading');
  const editor = el<HTMLDetailsElement>('editor');
  const jobs = new WeakMap<Element, () => void>();
  const previews = new Map<string, Promise<string>>();
  const urls = new Set<string>();
  let scope = new AbortController();
  let docId: string | null = null;
  let listRequest: Promise<void> | null = null;
  let pending: { file: File; attachment: DocumentAttachment } | null = null;
  let uploadInProgress = false;
  const observer = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      observer?.unobserve(entry.target);
      jobs.get(entry.target)?.();
    }
  }, { rootMargin: '120px' }) : null;

  function info(area: 'reading' | 'editor', text: string, error = false) {
    const status = el(`${area}-status`);
    status.textContent = text;
    status.dataset.kind = error ? 'error' : '';
  }

  function invalidateFile(reason = '') {
    if (reason) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    field.setAttribute('aria-describedby', `docs-attachment-help${reason ? ' docs-attachment-editor-status' : ''}`);
    info('editor', reason, Boolean(reason));
  }

  function actionButton(label: string, onClick: () => void, compact = false) {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = compact ? 'ghost-button docs-inline-download' : 'ghost-button';
    control.textContent = label;
    control.addEventListener('click', onClick);
    return control;
  }

  function createDownload(attachment: DocumentAttachment, label: string, area: 'reading' | 'editor', compact = false) {
    const id = docId;
    const activeScope = scope.signal;
    const control = actionButton(`Скачать ${label || attachment.name}`, () => void download(), compact);

    async function download() {
      if (!id || activeScope.aborted || control.getAttribute('aria-disabled') === 'true') return;
      control.setAttribute('aria-disabled', 'true');
      if (compact) control.parentElement?.querySelector('[role=status]')?.remove();
      try {
        const data = await store.get(id, attachment, activeScope);
        if (activeScope.aborted) return;
        const url = URL.createObjectURL(data);
        const link = document.createElement('a');
        link.href = url;
        link.download = attachment.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch {
        if (!activeScope.aborted) {
          const notice = document.createElement('span');
          notice.setAttribute('role', 'status');
          notice.textContent = ' Не удалось скачать. Повторите попытку.';
          if (compact) control.after(notice);
          else info(area, 'Не удалось скачать файл. Повторите попытку.', true);
        }
      } finally { control.removeAttribute('aria-disabled'); }
    }
    return control;
  }

  function renderList(attachments: DocumentAttachment[], area: 'reading' | 'editor') {
    const list = el(`${area}-list`);
    const previousFocus = (document.activeElement as HTMLElement | null)?.dataset.attachmentKey;
    let nextFocus: HTMLElement | undefined;
    list.replaceChildren(...attachments.map(attachment => {
      const item = document.createElement('li');
      item.className = 'docs-bar';
      const label = document.createElement('span');
      label.textContent = attachment.name;
      const download = createDownload(attachment, attachment.name, area);
      download.textContent = 'Скачать';
      download.setAttribute('aria-label', `Скачать ${attachment.name}`);
      download.dataset.attachmentKey = `${attachment.key}-download`;
      if (download.dataset.attachmentKey === previousFocus) nextFocus = download;
      item.append(label, download);
      if (area === 'editor') {
        const insert = actionButton('Вставить в текст', () => {
          const name = attachment.name.replace(/[\\\[\]`*_!<>|]/g, '\\$&');
          insertMarkdown(`${attachment.extension === 'pdf' ? '' : '!'}[${name}](${attachmentPrefix}${attachment.key})`);
        });
        insert.setAttribute('aria-label', `Вставить в текст ${attachment.name}`);
        insert.dataset.attachmentKey = `${attachment.key}-insert`;
        if (insert.dataset.attachmentKey === previousFocus) nextFocus = insert;
        item.append(insert);
      }
      return item;
    }));
    nextFocus?.focus();
  }

  function refresh() {
    if (!docId || listRequest) return listRequest ?? Promise.resolve();
    const id = docId;
    const activeScope = scope.signal;
    info('reading', 'Загружаем вложения…');
    if (!uploadInProgress && !field.hasAttribute('aria-invalid')) info('editor', 'Загружаем вложения…');
    listRequest = (async () => {
      try {
        const attachments = await store.list(id);
        if (activeScope.aborted) return;
        renderList(attachments, 'reading');
        renderList(attachments, 'editor');
        info('reading', attachments.length ? '' : 'Вложений пока нет.');
        if (!uploadInProgress && !field.hasAttribute('aria-invalid')) info('editor', attachments.length ? '' : 'Вложений пока нет.');
        el('retry').hidden = el('edit-retry').hidden = true;
      } catch {
        if (activeScope.aborted) return;
        info('reading', 'Не удалось загрузить список вложений.', true);
        if (!uploadInProgress && !field.hasAttribute('aria-invalid')) info('editor', 'Не удалось загрузить список вложений.', true);
        el('retry').hidden = el('edit-retry').hidden = false;
      } finally { if (!activeScope.aborted) listRequest = null; }
    })();
    return listRequest;
  }

  function clearScope() {
    scope.abort();
    observer?.disconnect();
    previews.clear();
    for (const url of urls) URL.revokeObjectURL(url);
    urls.clear();
    scope = new AbortController();
    listRequest = null;
    if (uploadInProgress) {
      field.disabled = upload.disabled = uploadInProgress = false;
      info('editor', 'Проверьте список вложений или повторите загрузку.');
    }
  }

  function setDocument(id: string | null) {
    if (id === docId) return;
    clearScope();
    docId = id;
    field.value = '';
    pending = null;
    reader.open = editor.open = false;
    el('controls').hidden = !id;
    el('save-first').hidden = Boolean(id);
    el('retry').hidden = el('edit-retry').hidden = true;
    el('reading-list').replaceChildren();
    el('editor-list').replaceChildren();
    invalidateFile();
    info('reading', '');
  }

  function clearRendered(target: HTMLElement) {
    target.querySelectorAll('.docs-inline-attachment').forEach(node => observer?.unobserve(node));
  }

  function render(url: string, label: string, inline: boolean) {
    if (!url.startsWith(attachmentPrefix)) return null;
    const span = document.createElement('span');
    span.className = 'docs-inline-attachment';
    const attachment = attachmentFromKey(url.slice(attachmentPrefix.length));
    const id = docId;
    if (!attachment || !id) {
      span.textContent = label ? `${label} (файл недоступен)` : 'Файл недоступен';
      return span;
    }
    if (!inline || attachment.extension === 'pdf') {
      span.append(createDownload(attachment, label, 'reading', true));
      return span;
    }
    const currentScope = scope.signal;
    const retry = actionButton(`Показать изображение ${label || attachment.name}`, () => void showImage(), true);
    span.append(retry);
    jobs.set(span, () => void showImage());
    if (observer) observer.observe(span);
    else queueMicrotask(() => void showImage());
    let loading = false;

    async function showImage() {
      if (!attachment || !id || !span.isConnected || loading || currentScope.aborted) return;
      loading = true;
      observer?.unobserve(span);
      try {
        let result = previews.get(attachment.key);
        if (!result) {
          result = store.get(id, attachment, currentScope).then(content => {
            if (currentScope.aborted) return '';
            const imageUrl = URL.createObjectURL(content);
            urls.add(imageUrl);
            return imageUrl;
          }).catch(error => { if (!currentScope.aborted) previews.delete(attachment.key); throw error; });
          previews.set(attachment.key, result);
        }
        const imageUrl = await result;
        if (!imageUrl || !span.isConnected || currentScope.aborted) return;
        const image = document.createElement('img');
        image.alt = label || attachment.name;
        image.decoding = 'async';
        const refocus = document.activeElement === retry;
        image.addEventListener('error', () => {
          retry.textContent = `Повторить загрузку ${label || attachment.name}`;
          const active = document.activeElement === image;
          span.replaceChildren(retry);
          if (active) retry.focus();
        }, { once: true });
        image.src = imageUrl;
        span.replaceChildren(image);
        if (refocus) { image.tabIndex = -1; image.focus(); }
      } catch {
        if (!currentScope.aborted) retry.textContent = `Повторить загрузку ${label || attachment.name}`;
      } finally { loading = false; }
    }
    return span;
  }

  async function addFile() {
    if (!docId || uploadInProgress) return;
    const id = docId;
    const activeScope = scope.signal;
    const file = field.files?.[0];
    if (!file) { invalidateFile('Выберите файл для загрузки.'); field.focus(); return; }
    uploadInProgress = true;
    field.disabled = upload.disabled = true;
    try {
      invalidateFile();
      try {
        if (pending?.file !== file) {
          const attachment = await prepareAttachment(file);
          if (activeScope.aborted) return;
          pending = { file, attachment };
        }
      } catch (error) {
        if (!activeScope.aborted) invalidateFile((error as Error).message);
        return;
      }
      info('editor', 'Загружаем файл…');
      await store.upload(id, pending.attachment, file);
      if (activeScope.aborted) return;
      field.value = '';
      pending = null;
      if (listRequest) await listRequest;
      if (activeScope.aborted) return;
      await refresh();
      if (!activeScope.aborted) info('editor', el('edit-retry').hidden ? 'Файл загружен. Его можно вставить в текст.' : 'Файл загружен. Обновите список вложений.');
    } catch {
      if (!activeScope.aborted) info('editor', 'Не удалось загрузить файл. Нажмите «Загрузить файл», чтобы повторить.', true);
    } finally {
      if (!activeScope.aborted) {
        field.disabled = upload.disabled = uploadInProgress = false;
        (field.hasAttribute('aria-invalid') ? field : upload).focus();
      }
    }
  }

  field.addEventListener('change', () => { pending = null; invalidateFile(); });
  for (const details of [reader, editor]) details.addEventListener('toggle', () => { if (details.open) void refresh(); });
  for (const id of ['retry', 'edit-retry']) el(id).addEventListener('click', () => void refresh());
  upload.addEventListener('click', () => void addFile());
  window.addEventListener('pagehide', clearScope);

  return { setDocument, clearRendered, render, refreshOpen: () => { if (reader.open || editor.open) void refresh(); } };
}
