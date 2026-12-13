import type {Card,Q} from './cards.ts';
import {CLINICAL_DRAFT as original} from './clinical.ts';

export const COMMON='Common';
export const COMMON_VERSION='shared-basics-v1';
const q=(q:string,yes:string,no1:string,no2:string,why:string):Q=>({q,o:[yes,no1,no2],a:0,why});
const lesson=(id:string,i:number,title:string,steps:string[],tap:Q,sc:Q,x?:Q):Card=>({...original[id]![i]!,title,who:'Adult',steps,tap,sc,x});
// Only the source-checked overlap, not an edition with the phone number swapped.
const adult=original['cpr-adult']!;
const recovery=original.recovery![0]!;
const aed = lesson('cpr-adult',2,adult[2]!.title,adult[2]!.steps,adult[2]!.tap,adult[2]!.sc);
export const commonCards:Readonly<Partial<Record<string,Card[]>>>={
 'cpr-adult':[
  lesson('cpr-adult',0,'Recognise cardiac arrest and get help',[
   adult[0]!.steps[0]!,
   'If the adult is unresponsive and not breathing normally or only gasping, get emergency help immediately and start chest compressions. If another person is there, ask them to call the local emergency number and get an AED while you start CPR.',
   'If you are alone with a working phone, call the local emergency number on speaker so you can start care and follow the call handler’s instructions.',
  ],q('An adult does not respond and is only gasping. What should you do?', 'Get emergency help and start chest compressions','Wait for normal breathing to return','Put them on their side and wait','Gasping is not normal breathing. Get emergency help and start CPR.'),q('An adult collapses and is not breathing normally. Another person has a working phone. What can they do?','Call the local emergency number and get an AED while you start CPR','Call the local emergency number and wait for instructions before starting CPR','Check their pulse for a minute before calling','Have the other person raise help and get an AED so you can start CPR immediately.')),
  lesson('cpr-adult',1,adult[1]!.title,[
   ...adult[1]!.steps.slice(0,3),
   'If you are trained and able to give rescue breaths, alternate 30 compressions with 2 breaths. Give only enough air to make the chest begin to rise.',
   'If you cannot give breaths, keep giving chest compressions. Follow the call handler and AED prompts.',
  ],adult[1]!.tap,q('You are giving CPR to an adult and do not know how to give breaths. What should you do?','Keep giving chest compressions and follow the call handler','Wait for another person to start CPR','Stop compressions until the AED arrives','Chest compressions should continue when you cannot give breaths.')),
  aed,
 ],
 recovery:[lesson('recovery',0,'Recovery position: When to use it',[
  'If the adult is unresponsive, get emergency help and check breathing. Gasping is not normal breathing.',
  'If they are breathing normally, do not need CPR and have no suspected injury from a fall or impact, put them on their side in the recovery position.',
  ...recovery.steps.slice(2,6),
  'Stay with them and keep checking breathing. If they stop breathing normally, roll them onto their back and start CPR. Follow the call handler.',
  'If you suspect a head, neck or spine injury, avoid unnecessary movement. Follow the call handler; keeping their airway open and giving CPR when needed take priority.',
 ],q('An adult does not respond but breathes normally. There was no fall or injury. What can you do while help is coming?','Put them on their side and keep checking breathing','Start chest compressions while they breathe normally','Leave them alone','The recovery position helps keep the airway open. Stay with them and monitor breathing.'),q('The adult on their side starts gasping and is no longer breathing normally. What changes?','Roll them onto their back and start CPR','Keep them on their side and wait','Sit them upright','Gasping is abnormal breathing. Start CPR and follow the call handler.'),q('The person is breathing normally but you suspect a neck injury after a fall. What now?','Avoid unnecessary movement and follow the call handler','Roll them immediately regardless of the injury','Ask them to stand','A suspected injury changes routine positioning. Follow the call handler and prioritise the airway.'))],
 bleeding:[lesson('bleeding',0,'Severe limb bleeding: Get help and apply pressure',[
  'Make sure it is safe to approach. For life-threatening bleeding from an arm or leg, get emergency help immediately. If someone is with you, ask them to make the call while you give first aid.',
  'If nothing is embedded, use a dressing or clean cloth and press firmly and steadily on the wound. Do not lift the cloth repeatedly to check.',
  'If an object is embedded, leave it in place. Apply pressure around it rather than directly on it.',
  'If severe bleeding continues, tell the call handler and keep applying pressure while following their instructions. Stay with the person and keep checking their condition.',
 ],q('An adult’s arm is bleeding heavily and nothing is embedded. A helper is calling. What should you do?','Apply firm, steady pressure directly on the wound','Wait for the emergency crew','Lift the cloth every few seconds','Direct pressure helps control severe external bleeding while help is coming.'),q('You see a piece of glass embedded in a heavily bleeding arm wound. What should you do?','Leave the glass in place and apply pressure around it','Pull the glass out','Press directly on top of the glass','Removing or pressing on the object can make the injury worse. Press around it.'),q('The bleeding is still severe while you are applying pressure. Another person is on the emergency call. What now?','Keep applying pressure and have them update the call handler','Stop pressing until help arrives','Tell them to hang up because help is coming','Keep pressure on the wound and follow instructions as the situation changes.'))],
};
