type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
const fields = new WeakSet<Field>();
const roots = new WeakSet<HTMLElement>();
const custom = new WeakMap<Field, string>();
let sequence = 0;
let announceTimer: ReturnType<typeof setTimeout> | undefined;

function uniqueId(base: string) {
  let id = base;
  while (document.getElementById(id)) id = base + '-' + ++sequence;
  return id;
}

function tokens(field: Element, attribute: string, id: string, add: boolean) {
  const values = new Set((field.getAttribute(attribute) ?? '').split(/\s+/).filter(Boolean));
  if (add) values.add(id); else values.delete(id);
  if (values.size) field.setAttribute(attribute, [...values].join(' ')); else field.removeAttribute(attribute);
}

function errorNode(field: Field): HTMLElement {
  const id = field.dataset.portalError!;
  let node = document.getElementById(id);
  if (!node) {
    node = document.createElement('small');
    node.id = id; node.className = 'portal-form-error'; node.hidden = true;
    (field.closest('label') ?? field.parentElement)!.append(node);
  }
  return node;
}

function show(field: Field, invalid: boolean) {
  const node = errorNode(field);
  node.textContent = invalid ? custom.get(field) ?? field.validationMessage : '';
  node.hidden = !invalid;
  field.setAttribute('aria-invalid', String(invalid));
  tokens(field, 'aria-describedby', node.id, invalid);
}

function announce(field: Field) {
  clearTimeout(announceTimer);
  announceTimer = setTimeout(() => {
    if (!field.isConnected || field.closest('[hidden],[inert]') || field.getAttribute('aria-invalid') !== 'true') return;
    const container = field.closest('dialog') ?? field.closest('main') ?? field.closest('form')!;
    let live = container.querySelector<HTMLElement>('[data-portal-form-announcer]');
    if (!live) { live = document.createElement('span'); live.dataset.portalFormAnnouncer = ''; live.className = 'portal-form-announcer'; live.setAttribute('aria-live', 'polite'); container.append(live); }
    const label = document.getElementById(field.getAttribute('aria-labelledby')?.split(' ')[0] ?? '')?.cloneNode(true) as HTMLElement | undefined;
    label?.querySelectorAll('[aria-hidden=true]').forEach(node => node.remove());
    const name = label?.textContent?.trim() ?? '';
    live.textContent = name + ': ' + errorNode(field).textContent;
  }, 500);
}

function enhance(field: Field, prefix: string) {
  if (fields.has(field) || field.matches('[type=hidden]')) return;
  fields.add(field);
  if (!field.id) { field.id = uniqueId(`${prefix}-field-${++sequence}`); field.dataset.portalGeneratedId = ''; }
  field.dataset.portalError = uniqueId(field.id + '-portal-error');
  if (!field.hasAttribute('aria-invalid')) field.setAttribute('aria-invalid', 'false');
  const label = field.labels?.[0];
  if (label) {
    label.htmlFor = field.id;
    const parts = [...label.childNodes].filter(n => n !== field && (n.nodeType === Node.TEXT_NODE ? n.textContent?.trim() : n instanceof HTMLElement && !n.matches('small,input,select,textarea,[data-portal-label]')));
    if (parts.length) {
      const name = document.createElement('span'); name.id = uniqueId(field.id + '-label'); name.dataset.portalLabel = '';
      label.insertBefore(name, parts[0]); for (const part of parts) name.append(part);
      if (!field.hasAttribute('aria-labelledby')) field.setAttribute('aria-labelledby', name.id);
      if (field.required) { const mark = document.createElement('span'); mark.className = 'portal-required'; mark.textContent = ' *'; mark.setAttribute('aria-hidden', 'true'); name.append(mark); }
    }
    for (const hint of label.querySelectorAll<HTMLElement>('small:not(.portal-form-error)')) {
      hint.id ||= `${field.id}-hint-${++sequence}`;
      tokens(field, 'aria-describedby', hint.id, true);
    }
  }
  if (field.hasAttribute('data-adv-prepared')) {
    const spell = field.closest('[data-adv-spell-row]')?.querySelector<HTMLInputElement>('[data-adv-spell]');
    const spellName = spell?.getAttribute('aria-labelledby');
    if (spellName) for (const id of spellName.split(/\s+/)) tokens(field, 'aria-labelledby', id, true);
  }
  const form = field.form;
  if (form && !form.hasAttribute('aria-label') && !form.hasAttribute('aria-labelledby')) {
    const title = form.closest('details')?.querySelector(':scope > summary')?.textContent
      ?? form.querySelector('button[type=submit]')?.textContent ?? 'Параметры';
    form.setAttribute('aria-label', title.trim());
  }
  if (field.required && form && !form.querySelector('[data-portal-required-hint]')) {
    const hint = document.createElement('small'); hint.dataset.portalRequiredHint = ''; hint.className = 'portal-required-hint'; hint.textContent = '* — обязательные поля.'; form.prepend(hint);
  }
  errorNode(field);
}

