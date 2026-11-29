import { canvasBounds, canvasLimits, canvasMoveMembers, type CanvasEdge, type CanvasNode, type CanvasSide, type DocumentCanvas } from '../../utils/adminDocumentCanvas';

export const canvasColor = (color?: string) => color?.startsWith('#') ? color : ({
  '1': 'var(--account-error)', '2': '#b96a22', '3': 'var(--account-gold)', '4': 'var(--account-success)', '5': '#278297', '6': 'var(--primary)',
} as Record<string, string>)[color ?? ''];

type Point = { x: number; y: number };
const namespace = 'http://www.w3.org/2000/svg';
const vectors: Record<CanvasSide, Point> = { top: { x: 0, y: -1 }, right: { x: 1, y: 0 }, bottom: { x: 0, y: 1 }, left: { x: -1, y: 0 } };
type Member = { node: CanvasNode; x: number; y: number };

function linePoints(source: CanvasNode, target: CanvasNode, edge: CanvasEdge, origin: Point) {
  const dx = target.x + target.width / 2 - source.x - source.width / 2;
  const dy = target.y + target.height / 2 - source.y - source.height / 2;
  const horizontal = Math.abs(dx) >= Math.abs(dy);
  const from = edge.fromSide ?? (source === target ? 'right' : horizontal ? dx >= 0 ? 'right' : 'left' : dy >= 0 ? 'bottom' : 'top');
  const to = edge.toSide ?? (source === target ? 'top' : horizontal ? dx >= 0 ? 'left' : 'right' : dy >= 0 ? 'top' : 'bottom');
  function anchor(node: CanvasNode, side: CanvasSide) {
    const v = vectors[side];
    return { x: node.x - origin.x + node.width * (1 + v.x) / 2, y: node.y - origin.y + node.height * (1 + v.y) / 2 };
  }
  const p1 = anchor(source, from), p2 = anchor(target, to);
  const offset = Math.max(30, Math.min(220, Math.hypot(p2.x - p1.x, p2.y - p1.y) * .45));
  const a = { x: p1.x + vectors[from].x * offset, y: p1.y + vectors[from].y * offset };
  const b = { x: p2.x + vectors[to].x * offset, y: p2.y + vectors[to].y * offset };
  return { d: `M${p1.x},${p1.y} C${a.x},${a.y} ${b.x},${b.y} ${p2.x},${p2.y}`,
    x: (p1.x + 3 * a.x + 3 * b.x + p2.x) / 8, y: (p1.y + 3 * a.y + 3 * b.y + p2.y) / 8 - 4 };
}

function snapshot(board: DocumentCanvas, node: CanvasNode): Member[] {
  return canvasMoveMembers(board, node).map(member => ({ node: member, x: member.x, y: member.y }));
}

function position(members: Member[], x: number, y: number) {
  const cap = canvasLimits.coordinate;
  const clamp = (value: number, field: 'x' | 'y') => Math.round(Math.min(cap - Math.max(...members.map(member => member[field])),
    Math.max(-cap - Math.min(...members.map(member => member[field])), value)));
  const dx = clamp(x, 'x'), dy = clamp(y, 'y');
  for (const member of members) { member.node.x = member.x + dx; member.node.y = member.y + dy; }
  return Boolean(dx || dy);
}

interface StageOptions {
  name: (node: CanvasNode) => string;
  content: (node: CanvasNode, body: HTMLElement) => void;
  select: (node: CanvasNode) => void;
  commit: () => void;
  locked: () => boolean;
  writable: () => boolean;
}

