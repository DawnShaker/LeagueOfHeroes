export const napkinStatuses = {
  napkin: 'Салфетка', in_progress: 'В работе', on_site: 'На сайте', archived: 'Архив',
} as const;
export type NapkinStatus = keyof typeof napkinStatuses;
export interface NapkinPost {
  id: string; body: string; status: NapkinStatus; author_name: string;
  created_at: string; updated_at: string; revision: number; comment_count: number;
}
export interface NapkinComment {
  id: string; body: string; author_name: string; created_at: string; can_delete: boolean;
}
export interface NapkinPage<T> {
  schema: 'pudj-napkins-v1'; items: T[]; total: number; more: boolean;
  signed_in: boolean; can_manage: boolean;
}
export type NapkinAction = 'create' | 'edit' | 'status' | 'comment' | 'delete_comment';
