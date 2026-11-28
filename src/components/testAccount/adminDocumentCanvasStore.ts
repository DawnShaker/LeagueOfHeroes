import type { DocumentCanvas } from '../../utils/adminDocumentCanvas';
import { withPrivateSession } from '../../utils/privateSession';
import { testAccountSupabase as client } from '../../utils/testAccount';

export interface CanvasSummary { id: string; workspace_id: string; title: string; revision: number; updated_at: string }
export interface SavedCanvas extends CanvasSummary { data: DocumentCanvas }
export interface CanvasVersion { revision: number; author_name: string; created_at: string; restored_from: number | null }
interface CanvasVersionData extends CanvasVersion { title: string; data: DocumentCanvas }
interface SaveCanvas extends Pick<SavedCanvas, 'id' | 'workspace_id' | 'title' | 'data' | 'revision'> {
  change: string;
  restored: number | null;
}
type LocalCanvasVersion = CanvasVersionData & { canvas_id: string; change_id: string };
type LocalCanvases = { canvases: SavedCanvas[]; versions: LocalCanvasVersion[] };
const columns = 'id,workspace_id,title,revision,updated_at';
const versionColumns = 'revision,author_name,created_at,restored_from';
export const canvasVersionPage = 20;

export function createCanvasStore(userId: string, local: boolean) {
  const key = `loh-admin-document-canvases-preview:${userId}`;
  const preview = (): LocalCanvases => JSON.parse(localStorage.getItem(key) ?? '{"canvases":[],"versions":[]}');
  async function read<T>(request: () => PromiseLike<{ data: unknown; error: { message: string; code?: string } | null }>) {
    return withPrivateSession(async () => {
      const { data, error } = await request();
      if (error) throw Object.assign(new Error(error.message), { code: error.code });
      return data as T;
    });
  }

  function saveLocal({ id, workspace_id, title, data, revision, change, restored }: SaveCanvas) {
    const state = preview();
    const current = state.canvases.find(canvas => canvas.id === id);
    if (current && current.workspace_id !== workspace_id) throw new Error('admin_canvas_workspace');
    const prior = state.versions.find(version => version.canvas_id === id && version.change_id === change);
    if (prior) return prior.revision;
    if ((current?.revision ?? 0) !== revision) throw new Error('admin_canvas_conflict');
    const created_at = new Date().toISOString();
    const next = revision + 1;
    state.canvases = state.canvases.filter(canvas => canvas.id !== id).concat({ id, workspace_id, title, data, revision: next, updated_at: created_at });
    state.versions.push({ canvas_id: id, change_id: change, title, data, revision: next, author_name: 'Локальный администратор', created_at, restored_from: restored });
    localStorage.setItem(key, JSON.stringify(state));
    return next;
  }

  return {
    async list(workspace: string) {
      if (local) return preview().canvases.filter(canvas => canvas.workspace_id === workspace).map(({ data: _data, ...summary }) => summary);
      const result: CanvasSummary[] = [];
      const limit = 150;
      for (let offset = 0; ; offset += limit) {
        const page = await read<CanvasSummary[]>(() => client!.from('admin_document_canvases').select(columns).eq('workspace_id', workspace).order('id').range(offset, offset + limit - 1));
        result.push(...page);
        if (page.length < limit) return result;
      }
    },
    async get(workspace: string, id: string) {
      if (local) return preview().canvases.find(canvas => canvas.workspace_id === workspace && canvas.id === id) ?? null;
      return read<SavedCanvas | null>(() => client!.from('admin_document_canvases').select(`${columns},data`).eq('workspace_id', workspace).eq('id', id).maybeSingle());
    },
    async versions(id: string, offset: number) {
      if (local) return preview().versions.filter(version => version.canvas_id === id).reverse().slice(offset, offset + canvasVersionPage);
      return read<CanvasVersion[]>(() => client!.from('admin_document_canvas_versions').select(versionColumns).eq('canvas_id', id)
        .order('revision', { ascending: false }).range(offset, offset + canvasVersionPage - 1));
    },
    async version(id: string, revision: number) {
      if (local) return preview().versions.find(version => version.canvas_id === id && version.revision === revision) ?? null;
      return read<CanvasVersionData | null>(() => client!.from('admin_document_canvas_versions').select(`${versionColumns},title,data`)
        .eq('canvas_id', id).eq('revision', revision).maybeSingle());
    },
    async save(canvas: SaveCanvas) {
      if (local) return navigator.locks ? navigator.locks.request(key, () => saveLocal(canvas)) : saveLocal(canvas);
      return read<number>(() => client!.rpc('admin_document_canvas_save', {
        p_id: canvas.id, p_workspace: canvas.workspace_id, p_expected: canvas.revision, p_change: canvas.change,
        p_title: canvas.title, p_data: canvas.data, p_restored_from: canvas.restored,
      }));
    },
  };
}
