import { createClient } from '@supabase/supabase-js';
import { isLocalAuthBypassEnabled, testAccountSupabase } from '../utils/testAccount';
import { napkinStatuses } from '../utils/pudjNapkins';
import type { NapkinAction, NapkinComment, NapkinPage, NapkinPost } from '../utils/pudjNapkins';

const root = document.querySelector<HTMLElement>('#pudj-napkins')!;
const field = <T extends HTMLElement>(selector: string, parent: ParentNode = root) => parent.querySelector<T>(selector)!;
const feed = field<HTMLDivElement>('#napkins-feed');
const filter = field<HTMLSelectElement>('#napkins-filter');
const status = field<HTMLParagraphElement>('#napkins-status');
const editor = field<HTMLDetailsElement>('#napkins-editor');
const postForm = field<HTMLFormElement>('#napkins-post-form');
const bodyInput = field<HTMLTextAreaElement>('#napkins-body');
const editorResult = field<HTMLParagraphElement>('#napkins-editor-result');
const more = field<HTMLButtonElement>('#napkins-more');
const config = window.__LOH_TEST_ACCOUNT_CONFIG__;
// Unlike private cabinet tools this page also reads with the anonymous key.
const client = testAccountSupabase ?? (!isLocalAuthBypassEnabled && config?.supabaseUrl && config.supabaseAnonKey
  ? createClient(config.supabaseUrl, config.supabaseAnonKey) : null);
const localActor = new URLSearchParams(location.search).get('as') ?? 'guest';
const localUser = ['player', 'master', 'test_master', 'admin', 'notary'].includes(localActor) ? localActor : 'guest';
let generation = 0;
let pages = 1;
let selectedStatus = 'active';
let signedIn = false;
let canManage = false;
let editing: { id: string; revision: number } | null = null;
let running: Promise<void> | undefined;
let timer: ReturnType<typeof setTimeout> | undefined;
let stopped = false;
let mutations = 0;
const posts = new Map<string, NapkinPost>();
const cards = new Map<string, HTMLElement>();
const commentPages = new Map<string, number>();
const operations = new WeakMap<HTMLElement, { fingerprint: string; id: string }>();
const commentLoads = new WeakMap<HTMLElement, number>();

