const page = document.querySelector<HTMLElement>('.species-page');
const tooltip = document.getElementById('spell-tooltip');

if (page && tooltip) {
  const preview = tooltip;
  preview.classList.add('species-spell-preview');
  const templates = new Map([...page.querySelectorAll<HTMLTemplateElement>('template[data-species-spell]')]
    .map(template => [template.dataset.speciesSpell, template]));
  let current: HTMLAnchorElement | null = null;
  let pending: number | undefined;
  let leaving: number | undefined;

  function spellLink(target: EventTarget | null) {
    return target instanceof Element ? target.closest<HTMLAnchorElement>('a[data-spell-id]') : null;
  }

  function hide() {
    window.clearTimeout(pending);
    window.clearTimeout(leaving);
    current?.removeAttribute('aria-describedby');
    current = null;
    preview.hidden = true;
    preview.style.display = 'none';
    preview.setAttribute('aria-hidden', 'true');
  }

  function position(link: HTMLAnchorElement) {
    const anchor = link.getBoundingClientRect();
    const box = preview.getBoundingClientRect();
    const left = Math.max(8, Math.min(anchor.left, innerWidth - box.width - 8));
    const top = anchor.bottom + box.height + 14 <= innerHeight
      ? anchor.bottom + 6
      : Math.max(8, anchor.top - box.height - 6);
    preview.style.left = `${left}px`;
    preview.style.top = `${top}px`;
  }

  function show(link: HTMLAnchorElement) {
    const template = templates.get(link.dataset.spellId);
    if (!template || link.closest('[hidden]')) return;
    hide();
    const content = template.content.cloneNode(true) as DocumentFragment;
    // A hover preview must leave the spell link as the only actionable element.
    content.querySelectorAll('a').forEach(anchor => anchor.replaceWith(...anchor.childNodes));
    preview.replaceChildren(content);
    current = link;
    link.setAttribute('aria-describedby', preview.id);
    preview.hidden = false;
    preview.style.display = 'block';
    preview.setAttribute('aria-hidden', 'false');
    position(link);
  }

  page.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    const link = spellLink(event.target);
    if (!link) return;
    window.clearTimeout(leaving);
    if (link === current || link === spellLink(event.relatedTarget)) return;
    window.clearTimeout(pending);
    pending = window.setTimeout(() => show(link), 180);
  });
  page.addEventListener('pointerout', event => {
    const link = spellLink(event.target);
    if (!link || link === spellLink(event.relatedTarget)) return;
    window.clearTimeout(pending);
    if (event.relatedTarget instanceof Node && preview.contains(event.relatedTarget)) return;
    leaving = window.setTimeout(() => { if (current !== document.activeElement) hide(); }, 150);
  });
  preview.addEventListener('pointerenter', () => window.clearTimeout(leaving));
  preview.addEventListener('pointerleave', event => {
    if (spellLink(event.relatedTarget) !== current && document.activeElement !== current) hide();
  });
  page.addEventListener('focusin', event => {
    const link = spellLink(event.target);
    if (link) show(link);
  });
  page.addEventListener('focusout', event => { if (spellLink(event.target) === current) hide(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') hide(); });
  document.addEventListener('abilities-updated', hide);
  window.addEventListener('resize', () => { if (current) position(current); });
  window.addEventListener('scroll', () => { if (current) position(current); }, { passive: true });
}