/** Custom errors have a concrete field; unknown server errors stay form summaries. */
export function setPortalFieldError(field: Field, message: string, focus = false) {
  enhance(field, 'portal'); custom.set(field, message); field.setCustomValidity(message); show(field, true);
  if (focus) requestAnimationFrame(() => { if (field.isConnected && !field.disabled && !field.closest('[hidden],[inert]')) field.focus(); });
}

export function clearPortalFieldError(field: Field) {
  custom.delete(field); field.setCustomValidity('');
  if (fields.has(field)) show(field, false);
}

export function initializePortalForms(root: HTMLElement) {
  if (roots.has(root)) return;
  roots.add(root);
  const prefix = root.id || 'portal';
  let lastForm: HTMLFormElement | null = null;
  let firstInvalid: Field | null = null;
  const scan = (scope: Element) => {
    if (scope.matches('input,select,textarea')) enhance(scope as Field, prefix);
    for (const field of scope.querySelectorAll<Field>('input,select,textarea')) enhance(field, prefix);
  };
  scan(root);
  const observer = new MutationObserver(records => {
    const statuses = new Set<HTMLElement>();
    for (const record of records) {
      for (const node of record.addedNodes) if (node instanceof Element && (node.matches('input,select,textarea') || node.querySelector('input,select,textarea'))) scan(node);
      const target = record.target instanceof Element ? record.target : record.target.parentElement;
      const status = target?.closest<HTMLElement>('[role=status],[role=alert]');
      if (status?.dataset.kind === 'error' && status.textContent?.trim()) statuses.add(status);
    }
    if (!lastForm?.isConnected) return;
    for (const status of statuses) {
      status.id ||= prefix + '-summary-' + ++sequence;
      tokens(lastForm, 'aria-describedby', status.id, true);
      const active = document.activeElement;
      if (active === document.body || active instanceof HTMLElement && lastForm.contains(active)) {
        status.tabIndex = -1; status.focus();
      }
    }
  });
  observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['data-kind'] });
  root.addEventListener('submit', event => { lastForm = event.target as HTMLFormElement; firstInvalid = null; }, true);
  root.addEventListener('invalid', event => {
    const field = event.target as Field; if (!fields.has(field)) return;
    show(field, true);
    if (!firstInvalid) { firstInvalid = field; requestAnimationFrame(() => { if (field.isConnected && !field.disabled) field.focus(); firstInvalid = null; }); }
  }, true);
  root.addEventListener('input', event => {
    const field = event.target as Field; if (!fields.has(field)) return;
    if (custom.has(field)) clearPortalFieldError(field);
    else if (field.getAttribute('aria-invalid') === 'true' && field.validity.valid) show(field, false);
    clearTimeout(announceTimer);
    for (const live of root.querySelectorAll<HTMLElement>('[data-portal-form-announcer]')) live.textContent = '';
  });
  root.addEventListener('blur', event => {
    const field = event.target as Field; if (!fields.has(field) || field.disabled) return;
    // A message can still be composed with emoji/GIF controls after leaving the
    // textarea. Validating its empty value on blur would move those click targets.
    if (field.hasAttribute('data-portal-submit-only')) return;
    if (custom.has(field) || field.matches(':user-invalid')) { show(field, !field.validity.valid); if (!field.validity.valid) announce(field); }
  }, true);
  root.addEventListener('change', event => {
    const field = event.target as Field; if (!fields.has(field)) return;
    if (field.hasAttribute('data-portal-submit-only') && field.getAttribute('aria-invalid') !== 'true') return;
    if (field.matches(':user-invalid')) show(field, !field.validity.valid);
    else if (field.validity.valid) show(field, false);
  });
  root.addEventListener('reset', () => { clearTimeout(announceTimer); for (const live of root.querySelectorAll<HTMLElement>('[data-portal-form-announcer]')) live.textContent = ''; setTimeout(() => { for (const field of root.querySelectorAll<Field>('input,select,textarea')) if (fields.has(field)) { custom.delete(field); field.setCustomValidity(''); show(field, false); } }); }, true);
  window.addEventListener('pagehide', () => { clearTimeout(announceTimer); observer.disconnect(); });
  window.addEventListener('pageshow', event => { if (event.persisted && root.isConnected) observer.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['data-kind'] }); });
}
