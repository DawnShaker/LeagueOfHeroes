export const dossierFields = ['introduction', 'history', 'personality', 'ideals', 'bonds', 'flaws'] as const;
export type Dossier = Record<typeof dossierFields[number], string>;
export const characterGenderLabels = { male: 'Мужской', female: 'Женский' } as const;
export type CharacterGender = keyof typeof characterGenderLabels;
export type ReviewStatus = 'pending' | 'approved' | 'changes_requested' | 'withdrawn';
export type ReviewAction = 'list' | 'detail' | 'submit' | 'withdraw' | 'decide' | 'assign_reviewer';
export interface ReviewCommand { action: ReviewAction; payload: Record<string, unknown> }
export class ReviewError extends Error {
  status: number;
  constructor(message: string, status = 400) { super(message); this.status = status; }
}
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new ReviewError('Проверьте данные заявки.');
  return value as Record<string, unknown>;
}
function id(value: unknown): string {
  if (typeof value !== 'string' || !uuid.test(value)) throw new ReviewError('Выберите персонажа или заявку.');
  return value;
}
function text(value: unknown, limit: number): string {
  if (typeof value !== 'string' || value.length > limit) throw new ReviewError(`Текст должен содержать не больше ${limit} символов.`);
  return value.trim();
}
export function normalizeDossier(value: unknown): Dossier {
  const source = record(value);
  if (Object.keys(source).some(key => !(dossierFields as readonly string[]).includes(key))) throw new ReviewError('В анкете есть неизвестные поля.');
  const result = Object.fromEntries(dossierFields.map(key => [key, text(source[key] ?? '', 10000)])) as Dossier;
  if (!result.introduction || !result.history) throw new ReviewError('Заполните представление героя и его историю.');
  return result;
}
export function parseReviewCommand(value: unknown): ReviewCommand {
  const command = record(value);
  const p = record(command.payload ?? {});
  switch (command.action) {
    case 'list': return { action: 'list', payload: {} };
    case 'detail': return { action: 'detail', payload: { review_id: id(p.review_id) } };
    case 'submit': {
      if (!Number.isSafeInteger(p.revision) || Number(p.revision) < 1) throw new ReviewError('Обновите список персонажей перед отправкой.');
      if (p.gender !== undefined && (typeof p.gender !== 'string' || !Object.hasOwn(characterGenderLabels,p.gender))) {
        throw new ReviewError('Выберите пол персонажа.');
      }
      if (p.use_crosspol !== undefined && (typeof p.use_crosspol !== 'boolean' || (p.use_crosspol && p.gender === undefined))) {
        throw new ReviewError('Проверьте подтверждение использования билета.');
      }
      return { action: 'submit', payload: { character_id: id(p.character_id), revision: p.revision, dossier: normalizeDossier(p.dossier),
        ...(p.gender !== undefined ? { gender:p.gender } : {}), ...(p.use_crosspol !== undefined ? { use_crosspol:p.use_crosspol } : {}) } };
    }
    case 'withdraw': return { action: 'withdraw', payload: { review_id: id(p.review_id) } };
    case 'decide': {
      if (!['approved', 'changes_requested'].includes(String(p.decision))) throw new ReviewError('Выберите решение по заявке.');
      const comment = text(p.comment ?? '', 10000);
      if (p.decision === 'changes_requested' && !comment) throw new ReviewError('Укажите, что игроку нужно исправить.');
      return { action: 'decide', payload: { review_id: id(p.review_id), decision: p.decision, comment } };
    }
    case 'assign_reviewer': {
      if (typeof p.discord_id !== 'string' || !/^\d{5,25}$/.test(p.discord_id) || typeof p.enabled !== 'boolean') throw new ReviewError('Укажите Discord ID зарегистрированного пользователя.');
      return { action: 'assign_reviewer', payload: { discord_id: p.discord_id, enabled: p.enabled } };
    }
    default: throw new ReviewError('Неизвестное действие.');
  }
}
