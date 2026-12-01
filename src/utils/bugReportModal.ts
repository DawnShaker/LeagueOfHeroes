/** Native modality is scoped to its document; isolate only the parent frame's siblings. */
export function isolateBugReportFrame(host: HTMLIFrameElement): () => void {
  const doc = host.ownerDocument;
  const previous = new Map<Element, boolean>();
  function isolate() {
    let branch: Element = host;
    while (branch.parentElement && branch !== doc.body) {
      for (const sibling of branch.parentElement.children) {
        if (sibling === branch || previous.has(sibling)) continue;
        previous.set(sibling, sibling.hasAttribute('inert'));
        sibling.setAttribute('inert', '');
      }
      branch = branch.parentElement;
    }
  }
  isolate();
  const observer = new MutationObserver(isolate);
  observer.observe(doc.body, { childList: true, subtree: true });
  return () => {
    observer.disconnect();
    for (const [element, wasInert] of previous) {
      if (!wasInert) element.removeAttribute('inert');
    }
    previous.clear();
  };
}

export function installBugReportLightDismiss(dialog: HTMLDialogElement) {
  if ('closedBy' in HTMLDialogElement.prototype) return;
  let pointer: number | null = null;
  const outside = (event: PointerEvent) => {
    const r = dialog.getBoundingClientRect();
    return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
  };
  dialog.addEventListener('pointerdown', event => { pointer = outside(event) ? event.pointerId : null; });
  dialog.addEventListener('pointerup', event => {
    const close = pointer === event.pointerId && outside(event);
    pointer = null;
    if (close) dialog.close();
  });
  dialog.addEventListener('pointercancel', () => { pointer = null; });
  dialog.addEventListener('close', () => { pointer = null; });
}
