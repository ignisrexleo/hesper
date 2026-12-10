import { REVIEW_DAY } from './retention.ts';

export const REVIEW_INVITE_KEY = 'hs.review-invite.v1';
export type ReviewInviteState = { checkedAt: number; shownAt: number };
export const EMPTY_INVITE: ReviewInviteState = { checkedAt: 0, shownAt: 0 };
export function validReviewInvite(value: unknown): value is ReviewInviteState {
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).sort().join(',') !== 'checkedAt,shownAt') return false;
  const { checkedAt, shownAt } = value as ReviewInviteState;
  return Number.isSafeInteger(checkedAt) && Number.isSafeInteger(shownAt) && shownAt >= 0 && checkedAt >= shownAt;
}

export function considerReviewInvite(completed: readonly string[], hasDue: boolean, state: ReviewInviteState, now: number, random = Math.random) {
  if (new Set(completed).size < 3 || hasDue || (state.checkedAt > 0 && now - state.checkedAt < REVIEW_DAY) || (state.shownAt > 0 && now - state.shownAt < 3 * REVIEW_DAY)) {
    return { state, show: false };
  }
  const show = random() < 1 / 3;
  return { state: { checkedAt: now, shownAt: show ? now : state.shownAt }, show };
}
