import type { Card, Q } from './cards';
import type { PracticeCheck } from './practice-depth';

export type DecisionKind = 'tap' | 'sc' | 'x';
export type Decision = { kind: DecisionKind; card: Card; followup?: boolean; practice?: PracticeCheck };
export type SessionItem = Decision | { kind: 'step'; card: Card; i: number };

const PILOT = new Set(['cpr-adult', 'choking', 'bleeding']);
export const scenarioPilot = (id: string, _country: string) => PILOT.has(id);

export function cardDecisions(card: Card): Decision[] {
  return [{ kind: 'tap', card }, { kind: 'sc', card }, ...(card.x ? [{ kind: 'x' as const, card }] : [])];
}

export const questionFor = (d: Decision): Q => d.practice?.prompt ?? (d.kind === 'tap' ? d.card.tap : d.kind === 'sc' ? d.card.sc : d.card.x!);

export function rotateQuestion(q: Q, offset: number): Q {
  const n = q.o.length;
  const t = ((offset % n) + n) % n;
  return t ? { ...q, o: [...q.o.slice(t), ...q.o.slice(0, t)], a: (q.a - t + n) % n } : q;
}

export function sessionPlan(cards: Card[], run?: number, practice?: PracticeCheck): SessionItem[] {
  const extra: Decision[] = practice && cards.length ? [{ kind: 'sc', card: cards[cards.length - 1]!, practice }] : [];
  if (run === undefined) return [...cards.flatMap((card) => {
    const steps: SessionItem[] = card.steps.map((_, i) => ({ kind: 'step', card, i }));
    return [...steps, ...cardDecisions(card)];
  }), ...extra];
  // Rotate complete, standalone prompts; choking's single card has two such scenarios.
  const openers: Decision[] = cards.map(card => ({ kind: 'sc', card }));
  if (cards.length === 1 && cards[0]?.n === 6 && cards[0].x) openers.push({ kind: 'x', card: cards[0] });
  const opener = openers[run % openers.length]!;
  const items: SessionItem[] = [opener];
  cards.forEach(card => {
    const steps: SessionItem[] = card.steps.map((_, i) => ({ kind: 'step', card, i }));
    const decisions = cardDecisions(card).filter(d => d.card !== opener.card || d.kind !== opener.kind);
    items.push(...steps, ...decisions);
  });
  return [...items,...extra];
}

export function shuffled<T>(items: readonly T[], random = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

export function orderReviewCards(cards: readonly Card[], missed: readonly number[]): Card[] {
  const misses = new Set(missed);
  return [...cards.filter(card=>misses.has(card.n)),...cards.filter(card=>!misses.has(card.n))];
}

// Regular native training keeps the authored card order. Added retries aren't in this plan.
export function nextTrainingPartIndex(cards: readonly Card[], queue: readonly SessionItem[], pos: number, originalLength = queue.length): number | undefined {
 if(pos<0 || pos+1>=originalLength)return;
 const current=queue[pos], upcoming=queue[pos+1];
 if(!current || upcoming?.kind!=='step' || upcoming.i!==0)return;
 const index=cards.indexOf(upcoming.card);
 // A rotating scenario opener can belong to a later card. Its return to the first
 // authored card is not a forward boundary. Reordered decisions are not starts.
 if(index>0 && index>cards.indexOf(current.card))return index;
}
