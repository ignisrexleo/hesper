export const RETENTION_KEY = 'hs.delayed-review.v1';
export const REVIEW_DAY = 86_400_000;
const GAPS = [1, 3, 7, 14, 30] as const;
export type ReviewRecord = { seen: number; due: number; level: number; attempts: number; correct: number };
export type Exposure = (moduleId:string,card:number,kind:string,caseId:string) => void;
export type ReviewHistory = Record<string, ReviewRecord>;
export type ReviewChoice = { key: string; moduleId: string; priority: boolean };
export const retentionKey = (version: string, locale: string, moduleId: string, card: number, kind: string, variant = 'core') => [version, locale || 'default', moduleId, card, kind, variant].join(':');
export function recordExposure(history: ReviewHistory, key: string, now: number): ReviewHistory {
  const prev = history[key];
  if (prev && now < prev.seen) return history;
  const entry = prev ? { ...prev, seen: now, due: Math.max(prev.due, now + REVIEW_DAY) } : { seen: now, due: now + REVIEW_DAY, level: 0, attempts: 0, correct: 0 };
  return { ...history, [key]: entry };
}
export function recordDelayedAnswer(history: ReviewHistory, key: string, correct: boolean, now: number): ReviewHistory {
  const prev = history[key];
  if (!prev || prev.due > now || now - prev.seen < REVIEW_DAY) return history;
  const level = correct ? Math.min(prev.level + 1, GAPS.length - 1) : 0;
  return { ...history, [key]: { seen: now, due: now + GAPS[level]! * REVIEW_DAY, level, attempts: prev.attempts + 1, correct: prev.correct + Number(correct) } };
}
export function reviewDue<T extends ReviewChoice>(choices: readonly T[], history: ReviewHistory, now: number, limit = 5): T[] {
  const ranked = choices.filter(c => history[c.key]?.due <= now && now - history[c.key].seen >= REVIEW_DAY).sort((a,b) => Number(b.priority)-Number(a.priority) || history[a.key]!.due-history[b.key]!.due || a.key.localeCompare(b.key));
  const seen = new Set<string>();
  const first = ranked.filter(c => { if (seen.has(c.moduleId)) return false; seen.add(c.moduleId); return true; });
  return [...first, ...ranked.filter(c => !first.includes(c))].slice(0, limit);
}
export function delayedTotals(choices: readonly ReviewChoice[], history: ReviewHistory) {
  return [...new Set(choices.map(c => c.key))].reduce((acc,key) => ({ attempts: acc.attempts + (history[key]?.attempts ?? 0), correct: acc.correct + (history[key]?.correct ?? 0) }), { attempts: 0, correct: 0 });
}
export function validReviewHistory(value: unknown): value is ReviewHistory {
  if (typeof value !== 'object' || value === null || Array.isArray(value) || Object.keys(value).length > 6000) return false;
  return Object.entries(value).every(([key, row]) => {
    if (!/^[\w: .-]{8,180}$/.test(key) || !row || typeof row !== 'object' || Array.isArray(row) || Object.keys(row).sort().join(',') !== 'attempts,correct,due,level,seen') return false;
    const { seen, due, level, attempts, correct } = row;
    return [seen, due, level, attempts, correct].every(n => Number.isSafeInteger(n) && n >= 0) && due >= seen + REVIEW_DAY && level < GAPS.length && correct <= attempts;
  });
}

/** The old course keyed reviews to Safety, not clinical guidance. Other locales cannot be imported into either edition. */
export function archivedLocaleReviews(history:ReviewHistory,legacyVersion:string) {
 const prefix=`${legacyVersion}:`;
 const excluded={questions:0,attempts:0,correct:0};
 for(const [key,row] of Object.entries(history)){
  if(!key.startsWith(prefix))continue;
  const parts=key.split(':');
  if(parts.length!==6 || (parts[1]!=='default' && !/^[A-Z]{2}$/.test(parts[1]??''))) continue;
  excluded.questions++;
  excluded.attempts+=row.attempts;
  excluded.correct+=row.correct;
 }
 return excluded;
}

/** Inactive authored editions remain available when the learner deliberately returns to that edition. */
export function otherEditionReviews(history:ReviewHistory,activeVersion:string,versions:readonly string[]) {
 const results={questions:0,attempts:0,correct:0};
 for(const [key,row] of Object.entries(history)){
  const [version,locale]=key.split(':');
  if(version===activeVersion||!versions.includes(version)||!['US','United Kingdom','Common'].includes(locale))continue;
  results.questions++;results.attempts+=row.attempts;results.correct+=row.correct;
 }
 return results;
}
