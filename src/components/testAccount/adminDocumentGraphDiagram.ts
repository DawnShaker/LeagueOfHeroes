import { documentHref } from '../../utils/adminDocumentMarkdown';
import { graphNodeHeight, graphNodeWidth, type GraphPoint, type layoutDocumentGraph } from '../../utils/adminDocumentGraph';

const svgNamespace = 'http://www.w3.org/2000/svg';
const arrowId = 'docgraph-arrow';
const minScale = .2;
const maxScale = 1.65;
type GraphLayout = ReturnType<typeof layoutDocumentGraph>;

function edgePath(source: GraphPoint, target: GraphPoint, reciprocal: boolean) {
  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const border = Math.min((graphNodeWidth / 2 + 2) / Math.abs(dx), (graphNodeHeight / 2 + 2) / Math.abs(dy));
  const start = { x: source.x + border * dx, y: source.y + border * dy };
  const end = { x: target.x - border * dx, y: target.y - border * dy };
  if (!reciprocal) return `M${start.x},${start.y} L${end.x},${end.y}`;
  const bend = 30 / Math.hypot(dx, dy);
  const middle = { x: (source.x + target.x) / 2 - dy * bend, y: (source.y + target.y) / 2 + dx * bend };
  return `M${start.x},${start.y} Q${middle.x},${middle.y} ${end.x},${end.y}`;
}

function drawEdges(layout: GraphLayout) {
  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.classList.add('docgraph-edges');
  svg.setAttribute('width', String(layout.width));
  svg.setAttribute('height', String(layout.height));
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');

  const definitions = document.createElementNS(svgNamespace, 'defs');
  const marker = document.createElementNS(svgNamespace, 'marker');
  marker.id = arrowId;
  marker.setAttribute('viewBox', '0 0 10 10');
  marker.setAttribute('refX', '9');
  marker.setAttribute('refY', '5');
  marker.setAttribute('markerWidth', '7');
  marker.setAttribute('markerHeight', '7');
  marker.setAttribute('orient', 'auto');
  const arrow = document.createElementNS(svgNamespace, 'path');
  arrow.setAttribute('d', 'M0 0 L10 5 L0 10 Z');
  arrow.setAttribute('fill', 'currentColor');
  marker.append(arrow);
  definitions.append(marker);
  svg.append(definitions);

  const pairs = new Set(layout.edges.map(edge => `${edge.from}/${edge.to}`));
  const paths = layout.edges.map(edge => {
    const path = document.createElementNS(svgNamespace, 'path');
    path.classList.add('docgraph-edge');
    path.dataset.from = edge.from;
    path.dataset.to = edge.to;
    path.setAttribute('marker-end', `url(#${arrowId})`);
    path.setAttribute('d', edgePath(layout.points.get(edge.from)!, layout.points.get(edge.to)!, pairs.has(`${edge.to}/${edge.from}`)));
    svg.append(path);
    return { ...edge, path };
  });
  return { svg, paths };
}