function message(target: HTMLElement, text: string, error = false) {
  target.textContent = text;
  target.dataset.error = String(error);
}
function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}
function button(text: string, action: () => void) {
  const node = el('button', text, 'secondary');
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}
function date(value: string) {
  const node = el('time', new Date(value).toLocaleString('ru-RU', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Kiev' }));
  node.dateTime = value;
  node.title = 'Время Киева';
  return node;
}
async function request<T>(name: 'read' | 'write', args: Record<string, unknown>): Promise<T> {
  const ticket = generation;
  let result: T;
  if (isLocalAuthBypassEnabled) {
    const response = await fetch('/__local-reviews/napkins', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-local-preview-user': localUser },
      body: JSON.stringify({ name, args }), signal: AbortSignal.timeout(15000),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error ?? 'Не удалось загрузить ленту.');
    result = data;
  } else {
    if (!client) throw new Error('Лента пока недоступна. Повторите попытку позже.');
    const { data, error } = await client.rpc('pudj_napkins_' + name, args).abortSignal(AbortSignal.timeout(15000));
    if (error) {
      if (['PGRST202', '42883', '42P01'].includes(error.code)) throw new Error('Лента пока недоступна. Повторите попытку позже.');
      throw new Error(error.message || 'Не удалось выполнить запрос. Повторите попытку.');
    }
    result = data;
  }
  if (ticket !== generation) throw new Error('Аккаунт изменился. Повторите действие.');
  return result;
}
const errorText = (error: unknown) => error instanceof Error ? error.message : 'Ошибка сети. Повторите попытку.';
function access(page: NapkinPage<unknown>) {
  signedIn = page.signed_in;
  canManage = page.can_manage;
  editor.hidden = !canManage;
  field<HTMLAnchorElement>('#napkins-login').hidden = signedIn;
  field('#napkins-access').textContent = canManage
    ? 'Вы администратор: можете публиковать, редактировать и менять статусы постов.'
    : signedIn ? 'Вы можете комментировать посты. Публикуют и меняют статусы администраторы.'
      : 'Читать можно без входа. Для комментариев войдите в аккаунт.';
  for (const card of cards.values()) {
    for (const control of card.querySelectorAll<HTMLElement>('[data-manage]')) control.hidden = !canManage;
    field<HTMLFormElement>('.napkin-comment-form', card).hidden = !signedIn;
  }
}
async function write(form: HTMLElement, action: NapkinAction, payload: Record<string, unknown>, feedback: HTMLElement) {
  const fingerprint = JSON.stringify({ action, payload });
  let operation = operations.get(form);
  if (!operation || operation.fingerprint !== fingerprint) {
    operation = { fingerprint, id: crypto.randomUUID() };
    operations.set(form, operation);
  }
  const ticket = generation;
  const controls = [...form.querySelectorAll<HTMLButtonElement | HTMLTextAreaElement | HTMLSelectElement>('button,textarea,select')];
  controls.forEach(control => control.disabled = true);
  mutations++;
  try {
    await request('write', { p_action: action, p_request_id: operation.id, p_payload: payload });
    operations.delete(form);
    message(feedback, 'Сохранено.');
    return true;
  } catch (error) {
    if (ticket === generation) message(feedback, errorText(error), true);
    return false;
  } finally {
    mutations--;
    if (ticket === generation) controls.forEach(control => control.disabled = false);
  }
}
async function afterSave(feedback: HTMLElement) {
  try { await refresh(); }
  catch { message(feedback, 'Сохранено. Не удалось обновить ленту; нажмите «Обновить».', true); }
}
function resetEditor() {
  editing = null;
  postForm.reset();
  operations.delete(postForm);
  field('#napkins-form-title').textContent = 'Новая салфетка';
  field<HTMLButtonElement>('button[type=submit]', postForm).textContent = 'Опубликовать';
  field('#napkins-cancel').textContent = 'Очистить';
  message(editorResult, '');
}
postForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (!bodyInput.value.trim()) { bodyInput.setCustomValidity('Введите текст поста.'); bodyInput.reportValidity(); return; }
  const payload = { ...(editing ?? {}), body: bodyInput.value.trim() };
  if (await write(postForm, editing ? 'edit' : 'create', payload, editorResult)) {
    resetEditor();
    message(editorResult, 'Пост сохранён.');
    await afterSave(editorResult);
  }
});
bodyInput.addEventListener('input', () => bodyInput.setCustomValidity(''));
field('#napkins-cancel').addEventListener('click', resetEditor);

