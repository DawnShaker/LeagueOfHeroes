export const attachmentBucket = 'admin-document-attachments';
export const attachmentLimit = 6 * 1024 * 1024;
export const attachmentPrefix = 'attachments/';
const types = { png: 'image/png', jpg: 'image/jpeg', webp: 'image/webp', pdf: 'application/pdf' } as const;
type AttachmentExtension = keyof typeof types;
const keyPattern = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}_([A-Za-z0-9_-]{1,192})\.(png|jpg|webp|pdf)$/;

export interface DocumentAttachment {
  key: string;
  name: string;
  extension: AttachmentExtension;
  mime: (typeof types)[AttachmentExtension];
}

function safeName(name: string) {
  return name.normalize('NFC').replace(/[<>:"/\\|?*\p{Cc}\p{Cf}]/gu, '_').trim();
}

export function attachmentFromKey(key: string): DocumentAttachment | null {
  const match = keyPattern.exec(key);
  if (!match) return null;
  try {
    const extension = match[2] as AttachmentExtension;
    const encoded = atob(match[1].replace(/-/g, '+').replace(/_/g, '/'));
    const name = safeName(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(encoded, char => char.charCodeAt(0))));
    if (!name || !name.toLowerCase().match(new RegExp(extension === 'jpg' ? '\\.jpe?g$' : `\\.${extension}$`))) return null;
    return { key, name, extension, mime: types[extension] };
  } catch { return null; }
}

export async function verifyAttachment(blob: Blob, attachment: DocumentAttachment) {
  if (!blob.size || blob.size > attachmentLimit) throw new Error('Размер файла должен быть от 1 байта до 6 МБ.');
  const bytes = new Uint8Array(await blob.slice(0, 12).arrayBuffer());
  const hasBytes = (signature: number[], offset = 0) => signature.every((byte, index) => bytes[offset + index] === byte);
  const signatures = {
    png: () => hasBytes([137, 80, 78, 71, 13, 10, 26, 10]),
    jpg: () => hasBytes([255, 216, 255]),
    webp: () => hasBytes([82, 73, 70, 70]) && hasBytes([87, 69, 66, 80], 8),
    pdf: () => hasBytes([37, 80, 68, 70, 45]),
  };
  if (!signatures[attachment.extension]()) throw new Error('Содержимое файла не соответствует его формату.');
}

export async function prepareAttachment(file: File): Promise<DocumentAttachment> {
  const name = safeName(file.name);
  const filenameExtension = /\.(png|jpe?g|webp|pdf)$/i.exec(name)?.[1].toLowerCase();
  if (!filenameExtension) throw new Error('Выберите файл PNG, JPEG, WebP или PDF.');
  const bytes = new TextEncoder().encode(name);
  if (bytes.length > 144) throw new Error('Название файла слишком длинное. Сократите его и попробуйте ещё раз.');
  const suffix = filenameExtension === 'jpeg' ? 'jpg' : filenameExtension;
  const encoded = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const attachment = attachmentFromKey(`${crypto.randomUUID()}_${encoded}.${suffix}`);
  if (!attachment) throw new Error('Не удалось прочитать название файла.');
  await verifyAttachment(file, attachment);
  return attachment;
}
