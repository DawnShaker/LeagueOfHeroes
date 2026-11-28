import { ReviewError } from './characterReviews.ts';

export const REFERRAL_ACTIONS = ['referral_home', 'referral_preview', 'referral_accept'] as const;
export type ReferralAction = typeof REFERRAL_ACTIONS[number];

export interface ReferralProgress {
  name: string;
  chat: boolean;
  game: boolean;
  rewarded: boolean;
}

export interface ReferralHome {
  code: string;
  incoming: ReferralProgress | null;
  outgoing: ReferralProgress[];
  next: string | null;
}

export interface ReferralInvitation {
  name: string;
  accepted: boolean;
}

export function isReferralAction(action: unknown): action is ReferralAction {
  return REFERRAL_ACTIONS.some(value => value === action);
}

export function isReferralId(value: unknown): value is string {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}

export function parseReferralCommand(action: ReferralAction, payload: Record<string, unknown>) {
  if (action === 'referral_home') {
    if (Object.keys(payload).some(key => key !== 'after') || (payload.after != null && !isReferralId(payload.after))) {
      throw new ReviewError('Обновите список приглашений.');
    }
    return { name: 'account_referral_home', args: { p_after: payload.after ?? null } };
  }
  if (Object.keys(payload).some(key => key !== 'code') || !isReferralId(payload.code)) {
    throw new ReviewError('Проверьте ссылку приглашения.');
  }
  return { name: 'account_' + action, args: { p_code: payload.code } };
}