function createCard(post: NapkinPost) {
  const card = el('article', '', 'napkin-card');
  card.dataset.postId = post.id;
  const meta = el('header', '', 'napkin-meta');
  meta.append(el('strong', '', 'napkin-author'), date(post.created_at), el('span', '', 'napkin-status'));
  const text = el('p', '', 'napkin-text');
  const updated = el('small', '', 'napkin-updated');
  const actions = el('div', '', 'napkin-actions');
  const edit = button('Редактировать пост', () => {
    if (bodyInput.value.trim()) { message(editorResult, 'Сначала сохраните или очистите текущий черновик.', true); editor.open = true; editorResult.scrollIntoView({ block: 'center' }); return; }
    const current = posts.get(post.id)!;
    editing = { id: current.id, revision: current.revision };
    bodyInput.value = current.body;
    field('#napkins-form-title').textContent = 'Редактирование поста';
    field<HTMLButtonElement>('button[type=submit]', postForm).textContent = 'Сохранить пост';
    field('#napkins-cancel').textContent = 'Отменить редактирование';
    message(editorResult, '');
    editor.open = true;
    bodyInput.focus();
  });
  edit.dataset.manage = '';
  const statusForm = el('form');
  statusForm.dataset.manage = '';
  statusForm.setAttribute('aria-label', 'Изменение статуса поста: ' + post.body.slice(0, 100));
  statusForm.className = 'napkin-actions';
  const statusId = 'napkin-status-' + post.id;
  const label = el('label', 'Статус поста');
  label.htmlFor = statusId;
  const select = el('select');
  select.id = statusId;
  select.name = 'status';
  for (const [value, title] of Object.entries(napkinStatuses)) { const option = el('option', title); option.value = value; select.append(option); }
  label.append(select);
  const save = el('button', 'Сохранить статус', 'secondary');
  save.type = 'submit';
  const statusFeedback = el('p', '', 'napkin-feedback');
  statusFeedback.setAttribute('role', 'status');
  select.addEventListener('change', () => statusForm.dataset.dirty = 'true');
  statusForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (await write(statusForm, 'status', { id: post.id, revision: Number(statusForm.dataset.revision), status: select.value }, statusFeedback)) {
      statusForm.dataset.dirty = '';
      await afterSave(statusFeedback);
    }
  });
  statusForm.append(label, save, statusFeedback);
  actions.append(edit);
  const comments = el('details', '', 'napkin-comments');
  const summary = el('summary', 'Комментарии');
  const list = el('div', '', 'napkin-comment-list');
  const commentsFeedback = el('p', '', 'napkin-feedback');
  commentsFeedback.setAttribute('role', 'status');
  const older = button('Показать ещё комментарии', () => {
    commentPages.set(post.id, (commentPages.get(post.id) ?? 1) + 1);
    void loadComments(post.id, card).catch(error => message(commentsFeedback, errorText(error), true));
  });
  older.classList.add('napkin-comments-more');
  older.hidden = true;
  const form = el('form', '', 'napkin-comment-form');
  form.setAttribute('aria-label', 'Добавить комментарий к посту: ' + post.body.slice(0, 100));
  const commentId = 'napkin-comment-' + post.id;
  const commentLabel = el('label', 'Комментарий (обязательно)');
  commentLabel.htmlFor = commentId;
  const input = el('textarea');
  input.id = commentId; input.name = 'body'; input.required = true; input.maxLength = 5000; input.rows = 3;
  const help = el('small', 'До 5 000 символов.');
  help.id = commentId + '-help'; input.setAttribute('aria-describedby', help.id);
  input.addEventListener('input', () => input.setCustomValidity(''));
  const send = el('button', 'Отправить комментарий');
  send.type = 'submit';
  const sendActions = el('div', '', 'napkin-actions'); sendActions.append(send);
  const formFeedback = el('p', '', 'napkin-feedback'); formFeedback.setAttribute('role', 'status');
  form.append(commentLabel, input, help, sendActions, formFeedback);
  form.hidden = !signedIn;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!input.value.trim()) { input.setCustomValidity('Введите комментарий.'); input.reportValidity(); return; }
    if (await write(form, 'comment', { post_id: post.id, body: input.value.trim() }, formFeedback)) {
      input.value = '';
      await afterSave(formFeedback);
    }
  });
  comments.append(summary, list, older, commentsFeedback, form);
  comments.addEventListener('toggle', () => {
    if (comments.open) void loadComments(post.id, card).catch(error => message(commentsFeedback, errorText(error), true));
  });
  card.append(meta, text, updated, actions, statusForm, comments);
  return card;
}

