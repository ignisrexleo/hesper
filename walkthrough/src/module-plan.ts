import type { Card } from './cards';
import { CORE_CASE, practiceCases, type PracticeCase } from './context-catalog.ts';
import { cardDecisions, sessionPlan, type SessionItem, type DecisionKind } from './session-plan.ts';
import type { TrainingContexts } from './training-context.ts';
import type { PracticeCheck } from './practice-depth.ts';

// Every entry in Parts is played in this order by Start training.
export function moduleParts(cards: Card[], moduleId: string, country: string, contexts: TrainingContexts, tags: readonly string[]): PracticeCase[] {
  const parts = cards.flatMap(card => practiceCases(card, moduleId, country, contexts, undefined, tags));
  return [...parts.filter(part => part.id === CORE_CASE), ...parts.filter(part => part.id !== CORE_CASE)];
}
export type ModuleItem = SessionItem & { part: PracticeCase };
export function moduleItems(parts: PracticeCase[], check?: PracticeCheck): ModuleItem[] {
  const lastCore = parts.findLastIndex(part => part.id === CORE_CASE);
  return parts.flatMap((part, i) => sessionPlan([part.card], undefined, i === lastCore ? check : undefined).map(item => ({...item, part})));
}
export const partKey = (part: PracticeCase) => `${part.card.n}:${part.id}`;
export function answerKey(edition: string, part: PracticeCase, kind: DecisionKind): string {
  const coreKey = `${edition}:${part.card.n}-${kind}`;
  return part.id === CORE_CASE ? coreKey : `${coreKey}:${part.id}`;
}
export const moduleAnswerKeys = (edition: string, parts: readonly PracticeCase[]) => parts.flatMap(part => cardDecisions(part.card).map(({kind}) => answerKey(edition, part, kind)));

// Compare only original plan entries. Any appended review attempts are outside the plan.
export function nextPartIndex(parts:readonly PracticeCase[], initial:readonly ModuleItem[], pos:number):number|undefined {
 const current=initial[pos], upcoming=initial[pos+1];
 if(!current || !upcoming || partKey(current.part)===partKey(upcoming.part))return;
 const index=parts.findIndex(part=>partKey(part)===partKey(upcoming.part));
 if(index>=0)return index;
}
