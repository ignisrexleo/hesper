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
const check = (id:string, setting:string, q:string, right:string, wrong1:string, wrong2:string, why:string): PracticeCheck => ({id,setting,prompt:{q,o:[right,wrong1,wrong2],a:0,why}});
const checks: Readonly<Partial<Record<string,PracticeCheck>>> = {
 diabetic: lowGlucose,
 'cpr-child': check('child-cpr-aed-mode-v1','In a school hall on land, with help already called',
  'In a school hall, CPR is underway for a child who weighs 20 kg. Help is on its way. A helper brings an AED with a child mode. Which mode should they use?',
  'Turn on child mode and follow the AED prompts','Use adult mode even though child mode is available','Wait for the ambulance rather than use the AED',
  'For a child under 25 kg, use child mode if available. If the AED has no child mode or pads, use standard mode and follow its prompts.'),
 asthma: check('asthma-personal-plan-v1','At a friend’s home on land, with their own reliever and action plan',
  'At home, a friend with asthma can still speak. Their breathing is harder than usual but is not getting worse. They have their own reliever and an asthma action plan that gives a different maximum from the general advice. What should guide you?',
  'Help them sit upright and use their own reliever as their personal plan directs','Use someone else’s inhaler instead','Ignore the plan and follow the general maximum for every inhaler',
  'Help them sit upright and follow their own asthma action plan. Get emergency help if they get worse or do not improve after the maximum dose.'),
 allergy: check('anaphylaxis-second-dose-v1','At a café on land, with help called and a second injector available',
  'At a café, a person with suspected anaphylaxis used their first adrenaline auto-injector five minutes ago. Help is on its way. Their symptoms have not improved, and they have a second injector. What now?',
  'Use the second auto-injector and follow the emergency call handler','Wait until the ambulance arrives before using the second injector','Ask them to stand and walk to the door',
  'If symptoms have not improved after five minutes, use the second auto-injector if available. Keep following the call handler.'),
 drowning: check('drowning-safe-shore-v1','On shore, with help alerted and a flotation aid within reach',
  'You are on shore and an alert has already been raised. A swimmer in trouble can hear you. You have no water-rescue training. You can throw a flotation aid from a safe place. What should you do?',
  'Stay on shore, encourage them to float, and throw the flotation aid if safe','Wade in and bring the aid to them','Swim out to them without the aid',
  'Help from a safe place and offer flotation. If you are not trained in water rescue, do not enter the water.'),
};
export const practiceCheckFor = (moduleId: string): PracticeCheck | undefined => checks[moduleId];
