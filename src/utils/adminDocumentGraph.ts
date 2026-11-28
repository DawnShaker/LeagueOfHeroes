export interface GraphDocument {
  id: string;
  title: string;
  folder: string;
  tags: string[];
  archived: boolean;
  linked_ids: string[];
}

interface GraphFilters {
  focus: string;
  depth: number;
  query: string;
  folder: string;
  tag: string;
  archive: boolean;
}

export type GraphEdge = { from: string; to: string };
export type GraphPoint = { x: number; y: number };
type GraphLinks = { incoming: string[]; outgoing: string[] };
export const graphNodeWidth = 144;
export const graphNodeHeight = 52;
export const graphNodeLimit = 80;
export const graphEdgeLimit = 320;

export function documentGraphHref(workspace = '', focus = '', from = '') {
  const params = new URLSearchParams();
  if (workspace) params.set('workspace', workspace);
  if (focus) params.set('focus', focus);
  if (from) params.set('from', from);
  return `/test/cabinet/documents/graph/${params.size ? `?${params}` : ''}`;
}

function linksFor(ids: Iterable<string>, edges: GraphEdge[]) {
  const links = new Map<string, GraphLinks>(Array.from(ids, id => [id, { incoming: [], outgoing: [] }]));
  for (const edge of edges) {
    links.get(edge.from)!.outgoing.push(edge.to);
    links.get(edge.to)!.incoming.push(edge.from);
  }
  return links;
}

function distancesFrom(links: Map<string, GraphLinks>, focus: string, maxDepth = Infinity) {
  const distances = new Map([[focus, 0]]);
  const queue = [focus];
  for (let index = 0; index < queue.length; index++) {
    const id = queue[index];
    const next = distances.get(id)! + 1;
    if (next > maxDepth) break;
    const { incoming, outgoing } = links.get(id)!;
    for (const neighbor of [...incoming, ...outgoing]) {
      if (distances.has(neighbor)) continue;
      distances.set(neighbor, next);
      queue.push(neighbor);
    }
  }
  return distances;
}

export function projectDocumentGraph(documents: GraphDocument[], filters: GraphFilters) {
  const focus = documents.find(doc => doc.id === filters.focus) ?? null;
  const query = filters.query.trim().toLocaleLowerCase('ru');
  const eligible = documents.filter(doc => doc.id === focus?.id ||
    (filters.archive || !doc.archived) && (!filters.folder || doc.folder === filters.folder) &&
    (!filters.tag || doc.tags.includes(filters.tag)) && (!query || doc.title.toLocaleLowerCase('ru').includes(query)));
  eligible.sort((a, b) => a.title.localeCompare(b.title, 'ru') || a.id.localeCompare(b.id));
  const eligibleIds = new Set(eligible.map(doc => doc.id));
  const edges = eligible.flatMap(doc => Array.from(new Set(doc.linked_ids))
    .filter(to => to !== doc.id && eligibleIds.has(to)).map(to => ({ from: doc.id, to })));
  const links = linksFor(eligibleIds, edges);
  if (!focus) return { nodes: eligible, edges, links, focus, distances: new Map<string, number>() };

  const distances = distancesFrom(links, focus.id, filters.depth);
  const scopedEdges = edges.filter(edge => distances.has(edge.from) && distances.has(edge.to));
  return {
    nodes: eligible.filter(doc => distances.has(doc.id)), edges: scopedEdges,
    links: linksFor(distances.keys(), scopedEdges), focus, distances,
  };
}

type GraphProjection = ReturnType<typeof projectDocumentGraph>;