async function loadComments(postId: string, card: HTMLElement) {
  const load = (commentLoads.get(card) ?? 0) + 1;
  commentLoads.set(card, load);
  const list = field<HTMLDivElement>('.napkin-comment-list', card);
  const feedback = field<HTMLElement>('.napkin-comments > .napkin-feedback', card);
  const items: NapkinComment[] = [];
  let last: NapkinPage<NapkinComment> | undefined;
  for (let page = 0; page < (commentPages.get(postId) ?? 1); page++) {
    last = await request<NapkinPage<NapkinComment>>('read', { p_kind: 'comments', p_post_id: postId, p_offset: page * 20 });
    items.push(...last.items);
    if (!last.more) break;
  }
  if (commentLoads.get(card) !== load || !card.isConnected) return;
  const existing = new Map([...list.children].map(node => [(node as HTMLElement).dataset.commentId, node]));
  let previous: Element | null = null;
  for (const comment of [...new Map(items.map(item => [item.id, item])).values()].reverse()) {
    let node = existing.get(comment.id) as HTMLElement | undefined;
    if (!node || node.dataset.canDelete !== String(comment.can_delete)) {
      const fresh = el('article', '', 'napkin-comment');
      fresh.dataset.commentId = comment.id; fresh.dataset.canDelete = String(comment.can_delete);
      const meta = el('div', '', 'napkin-meta'); meta.append(el('strong', comment.author_name), date(comment.created_at));
      fresh.append(meta, el('p', comment.body, 'napkin-text'));
      if (comment.can_delete) fresh.append(button('Удалить комментарий', () => {
        // The explicit second step avoids accidental removal without a modal.
        if (fresh.dataset.confirm !== 'true') {
          fresh.dataset.confirm = 'true';
          const confirmActions = el('div', '', 'napkin-actions');
          confirmActions.append(button('Подтвердить удаление', () => void (async () => {
            if (await write(confirmActions, 'delete_comment', { id: comment.id }, feedback)) await afterSave(feedback);
          })()), button('Отмена', () => { fresh.dataset.confirm = ''; confirmActions.remove(); }));
          fresh.append(confirmActions);
        }
      }));
      node?.replaceWith(fresh); node = fresh;
    }
    const next = previous ? previous.nextElementSibling : list.firstElementChild;
    if (next !== node) list.insertBefore(node, next);
    previous = node; existing.delete(comment.id);
  }
  for (const node of existing.values()) node.remove();
  field<HTMLButtonElement>('.napkin-comments-more', card).hidden = !last?.more;
  message(feedback, items.length ? '' : 'Комментариев пока нет.');
}