export function createCanvasStage(root: HTMLElement, options: StageOptions) {
  const el = (id: string) => root.querySelector<HTMLElement>(`#doccanvas-${id}`)!;
  const viewport = el('viewport'), spacer = el('spacer'), stage = el('stage');
  const empty: DocumentCanvas = { nodes: [], edges: [] };
  let board = empty;
  let box = canvasBounds(board);
  let scale = 1;
  let selected = '';
  const nodes = new Map<string, { card: HTMLElement; handle: HTMLElement }>();
  const arrows = document.createElementNS(namespace, 'svg');
  arrows.classList.add('doccanvas-arrows');
  arrows.setAttribute('aria-hidden', 'true');
  let paths: { edge: CanvasEdge; path: SVGPathElement; label?: SVGTextElement }[] = [];
  let drag: { members: Member[]; pointer: number; x: number; y: number; left: number; top: number; moved: boolean } | null = null;
  let frame = 0;

  function updateGeometry() {
    for (const node of board.nodes) {
      const card = nodes.get(node.id)!.card;
      card.style.transform = `translate(${node.x - box.left}px,${node.y - box.top}px)`;
    }
    const byId = new Map(board.nodes.map(node => [node.id, node]));
    for (const { edge, path, label } of paths) {
      const p = linePoints(byId.get(edge.fromNode)!, byId.get(edge.toNode)!, edge, { x: box.left, y: box.top });
      path.setAttribute('d', p.d);
      if (label) { label.setAttribute('x', String(p.x)); label.setAttribute('y', String(p.y)); }
    }
  }

  function colorArrow(edge: CanvasEdge, index: number, defs: SVGDefsElement) {
    const marker = document.createElementNS(namespace, 'marker');
    marker.id = `doccanvas-arrow-${index}`;
    for (const [key, value] of Object.entries({ viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '7', markerHeight: '7', orient: 'auto-start-reverse' })) marker.setAttribute(key, value);
    const triangle = document.createElementNS(namespace, 'path');
    triangle.setAttribute('d', 'M0 0 L10 5 L0 10 Z');
    triangle.style.fill = canvasColor(edge.color) ?? 'var(--account-muted)';
    marker.append(triangle);
    defs.append(marker);
    return `url(#${marker.id})`;
  }

  function drawEdges() {
    arrows.setAttribute('width', String(box.width));
    arrows.setAttribute('height', String(box.height));
    const defs = document.createElementNS(namespace, 'defs');
    arrows.replaceChildren(defs);
    paths = board.edges.map((edge, index) => {
      const path = document.createElementNS(namespace, 'path');
      path.classList.add('doccanvas-arrow');
      path.style.stroke = canvasColor(edge.color) ?? 'var(--account-muted)';
      if (edge.fromEnd === 'arrow' || edge.toEnd !== 'none') {
        const marker = colorArrow(edge, index, defs);
        if (edge.fromEnd === 'arrow') path.setAttribute('marker-start', marker);
        if (edge.toEnd !== 'none') path.setAttribute('marker-end', marker);
      }
      arrows.append(path);
      const label = edge.label ? document.createElementNS(namespace, 'text') : undefined;
      if (label) { label.classList.add('doccanvas-edge-text'); label.textContent = edge.label; arrows.append(label); }
      return { edge, path, label };
    });
  }

  function setScale(value: number) {
    scale = Math.min(1.65, Math.max(.12, value));
    stage.style.transform = `scale(${scale})`;
    spacer.style.inlineSize = `${Math.ceil(box.width * scale)}px`;
    spacer.style.blockSize = `${Math.ceil(box.height * scale)}px`;
    el('scale').textContent = `${Math.round(scale * 100)}%`;
  }

  function fit() {
    if (!viewport.clientWidth || !viewport.clientHeight) return;
    setScale(Math.min(1, (viewport.clientWidth - 2) / box.width, (viewport.clientHeight - 2) / box.height));
    viewport.scrollLeft = viewport.scrollTop = 0;
  }

  function centerOffset() { return Math.max(0, (viewport.clientWidth - box.width * scale) / 2); }
  function center() {
    return { x: box.left + (viewport.scrollLeft + viewport.clientWidth / 2 - centerOffset()) / scale,
      y: box.top + (viewport.scrollTop + viewport.clientHeight / 2) / scale };
  }
  function align(point: Point) {
    viewport.scrollLeft = (point.x - box.left) * scale + centerOffset() - viewport.clientWidth / 2;
    viewport.scrollTop = (point.y - box.top) * scale - viewport.clientHeight / 2;
  }
  function zoom(factor: number) { const point = center(); setScale(scale * factor); align(point); }
  el('zoom-out').addEventListener('click', () => zoom(.8));
  el('zoom-in').addEventListener('click', () => zoom(1.25));
  el('fit').addEventListener('click', fit);

  function select(id: string) {
    selected = id;
    for (const [key, node] of nodes) {
      node.card.classList.toggle('is-selected', key === id);
      if (node.handle instanceof HTMLButtonElement) node.handle.setAttribute('aria-pressed', String(key === id));
    }
  }

  function refreshNode(node: CanvasNode) {
    const parts = nodes.get(node.id);
    if (!parts) return;
    const name = options.name(node);
    parts.handle.textContent = name;
    parts.handle.title = name;
    if (parts.handle instanceof HTMLButtonElement) parts.handle.setAttribute('aria-label', `${name}. Выбрать, стрелки перемещают карточку.`);
    const body = parts.card.querySelector<HTMLElement>('.doccanvas-node-body');
    if (body) { body.replaceChildren(); options.content(node, body); }
  }

  function attachPointer(handle: HTMLButtonElement, node: CanvasNode) {
    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || drag || options.locked()) return;
      drag = { members: snapshot(board, node), pointer: event.pointerId, x: event.clientX, y: event.clientY,
        left: viewport.scrollLeft, top: viewport.scrollTop, moved: false };
      handle.setPointerCapture(event.pointerId);
      handle.focus({ preventScroll: true });
      options.select(node);
    });
    handle.addEventListener('pointermove', event => {
      if (!drag || drag.pointer !== event.pointerId) return;
      const dx = (event.clientX - drag.x + viewport.scrollLeft - drag.left) / scale;
      const dy = (event.clientY - drag.y + viewport.scrollTop - drag.top) / scale;
      if (!drag.moved && Math.hypot(dx, dy) < 3) return;
      drag.moved = true;
      handle.classList.add('is-dragging');
      position(drag.members, dx, dy);
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; updateGeometry(); });
    });
    const finish = (event: PointerEvent, cancelled: boolean) => {
      if (!drag || drag.pointer !== event.pointerId) return;
      const movement = drag;
      drag = null;
      handle.classList.remove('is-dragging');
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      if (!movement.moved) return;
      if (cancelled) { position(movement.members, 0, 0); updateGeometry(); return; }
      options.commit();
      render(board);
      nodes.get(node.id)?.handle.focus({ preventScroll: true });
    };
    handle.addEventListener('pointerup', event => finish(event, false));
    handle.addEventListener('pointercancel', event => finish(event, true));
    handle.addEventListener('lostpointercapture', event => finish(event, true));
    handle.addEventListener('keydown', event => {
      const offset = ({ ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowDown: [0, 1], ArrowLeft: [-1, 0] } as Record<string, number[]>)[event.key];
      if (!offset || options.locked()) return;
      event.preventDefault();
      const step = event.shiftKey ? 1 : 20;
      options.select(node);
      if (position(snapshot(board, node), offset[0] * step, offset[1] * step)) options.commit();
      render(board);
      nodes.get(node.id)?.handle.focus();
    });
  }

  function render(next: DocumentCanvas, reset = false) {
    const point = center();
    board = next;
    box = canvasBounds(board);
    stage.style.inlineSize = `${box.width}px`;
    stage.style.blockSize = `${box.height}px`;
    nodes.clear();
    const cards = board.nodes.map((node, index) => {
      const card = document.createElement('article');
      card.className = 'doccanvas-node';
      card.classList.toggle('is-group', node.type === 'group');
      card.dataset.node = node.id;
      card.style.inlineSize = `${node.width}px`;
      card.style.blockSize = `${node.height}px`;
      if (canvasColor(node.color)) card.style.setProperty('--node-border', canvasColor(node.color)!);
      card.style.zIndex = String(index + 2);
      const handle = document.createElement(options.writable() ? 'button' : 'div');
      handle.className = 'doccanvas-handle';
      if (handle instanceof HTMLButtonElement) {
        handle.type = 'button';
        handle.addEventListener('click', () => { if (!options.locked()) options.select(node); });
        attachPointer(handle, node);
      }
      card.append(handle);
      if (node.type !== 'group') {
        const body = document.createElement('div');
        body.id = `doccanvas-card-content-${index}`;
        body.className = 'doccanvas-node-body';
        card.append(body);
      }
      nodes.set(node.id, { card, handle });
      refreshNode(node);
      return card;
    });
    drawEdges();
    stage.replaceChildren(arrows, ...cards);
    updateGeometry();
    select(selected);
    if (reset) fit(); else { setScale(scale); align(point); }
  }

  return {
    render, select, refreshNode, dragging: () => Boolean(drag),
    reveal: (node: CanvasNode) => align({ x: node.x + node.width / 2, y: node.y + node.height / 2 }),
    move(node: CanvasNode, x: number, y: number) { return position(snapshot(board, node), x - node.x, y - node.y); },
  };
}
