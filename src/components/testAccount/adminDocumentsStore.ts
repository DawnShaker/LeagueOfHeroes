import { withPrivateSession } from '../../utils/privateSession';
import { normalizeAccountRole, testAccountSupabase as client } from '../../utils/testAccount';
import { hasTeamWorkspaceAccess } from '../../utils/teamWorkspace';

export interface DocumentFields {
  title: string;
  folder: string;
  tags: string[];
  body: string;
  archived: boolean;
  card_id: string | null;
  linked_ids: string[];
}
export interface DocumentSummary extends Omit<DocumentFields, 'body'> {
  id: string;
  workspace_id: string;
  revision: number;
  updated_at: string;
}
export interface AdminDocument extends DocumentSummary { body: string }
export interface DocumentVersion {
  revision: number;
  author_name: string;
  created_at: string;
  restored_from: number | null;
  snapshot: DocumentFields;
}
interface SaveDocument {
  id: string;
  workspace: string;
  revision: number;
  change: string;
  fields: DocumentFields | null;
  restore?: number;
}
type VersionSummary = Omit<DocumentVersion, 'snapshot'>;
type NamedItem = { id: string; title: string };
type LocalTeamCard = NamedItem & { workspace_id: string; archived: boolean };
type LocalVersion = DocumentVersion & { document_id: string; change_id: string };
type PreviewData = { documents: AdminDocument[]; versions: LocalVersion[] };
const summaryColumns = 'id,workspace_id,card_id,title,folder,tags,linked_ids,archived,revision,updated_at';
const versionColumns = 'revision,author_name,created_at,restored_from';
export const documentVersionPage = 20;

export function createDocumentStore(userId: string, local: boolean) {
  const previewKey = `loh-admin-documents-preview:${userId}`;
  const readLocal = (): PreviewData => JSON.parse(localStorage.getItem(previewKey) ?? '{"documents":[],"versions":[]}');
  const readTeam = (): { workspaces?: NamedItem[]; cards?: LocalTeamCard[] } =>
    JSON.parse(localStorage.getItem(`loh-team-preview:${userId}`) ?? '{}');

  async function read<T>(request: () => PromiseLike<{ data: unknown; error: { message: string; code?: string } | null }>) {
    return withPrivateSession(async () => {
      const { data, error } = await request();
      if (error) throw Object.assign(new Error(error.message), { code: error.code });
      return data as T;
    });
  }

  async function pages<T>(request: (start: number, end: number) => Promise<T[]>) {
    const result: T[] = [];
    const size = 250;
    for (let start = 0; ; start += size) {
      const page = await request(start, start + size - 1);
      result.push(...page);
      if (page.length < size) return result;
    }
  }

  function saveLocal(args: SaveDocument) {
    const data = readLocal();
    const previous = data.versions.find(version => version.document_id === args.id && version.change_id === args.change);
    if (previous) return previous.revision;
    const current = data.documents.find(doc => doc.id === args.id);
    if ((current?.revision ?? 0) !== args.revision) throw new Error('admin_document_conflict');
    const fields = args.restore == null ? args.fields :
      data.versions.find(version => version.document_id === args.id && version.revision === args.restore)?.snapshot;
    if (!fields) throw new Error('admin_document_invalid');
    const updated_at = new Date().toISOString();
    const revision = args.revision + 1;
    const updated = { ...fields, id: args.id, workspace_id: args.workspace, revision, updated_at };
    data.documents = data.documents.filter(doc => doc.id !== args.id).concat(updated);
    data.versions.push({
      document_id: args.id, change_id: args.change, author_name: 'Локальный администратор',
      created_at: updated_at, revision, restored_from: args.restore ?? null, snapshot: fields,
    });
    localStorage.setItem(previewKey, JSON.stringify(data));
    return revision;
  }

  return {
    async checkAccess() {
      if (local) return;
      const profile = await read<{ role: string } | null>(() => client!.from('user_profiles').select('role').eq('id', userId).maybeSingle());
      const role = normalizeAccountRole(profile?.role);
      if (!await withPrivateSession(() => hasTeamWorkspaceAccess(client!, role))) {
        throw new Error('admin_document_forbidden');
      }
    },
    async workspaces() {
      if (local) return readTeam().workspaces ?? [];
      return pages<NamedItem>((start, end) => read(() => client!.from('team_workspaces').select('id,title').order('id').range(start, end)));
    },
    async canWrite(workspace: string) {
      if (local) return true;
      return await read<boolean>(() => client!.rpc('team_access', { p_workspace: workspace, p_level: 'write' })) === true;
    },
    async cards(workspace: string) {
      if (local) return (readTeam().cards ?? []).filter(card => card.workspace_id === workspace);
      return pages<LocalTeamCard>((start, end) => read(() => client!.from('team_cards').select('id,title,workspace_id,archived').eq('workspace_id', workspace).order('id').range(start, end)));
    },
    async summaries(workspace: string) {
      if (local) return readLocal().documents.filter(doc => doc.workspace_id === workspace).map(({ body: _body, ...summary }) => summary);
      return pages<DocumentSummary>((start, end) => read(() => client!.from('admin_documents').select(summaryColumns).eq('workspace_id', workspace).order('id').range(start, end)));
    },
    async search(workspace: string, query: string) {
      if (local) return readLocal().documents.filter(doc => doc.workspace_id === workspace &&
        [doc.title, doc.folder, ...doc.tags, doc.body].join(' ').toLowerCase().includes(query.toLowerCase())).map(doc => doc.id);
      return (await pages<{ document_id: string }>((start, end) => read(() => client!.rpc('admin_document_search', { p_workspace: workspace, p_query: query }).order('document_id').range(start, end))))
        .map(row => row.document_id);
    },
    async document(id: string) {
      if (local) return readLocal().documents.find(doc => doc.id === id) ?? null;
      return read<AdminDocument | null>(() => client!.from('admin_documents').select(`${summaryColumns},body`).eq('id', id).maybeSingle());
    },
    async versions(id: string, offset: number) {
      if (local) return readLocal().versions.filter(version => version.document_id === id).reverse().slice(offset, offset + documentVersionPage);
      return read<VersionSummary[]>(() => client!.from('admin_document_versions').select(versionColumns)
        .eq('document_id', id).order('revision', { ascending: false }).range(offset, offset + documentVersionPage - 1));
    },
    async version(id: string, revision: number) {
      if (local) return readLocal().versions.find(version => version.document_id === id && version.revision === revision) ?? null;
      return read<DocumentVersion | null>(() => client!.from('admin_document_versions').select(`${versionColumns},snapshot`).eq('document_id', id).eq('revision', revision).maybeSingle());
    },
    async save(args: SaveDocument) {
      if (local) {
        if (navigator.locks) return navigator.locks.request(previewKey, () => saveLocal(args));
        return saveLocal(args);
      }
      return read<number>(() => client!.rpc('admin_document_save', {
        p_id: args.id, p_workspace: args.workspace, p_expected: args.revision, p_change: args.change,
        p_fields: args.fields, p_restore: args.restore ?? null,
      }));
    },
  };
}
