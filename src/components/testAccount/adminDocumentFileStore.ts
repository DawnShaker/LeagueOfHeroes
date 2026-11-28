import { attachmentBucket, attachmentFromKey, verifyAttachment, type DocumentAttachment } from '../../utils/adminDocumentFiles';
import { withPrivateSession } from '../../utils/privateSession';
import { testAccountSupabase } from '../../utils/testAccount';

interface LocalAttachment { documentId: string; key: string; content: Blob }

function previewStorage(userId: string) {
  let connection: Promise<IDBDatabase> | undefined;

  function open() {
    if (!connection) {
      connection = new Promise<IDBDatabase>((resolve, reject) => {
        const request = indexedDB.open(`loh-documents-attachments-preview:${userId}`, 1);
        request.onupgradeneeded = () => request.result.createObjectStore('files', { keyPath: ['documentId', 'key'] }).createIndex('byDocument', 'documentId');
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      }).catch(error => { connection = undefined; throw error; });
    }
    return connection;
  }

  async function run<T>(mode: IDBTransactionMode, makeRequest: (store: IDBObjectStore) => IDBRequest<T>) {
    const database = await open();
    return new Promise<T>((resolve, reject) => {
      const transaction = database.transaction('files', mode);
      const request = makeRequest(transaction.objectStore('files'));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error ?? request.error);
    });
  }

  return {
    keys(documentId: string) {
      return run('readonly', store => store.index('byDocument').getAllKeys(documentId)).then(keys => (keys as [string, string][]).map(([, key]) => key));
    },
    get(documentId: string, key: string) {
      return run<LocalAttachment | undefined>('readonly', store => store.get([documentId, key])).then(file => file?.content ?? null);
    },
    put(file: LocalAttachment) { return run('readwrite', store => store.put(file)); },
  };
}

export function createDocumentFileStore(userId: string, local: boolean) {
  const preview = local ? previewStorage(userId) : null;
  const bucket = testAccountSupabase?.storage.from(attachmentBucket);
  const path = (docId: string, attachment: DocumentAttachment) => `${docId}/${attachment.key}`;

  return {
    async list(docId: string) {
      const keys = preview ? await preview.keys(docId) : await withPrivateSession(async () => {
        const names: string[] = [];
        const limit = 100;
        for (let offset = 0; ; offset += limit) {
          const { data, error } = await bucket!.list(docId, { limit, offset, sortBy: { column: 'name', order: 'asc' } });
          if (error) throw error;
          names.push(...data.filter(file => file.id).map(file => file.name));
          if (data.length < limit) return names;
        }
      });
      return keys.flatMap(key => {
        const attachment = attachmentFromKey(key);
        return attachment ? [attachment] : [];
      }).sort((first, second) => first.name.localeCompare(second.name, 'ru'));
    },
    async upload(docId: string, attachment: DocumentAttachment, file: File) {
      const content = file.slice(0, file.size, attachment.mime);
      if (preview) { await preview.put({ documentId: docId, key: attachment.key, content }); return; }
      await withPrivateSession(async () => {
        const objectPath = path(docId, attachment);
        const { error } = await bucket!.upload(objectPath, content, { contentType: attachment.mime, upsert: false, cacheControl: '0' });
        if (!error) return;
        // A lost success response can leave the same immutable key already uploaded.
        if ((error.status === 409 || error.statusCode === '409') && (await bucket!.exists(objectPath)).data) return;
        throw error;
      });
    },
    async get(docId: string, attachment: DocumentAttachment, signal?: AbortSignal) {
      const content = preview ? await preview.get(docId, attachment.key) : await withPrivateSession(async () => {
        const { data, error } = await bucket!.download(path(docId, attachment), {}, { cache: 'no-store', signal });
        if (error) throw error;
        return data;
      });
      if (!content) throw new Error('Файл недоступен.');
      await verifyAttachment(content, attachment);
      return content.slice(0, content.size, attachment.mime);
    },
  };
}
