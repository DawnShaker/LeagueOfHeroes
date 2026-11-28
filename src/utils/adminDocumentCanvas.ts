export const canvasLimits = { nodes: 120, edges: 260, coordinate: 50000, width: 2400, height: 1800, bytes: 360000 } as const;
export const canvasSides = ['top', 'right', 'bottom', 'left'] as const;
export type CanvasSide = (typeof canvasSides)[number];
export type CanvasEnd = 'none' | 'arrow';

interface CanvasBox { id: string; x: number; y: number; width: number; height: number; color?: string }
export type CanvasNode = CanvasBox & (
  { type: 'text'; text: string } | { type: 'link'; url: string } | { type: 'file'; file: string; subpath?: string } |
  { type: 'group'; label?: string; background?: string; backgroundStyle?: 'cover' | 'ratio' | 'repeat' }
);
export interface CanvasEdge {
  id: string; fromNode: string; toNode: string; label?: string; color?: string;
  fromSide?: CanvasSide; toSide?: CanvasSide; fromEnd?: CanvasEnd; toEnd?: CanvasEnd;
}
export interface DocumentCanvas { nodes: CanvasNode[]; edges: CanvasEdge[] }
type DocumentPath = { id: string; title: string; folder: string };
const uuid = '[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}';
const documentReference = new RegExp(`^documents/(${uuid})\\.md$`, 'i');
const attachmentReference = new RegExp(`^attachments/(${uuid})/([^/]+)$`, 'i');

export function documentCanvasHref(workspace = '', from = '', board = '') {
  const params = new URLSearchParams();
  if (workspace) params.set('workspace', workspace);
  if (from) params.set('from', from);
  if (board) params.set('board', board);
  return `/test/cabinet/documents/canvas/${params.size ? `?${params}` : ''}`;
}

export const canvasDocumentFile = (id: string) => `documents/${id}.md`;
export const canvasAttachmentFile = (id: string, key: string) => `attachments/${id}/${key}`;

export function canvasFileTarget(file: string) {
  const doc = documentReference.exec(file);
  if (doc) return { documentId: doc[1].toLowerCase(), key: null };
  const attachment = attachmentReference.exec(file);
  return attachment ? { documentId: attachment[1].toLowerCase(), key: attachment[2] } : null;
}

export function safeCanvasUrl(value: string) {
  if (!/^https?:\/\//i.test(value.trim())) return null;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

function object(value: unknown, label: string) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`${label} должен быть объектом JSON.`);
  return value as Record<string, unknown>;
}

function string(value: unknown, maximum: number, label: string, required = false) {
  if (typeof value !== 'string' || value.length > maximum || value.includes('\0') || (required && !value.trim())) throw new Error(`Проверьте ${label}. Допустимая длина — до ${maximum} символов.`);
  return value;
}

function integer(value: unknown, min: number, max: number, label: string) {
  if (typeof value !== 'number' || !Number.isInteger(value) || value < min || value > max) throw new Error(`${label} должно быть целым числом от ${min} до ${max}.`);
  return value;
}

function optional<T extends string>(value: unknown, values: readonly T[], label: string) {
  if (value === undefined) return undefined;
  if (values.includes(value as T)) return value as T;
  throw new Error(`Недопустимое значение поля «${label}».`);
}

function color(value: unknown) {
  if (value === undefined) return undefined;
  if (typeof value === 'string' && /^(?:[1-6]|#[\da-f]{6})$/i.test(value)) return value;
  throw new Error('Цвет должен быть номером от 1 до 6 или значением #RRGGBB.');
}

function list(value: unknown, maximum: number, label: string) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > maximum) throw new Error(`${label} — не более ${maximum} на холст.`);
  return value;
}

