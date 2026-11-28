import { testAccountSupabase } from './testAccount';

/** One identity per document. A replacement identity starts with a fresh page. */
let userId: string | null = null;
let revision = 0;
let ended = false;
let ready: Promise<void> | undefined;
let verifying: Promise<void> | undefined;
const masked = new Map<HTMLElement, boolean>();

class PrivateSessionEnded extends Error {
  readonly status = 401;
  constructor() { super('Сессия изменилась. Войдите в аккаунт заново.'); }
}

function mask() {
  for (const main of document.querySelectorAll<HTMLElement>('main')) {
    if (!masked.has(main)) masked.set(main, main.hidden);
    main.hidden = true;
  }
}

function end() {
  if (ended) return;
  ended = true;
  revision++;
  mask();
  // Clear drafts before navigation so beforeunload cannot retain the old session.
  for (const field of document.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input,select,textarea')) {
    field.value = '';
    field.disabled = true;
    if (field instanceof HTMLInputElement) field.checked = false;
  }
  for (const dialog of document.querySelectorAll<HTMLDialogElement>('dialog[open]')) dialog.close();
  const href = '/test/auth/?next=' + encodeURIComponent(location.pathname);
  for (const main of masked.keys()) {
    const notice = document.createElement('p');
    notice.setAttribute('role', 'alert');
    notice.textContent = 'Сессия изменилась. ';
    const signIn = document.createElement('a');
    signIn.href = href;
    signIn.textContent = 'Войти в аккаунт заново';
    notice.append(signIn);
    main.replaceChildren(notice);
    // A safe way forward also remains if another tool cancels beforeunload.
    main.hidden = false;
  }
  // A full navigation also discards controller maps, selected objects and files.
  // Do not carry record IDs or search strings into a different account.
  location.replace(href);
}

function accept(nextId: string | null) {
  if (ended) return;
  if (userId && userId !== nextId) { end(); return; }
  userId = nextId;
}

async function verify() {
  if (!testAccountSupabase || ended) return;
  if (verifying) return verifying;
  const ticket = revision;
  verifying = (async () => {
    try {
      const { data, error } = await testAccountSupabase!.auth.getSession();
      if (ended || ticket !== revision) return;
      if (error) { if (userId) end(); return; }
      accept(data.session?.user.id ?? null);
      if (!ended) {
        for (const [main, hidden] of masked) main.hidden = hidden;
        masked.clear();
      }
    } catch { if (userId) end(); }
    finally { verifying = undefined; }
  })();
  return verifying;
}

function initialize() {
  if (ready) return ready;
  // The public bug widget already owns its identity lifecycle and stays usable
  // for guests. Only full private tools need the page-wide navigation boundary.
  if (typeof window === 'undefined' || !testAccountSupabase
    || !document.querySelector('#test-cabinet,#tool-content,#stats-content')) return Promise.resolve();
  testAccountSupabase.auth.onAuthStateChange((event, session) => {
    // Never await SDK methods inside its auth callback (the SDK holds a lock).
    if (event === 'SIGNED_OUT' && userId) end();
    else if (session) accept(session.user.id);
  });
  window.addEventListener('pagehide', () => { if (userId && !ended) mask(); });
  window.addEventListener('pageshow', event => { if (event.persisted && !ended) void verify(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && userId && !ended) void verify();
  });
  ready = verify();
  return ready;
}

/** Guard every private transport, including local test transports and nested tools. */
export async function withPrivateSession<T>(operation: () => Promise<T>): Promise<T> {
  await initialize();
  if (ended) throw new PrivateSessionEnded();
  const ticket = revision;
  try {
    const value = await operation();
    if (ended || ticket !== revision) throw new PrivateSessionEnded();
    return value;
  } catch (error) {
    if (ended || ticket !== revision) throw new PrivateSessionEnded();
    throw error;
  }
}
