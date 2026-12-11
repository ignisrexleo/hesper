import type { Q } from './cards';

export type PracticeCheck = Readonly<{ id: string; setting: string; prompt: Q }>;

// Adds an application check after the scored questions, without adding a completion key.
const lowGlucose: PracticeCheck = {
 id: 'hypo-repeat-check-v1',
 setting: 'At home on land, with the person’s own treatment plan and glucose meter',
 prompt: {
  q: 'At home, a friend with low blood sugar took fast-acting sugar. Fifteen minutes later their meter still shows a low reading. They are fully awake and can swallow safely. Their plan says to repeat the fast-acting sugar if the reading stays low. What next?',
  o: ['Follow their plan to repeat the fast-acting sugar and recheck', 'Skip the recheck because they already had fast-acting sugar', 'Give extra insulin because the first treatment did not work'],
  a: 0,
  why: 'When their blood sugar is still low and they can swallow safely, follow their treatment plan to repeat fast-acting sugar and recheck.',
 },
};
export const practiceCheckFor = (moduleId: string): PracticeCheck | undefined => moduleId === 'diabetic' ? lowGlucose : undefined;