export function parseDocumentCanvas(value: unknown): DocumentCanvas {
  const board = object(value, 'Холст');
  const ids = new Set<string>();
  const edges = new Set<string>();
  const findId = (value: unknown, used: Set<string>) => {
    const id = string(value, 96, 'идентификатор', true);
    if (used.has(id)) throw new Error('Холст содержит повторяющийся идентификатор.');
    used.add(id);
    return id;
  };
  const nodes = list(board.nodes, canvasLimits.nodes, 'Карточек').map((raw): CanvasNode => {
    const row = object(raw, 'Узел');
    const box = {
      id: findId(row.id, ids), x: integer(row.x, -canvasLimits.coordinate, canvasLimits.coordinate, 'X'),
      y: integer(row.y, -canvasLimits.coordinate, canvasLimits.coordinate, 'Y'),
      width: integer(row.width, 1, canvasLimits.width, 'Ширина'), height: integer(row.height, 1, canvasLimits.height, 'Высота'), color: color(row.color),
    };
    if (row.type === 'text') return { ...box, type: 'text', text: string(row.text, 20000, 'текст карточки') };
    if (row.type === 'link') {
      const url = string(row.url, 2048, 'адрес ссылки', true);
      if (!safeCanvasUrl(url)) throw new Error('Для ссылки нужен адрес HTTP или HTTPS без данных для входа.');
      return { ...box, type: 'link', url };
    }
    if (row.type === 'file') return { ...box, type: 'file', file: string(row.file, 512, 'путь к файлу', true), subpath: row.subpath === undefined ? undefined : string(row.subpath, 256, 'якорь файла') };
    if (row.type === 'group') return { ...box, type: 'group',
      label: row.label === undefined ? undefined : string(row.label, 180, 'название группы'),
      background: row.background === undefined ? undefined : string(row.background, 512, 'путь к фону'),
      backgroundStyle: optional(row.backgroundStyle, ['cover', 'ratio', 'repeat'], 'размещение фона'),
    };
    throw new Error('Карточка должна быть текстом, файлом, веб-ссылкой или группой.');
  });
  const connections = list(board.edges, canvasLimits.edges, 'Связей').map((raw): CanvasEdge => {
    const row = object(raw, 'Связь');
    const fromNode = string(row.fromNode, 96, 'начальную карточку', true);
    const toNode = string(row.toNode, 96, 'конечную карточку', true);
    if (!ids.has(fromNode) || !ids.has(toNode)) throw new Error('Каждая стрелка должна соединять карточки этого холста.');
    return { id: findId(row.id, edges), fromNode, toNode,
      label: row.label === undefined ? undefined : string(row.label, 160, 'подпись стрелки'), color: color(row.color),
      fromSide: optional(row.fromSide, canvasSides, 'сторона начала'), toSide: optional(row.toSide, canvasSides, 'сторона конца'),
      fromEnd: optional(row.fromEnd, ['none', 'arrow'], 'начало стрелки'), toEnd: optional(row.toEnd, ['none', 'arrow'], 'конец стрелки'),
    };
  });
  const result = { nodes, edges: connections };
  if (new TextEncoder().encode(JSON.stringify(result)).length > canvasLimits.bytes) throw new Error('Сократите содержимое холста до 360 КБ.');
  return result;
}

function vaultPath(doc: DocumentPath) {
  const segment = (value: string) => value.trim().replace(/[\\/:*?"<>|]/g, '_');
  return [...doc.folder.split('/').map(segment).filter(part => part && part !== '.' && part !== '..'), `${segment(doc.title)}.md`].join('/');
}

export function translateCanvasDocuments(board: DocumentCanvas, documents: DocumentPath[], format: 'site' | 'vault'): DocumentCanvas {
  const byPath = new Map<string, string | null>();
  const byId = new Map<string, string>();
  for (const doc of documents) {
    const path = vaultPath(doc);
    const key = path.normalize('NFC').toLocaleLowerCase('ru');
    byId.set(doc.id, path);
    byPath.set(key, byPath.has(key) ? null : doc.id);
  }
  const normalize = (path: string) => path.replace(/\\/g, '/').replace(/^\.\//, '').normalize('NFC').toLocaleLowerCase('ru');
  return { edges: board.edges, nodes: board.nodes.map(node => {
    if (node.type !== 'file') return node;
    if (format === 'site') {
      const id = byPath.get(normalize(node.file));
      return id ? { ...node, file: canvasDocumentFile(id) } : node;
    }
    const target = canvasFileTarget(node.file);
    const path = target && !target.key ? byId.get(target.documentId) : undefined;
    return path && byPath.get(normalize(path)) === target?.documentId ? { ...node, file: path } : node;
  }) };
}

export function canvasMoveMembers(board: DocumentCanvas, selected: CanvasNode) {
  return board.nodes.filter(node => node === selected || selected.type === 'group' &&
    node.x >= selected.x && node.y >= selected.y && node.x + node.width <= selected.x + selected.width &&
    node.y + node.height <= selected.y + selected.height &&
    (node.type !== 'group' || node.width < selected.width || node.height < selected.height));
}

export function canvasBounds({ nodes }: DocumentCanvas) {
  const left = Math.min(0, ...nodes.map(node => node.x)) - 92;
  const top = Math.min(0, ...nodes.map(node => node.y)) - 92;
  const right = Math.max(620, ...nodes.map(node => node.x + node.width)) + 92;
  const bottom = Math.max(360, ...nodes.map(node => node.y + node.height)) + 92;
  return { left, top, width: right - left, height: bottom - top };
}