export function createDocumentGraphDiagram(root: HTMLElement) {
  const el = <T extends HTMLElement = HTMLElement>(id: string) => root.querySelector<T>(`#docgraph-${id}`)!;
  const viewport = el('viewport');
  const spacer = el('spacer');
  const diagram = el('diagram');
  const zoomIn = el<HTMLButtonElement>('zoom-in');
  const zoomOut = el<HTMLButtonElement>('zoom-out');
  let width = 0, height = 0, scale = 1, autoFit = true;
  let drag: { id: number; startX: number; startY: number; left: number; top: number } | null = null;

  function centerOffset(container: number, content: number) { return Math.max(0, (container - content) / 2); }

  function setScale(next: number, preserveCenter: boolean) {
    if (!width || !height || !viewport.clientWidth) return;
    const viewportWidth = viewport.clientWidth;
    const viewportHeight = viewport.clientHeight;
    const x = (viewport.scrollLeft + viewportWidth / 2 - centerOffset(viewportWidth, width * scale)) / scale;
    const y = (viewport.scrollTop + viewportHeight / 2 - centerOffset(viewportHeight, height * scale)) / scale;
    scale = Math.max(minScale, Math.min(maxScale, next));
    spacer.style.inlineSize = `${Math.ceil(width * scale)}px`;
    spacer.style.blockSize = `${Math.ceil(height * scale)}px`;
    spacer.style.marginBlockStart = `${Math.floor(centerOffset(viewport.clientHeight, height * scale))}px`;
    diagram.style.transform = `scale(${scale})`;
    viewport.scrollLeft = preserveCenter ? x * scale + centerOffset(viewport.clientWidth, width * scale) - viewport.clientWidth / 2 : 0;
    viewport.scrollTop = preserveCenter ? y * scale + centerOffset(viewport.clientHeight, height * scale) - viewport.clientHeight / 2 : 0;
    el('scale').textContent = `${Math.round(scale * 100)}%`;
    zoomOut.setAttribute('aria-disabled', String(scale <= minScale));
    zoomIn.setAttribute('aria-disabled', String(scale >= maxScale));
  }

  function fit() {
    autoFit = true;
    setScale(Math.min(1, (viewport.clientWidth - 2) / width, (viewport.clientHeight - 2) / height), false);
  }

  function zoom(direction: number, control: HTMLButtonElement) {
    if (control.getAttribute('aria-disabled') === 'true') return;
    autoFit = false;
    setScale(scale * 1.25 ** direction, true);
  }

  zoomIn.addEventListener('click', () => zoom(1, zoomIn));
  zoomOut.addEventListener('click', () => zoom(-1, zoomOut));
  el('fit').addEventListener('click', fit);
  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(() => { if (autoFit) fit(); else setScale(scale, true); }).observe(viewport);
  } else {
    window.addEventListener('resize', () => { if (autoFit) fit(); else setScale(scale, true); });
  }

  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || (event.target as Element).closest('a') ||
      (viewport.scrollWidth <= viewport.clientWidth && viewport.scrollHeight <= viewport.clientHeight)) return;
    const bounds = viewport.getBoundingClientRect();
    if (event.clientX >= bounds.left + viewport.clientLeft + viewport.clientWidth ||
      event.clientY >= bounds.top + viewport.clientTop + viewport.clientHeight) return;
    drag = { id: event.pointerId, startX: event.clientX, startY: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('is-dragging');
    viewport.focus({ preventScroll: true });
    event.preventDefault();
  });
  viewport.addEventListener('pointermove', event => {
    if (event.pointerId !== drag?.id) return;
    viewport.scrollLeft = drag.left + drag.startX - event.clientX;
    viewport.scrollTop = drag.top + drag.startY - event.clientY;
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) viewport.addEventListener(type, event => {
    if (event.pointerId !== drag?.id) return;
    drag = null;
    viewport.classList.remove('is-dragging');
  });

  return {
    clear() {
      width = height = 0;
      diagram.replaceChildren();
    },
    render(layout: GraphLayout, focus: string) {
      width = layout.width;
      height = layout.height;
      diagram.style.inlineSize = `${width}px`;
      diagram.style.blockSize = `${height}px`;
      const { svg, paths } = drawEdges(layout);
      const nodes = layout.nodes.map(doc => {
        const point = layout.points.get(doc.id)!;
        const node = document.createElement('a');
        node.className = 'docgraph-node';
        node.classList.toggle('is-focus', doc.id === focus);
        node.href = documentHref(doc.id);
        node.title = doc.title;
        node.style.inlineSize = `${graphNodeWidth}px`;
        node.style.blockSize = `${graphNodeHeight}px`;
        node.style.left = `${point.x - graphNodeWidth / 2}px`;
        node.style.top = `${point.y - graphNodeHeight / 2}px`;
        const label = document.createElement('span');
        label.textContent = doc.title;
        node.append(label);
        const highlight = (active: boolean) => {
          for (const edge of paths) edge.path.classList.toggle('is-connected', active && (edge.from === doc.id || edge.to === doc.id));
        };
        node.addEventListener('pointerenter', () => highlight(true));
        node.addEventListener('pointerleave', () => highlight(node.matches(':focus')));
        node.addEventListener('focus', () => highlight(true));
        node.addEventListener('blur', () => highlight(node.matches(':hover')));
        return node;
      });
      diagram.replaceChildren(svg, ...nodes);
      fit();
    },
  };
}