function layOutComponent(distances: Map<string, number>) {
  const layers = new Map<number, string[]>();
  for (const [id, distance] of distances) {
    const layer = layers.get(distance) ?? [];
    layer.push(id);
    layers.set(distance, layer);
  }
  const root = layers.get(0)![0];
  const points = new Map<string, GraphPoint>([[root, { x: 0, y: 0 }]]);
  const spacing = graphNodeWidth + 22;
  let radius = 0;
  for (const [distance, layer] of layers) {
    if (distance === 0) continue;
    for (let index = 0; index < layer.length;) {
      radius += spacing;
      const slots = Math.min(Math.floor(2 * Math.PI * radius / spacing), layer.length - index);
      for (let slot = 0; slot < slots; slot++, index++) {
        const angle = -Math.PI / 2 + 2 * Math.PI * slot / slots + (slots > 1 && distance % 2 === 0 ? Math.PI / slots : 0);
        points.set(layer[index], { x: radius * Math.cos(angle), y: radius * Math.sin(angle) });
      }
    }
  }
  const values = [...points.values()];
  const left = Math.min(...values.map(point => point.x)) - graphNodeWidth / 2;
  const top = Math.min(...values.map(point => point.y)) - graphNodeHeight / 2;
  const width = Math.ceil(Math.max(...values.map(point => point.x)) + graphNodeWidth / 2 - left);
  const height = Math.ceil(Math.max(...values.map(point => point.y)) + graphNodeHeight / 2 - top);
  return { points, left, top, width, height };
}

export function layoutDocumentGraph(graph: GraphProjection) {
  const degree = (id: string) => {
    const { incoming, outgoing } = graph.links.get(id)!;
    return incoming.length + outgoing.length;
  };
  const nodes = [...graph.nodes].sort((a, b) =>
    (graph.distances.get(a.id) ?? 0) - (graph.distances.get(b.id) ?? 0) || degree(b.id) - degree(a.id));
  nodes.splice(graphNodeLimit);
  const ids = new Set(nodes.map(doc => doc.id));
  const edges = graph.edges.filter(edge => ids.has(edge.from) && ids.has(edge.to));
  const links = linksFor(ids, edges);
  const remaining = new Set(ids);
  const components = [];
  const diagramEdges: GraphEdge[] = [];
  const includedEdges = new Set<string>();
  function include(edge: GraphEdge) {
    const key = `${edge.from}/${edge.to}`;
    if (diagramEdges.length >= graphEdgeLimit || includedEdges.has(key)) return;
    includedEdges.add(key);
    diagramEdges.push(edge);
  }
  for (const root of ids) {
    if (!remaining.has(root)) continue;
    const distances = distancesFrom(links, root);
    for (const [id, distance] of distances) {
      remaining.delete(id);
      if (!distance) continue;
      const neighbors = links.get(id)!;
      const predecessor = (neighbor: string) => distances.get(neighbor) === distance - 1;
      const incoming = neighbors.incoming.find(predecessor);
      // Keep one connection per reached node even when extra lines are capped.
      if (incoming) include({ from: incoming, to: id });
      else include({ from: id, to: neighbors.outgoing.find(predecessor)! });
    }
    components.push(layOutComponent(distances));
  }
  if (graph.focus) for (const edge of edges) {
    if (edge.from === graph.focus.id || edge.to === graph.focus.id) include(edge);
  }
  for (const edge of edges) {
    if (diagramEdges.length >= graphEdgeLimit) break;
    include(edge);
  }

  const padding = 24;
  const gap = 48;
  const targetWidth = Math.max(600, ...components.map(component => component.width),
    Math.sqrt(components.reduce((sum, component) => sum + (component.width + gap) * (component.height + gap), 0)) * 1.22);
  const points = new Map<string, GraphPoint>();
  let x = 0, y = 0, rowHeight = 0, width = 0;
  for (const component of components) {
    if (x > 0 && x + component.width > targetWidth) { x = 0; y += rowHeight + gap; rowHeight = 0; }
    for (const [id, point] of component.points) {
      points.set(id, { x: padding + x + point.x - component.left, y: padding + y + point.y - component.top });
    }
    width = Math.max(width, x + component.width);
    rowHeight = Math.max(rowHeight, component.height);
    x += component.width + gap;
  }
  return {
    nodes, edges: diagramEdges, points,
    width: width + 2 * padding, height: y + rowHeight + 2 * padding,
  };
}