async function refreshNow() {
  const ticket = generation;
  const result: NapkinPost[] = [];
  let last: NapkinPage<NapkinPost> | undefined;
  for (let page = 0; page < pages; page++) {
    last = await request<NapkinPage<NapkinPost>>('read', { p_kind: 'feed', p_status: selectedStatus, p_offset: page * 20 });
    result.push(...last.items);
    if (!last.more) break;
  }
  if (ticket !== generation || !last) return;
  access(last);
  const anchor = [...cards.values()].find(card => card.getBoundingClientRect().top >= 0);
  const anchorTop = anchor?.getBoundingClientRect().top;
  const keep = new Set<string>();
  for (const post of new Map(result.map(item => [item.id, item])).values()) {
    posts.set(post.id, post); keep.add(post.id);
    let card = cards.get(post.id);
    if (!card) {
      card = createCard(post); cards.set(post.id, card);
      const before = [...feed.children].find(node => {
        const other = posts.get((node as HTMLElement).dataset.postId!);
        return other && (other.created_at < post.created_at || (other.created_at === post.created_at && other.id < post.id));
      });
      feed.insertBefore(card, before ?? null);
    }
    const postText = field('.napkin-text', card);
    if (postText.textContent !== post.body) postText.textContent = post.body;
    field('.napkin-author', card).textContent = post.author_name;
    field('.napkin-status', card).textContent = napkinStatuses[post.status];
    field('.napkin-updated', card).textContent = post.revision > 1 ? 'Обновлено: ' + new Date(post.updated_at).toLocaleString('ru-RU', { timeZone: 'Europe/Kiev' }) + ' (Киев)' : '';
    field('summary', field('.napkin-comments', card)).textContent = `Комментарии (${post.comment_count})`;
    const statusForm = field<HTMLFormElement>('form[data-manage]', card);
    statusForm.setAttribute('aria-label', 'Изменение статуса поста: ' + post.body.slice(0, 100));
    field<HTMLFormElement>('.napkin-comment-form', card).setAttribute('aria-label', 'Добавить комментарий к посту: ' + post.body.slice(0, 100));
    if (!statusForm.dataset.dirty) {
      field<HTMLSelectElement>('select', statusForm).value = post.status;
      statusForm.dataset.revision = String(post.revision);
    }
    for (const control of card.querySelectorAll<HTMLElement>('[data-manage]')) control.hidden = !canManage;
    field<HTMLFormElement>('.napkin-comment-form', card).hidden = !signedIn;
  }
  for (const [id, card] of cards) if (!keep.has(id)) {
    if (field<HTMLTextAreaElement>('textarea', card).value.trim() || field<HTMLFormElement>('form[data-manage]', card).dataset.dirty) {
      field('.napkin-status', card).textContent = 'Пост вне текущей выборки; черновик сохранён';
      continue;
    }
    if (card.contains(document.activeElement)) filter.focus({ preventScroll: true });
    card.remove(); cards.delete(id); posts.delete(id);
  }
  if (anchor?.isConnected && anchorTop !== undefined && window.scrollY > root.offsetTop) {
    window.scrollBy(0, anchor.getBoundingClientRect().top - anchorTop);
  }
  more.hidden = !last.more;
  message(status, result.length ? 'Посты обновляются автоматически каждые 5 секунд.' : 'Постов с таким статусом пока нет.');
  await Promise.all([...cards].filter(([, card]) => field<HTMLDetailsElement>('.napkin-comments', card).open).map(async ([id, card]) => {
    try { await loadComments(id, card); }
    catch (error) { message(field('.napkin-comments > .napkin-feedback', card), errorText(error), true); }
  }));
}
function refresh(): Promise<void> {
  if (running) return running.then(() => refresh());
  running = refreshNow().finally(() => running = undefined);
  return running;
}
function schedule() {
  clearTimeout(timer);
  if (!stopped && !document.hidden) timer = setTimeout(async () => {
    try { if (!mutations) await refresh(); }
    catch (error) { message(status, 'Автообновление не удалось. ' + errorText(error), true); }
    schedule();
  }, 5000);
}
filter.addEventListener('change', () => {
  if ([...root.querySelectorAll<HTMLTextAreaElement>('textarea')].some(input => input.value.trim())) {
    filter.value = selectedStatus; message(status, 'Сначала сохраните или очистите черновик перед сменой фильтра.', true); return;
  }
  selectedStatus = filter.value; pages = 1;
  void refresh().catch(error => message(status, errorText(error), true));
});
more.addEventListener('click', () => {
  pages++; more.disabled = true;
  void refresh().catch(error => { pages--; message(status, errorText(error), true); }).finally(() => more.disabled = false);
});
field('#napkins-refresh').addEventListener('click', () => void refresh().catch(error => message(status, errorText(error), true)));
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) void refresh().catch(error => message(status, errorText(error), true));
  schedule();
});
window.addEventListener('pagehide', () => { stopped = true; clearTimeout(timer); });
window.addEventListener('pageshow', () => { stopped = false; schedule(); });
window.addEventListener('beforeunload', event => {
  if ([...root.querySelectorAll<HTMLTextAreaElement>('textarea')].some(input => input.value.trim())) event.preventDefault();
});
if (isLocalAuthBypassEnabled) {
  field<HTMLAnchorElement>('#napkins-cabinet').href = '/test/cabinet/' + ({ admin: 'admin/', master: 'master/', test_master: 'test-master/' }[localUser] ?? 'player/');
} else if (client) {
  let identity: string | null | undefined;
  client.auth.onAuthStateChange((_event, session) => {
    const next = session?.user.id ?? null;
    if (identity !== undefined && identity !== next) {
      generation++;
      resetEditor(); feed.replaceChildren(); cards.clear(); posts.clear(); commentPages.clear();
      signedIn = false; canManage = false; editor.hidden = true;
      queueMicrotask(() => void refresh().catch(error => message(status, errorText(error), true)));
    }
    identity = next;
  });
}
void refresh().catch(error => message(status, errorText(error), true)).finally(schedule);
