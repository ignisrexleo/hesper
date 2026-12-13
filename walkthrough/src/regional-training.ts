import {petBasics} from './pets-training.ts';
import {usChemicalBurn} from './chemical-burn-training.ts';
import {usStrokeDepth} from './stroke-depth-training.ts';
import {usCarePlan} from './care-plan-training.ts';
import {usChildFracture} from './child-fracture-training.ts';
import {usHeatColdAge} from './heat-cold-age-training.ts';
import {usFractureDepth} from './fracture-depth-training.ts';
import {usMarineSting} from './marine-sting-training.ts';
import {usCarbonMonoxide,usButtonBattery} from './poisoning-depth-training.ts';
import {usSnakebite} from './snakebite-training.ts';
import {usHipFracture} from './hip-fracture-training.ts';
import {usChildConcussion} from './child-concussion-training.ts';
import {usMouthBleeding} from './mouth-bleeding-training.ts';
import {usFrostbite} from './frostbite-training.ts';
import {usMajorInjury} from './major-injury-training.ts';
import {usEyeInjury} from './eye-injury-training.ts';
import {usFaceInjury} from './face-injury-training.ts';
import {usHumanAnimalBite} from './human-animal-bite-training.ts';
import {usChildIllness} from './child-illness-training.ts';
import {usOlderAdultHeadInjury} from './older-adult-head-injury-training.ts';
import {usChildSeizure} from './child-seizure-training.ts';
import {usBitesStings} from './bites-stings-training.ts';
import {usMinorInjuries} from './minor-injuries-training.ts';
import {usFainting} from './fainting-training.ts';
import {usOverdose} from './overdose-training.ts';
import {usFoundations} from './foundations-training.ts';
import { CLINICAL_DRAFT } from './clinical.ts';
import {usFirstAid,usFirstAidArt} from './us-first-aid.ts';
import {usCritical,usCriticalArt} from './us-critical.ts';
import {usBurns} from './burns-training.ts';
import {COMMON,commonCards} from './common-training.ts';
import type {Card,Q} from './cards.ts';
import type {PracticeCheck} from './practice-depth.ts';
export const guidanceChoices = ['US','GB','COMMON',''] as const;
export type Guidance = typeof guidanceChoices[number];
export const trainingCountry = (value:unknown) => value==='US' || value==='COMMON' ? 'US' : value==='GB' ? 'United Kingdom' : '';
export const guidanceForPlace=(place:unknown):Guidance=>place==='GB'?'GB':'US'; // Deterministic full-edition fallback: US
export const guidanceLabel = (country:string) => country==='US'?'US guidance':country==='United Kingdom'?'UK guidance':'US guidance';
export const US_VERSION='us-lay-v1';
export const US_SOURCES={adult:'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support',child:'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support',layChild:'https://www.redcross.org/take-a-class/cpr/performing-cpr/child-baby-cpr',dispatch:'https://www.911.gov/calling-911/'};
const q=(q:string,right:string,wrong1:string,wrong2:string,why:string):Q=>({q,o:[right,wrong1,wrong2],a:0,why});
const adult = CLINICAL_DRAFT['cpr-adult']!;
const child = CLINICAL_DRAFT['cpr-child']![0]!;
// Keep unchanged lesson objects/steps shared. Reworked steps, questions and feedback are attached to the same card variant.
const usAdult:Card[]=[
 {...adult[0]!,title:'Recognize cardiac arrest and get help',steps:[adult[0]!.steps[0]!,
  'If they do not respond and are not breathing normally or are only gasping, treat it as cardiac arrest. Do not stop to check a pulse.',
  'Call 911. Use speakerphone if you can. Ask another person to bring an AED. Start CPR with chest compressions and follow the dispatcher’s directions.',
 ],tap:q('An adult collapsed. They do not respond and are only gasping. What should you do?','Call 911 and start chest compressions','Wait for normal breathing to return','Call 911 and check for a pulse before starting','No response and only gasping are signs of cardiac arrest. Call 911 and start chest compressions.'),sc:q('An adult collapses in a store. They do not respond or breathe normally. A coworker is nearby. What can the coworker do?','Call 911 and bring an AED while you start CPR','Stay with you but wait to call until you have checked a pulse','Call 911 and wait for the crew before starting CPR','Get emergency help and an AED while CPR begins. Do not delay chest compressions.')},
 {...adult[1]!,steps:[adult[1]!.steps[0]!,adult[1]!.steps[1]!,
  'Push down at least 2 inches, but avoid going deeper than 2.4 inches. Give 100 to 120 compressions per minute and let the chest rise fully after each one.',
  'If you are trained and able to give rescue breaths, give 30 compressions followed by 2 breaths. Give each breath over about 1 second, just enough for the chest to rise.',
  'If you are not trained or cannot give breaths, keep giving chest compressions. Follow the dispatcher’s directions and the AED prompts.',
 ],tap:q('What depth and rate should you aim for in adult CPR?','At least 2 inches, avoiding more than 2.4 inches, at 100 to 120 per minute','About 1 inch deep, at around 60 per minute','More than 3 inches deep, as fast as you can','Push at least 2 inches, avoid going beyond 2.4 inches, and let the chest rise after each of the 100 to 120 compressions per minute.'),sc:q('The dispatcher asks you to do CPR for a collapsed adult. You are not trained to give breaths. What should you do?','Keep giving chest compressions and follow the dispatcher','Wait for a trained person','Stop compressions until an AED arrives','Chest-compression-only CPR is appropriate when you cannot give breaths to an adult in cardiac arrest.')},adult[2]!,
];
const usChild:Card={...child,title:'Child CPR: Start with chest compressions',who:'Child from about age 1 to puberty; not for infants',steps:[child.steps[0]!,
 'Check for normal breathing. If the child is unresponsive and is not breathing or is only gasping, call 911. Ask a helper to bring an AED. Do not stop to check a pulse.',
 'Start with 30 chest compressions. Press on the center of the child’s chest with one or two hands, about 2 inches deep, at 100 to 120 per minute. Let the chest rise fully each time.',
 'After 30 compressions, open the airway with a head tilt and chin lift and give 2 breaths. Give each over about 1 second, enough to make the chest rise.',
 'Keep alternating 30 compressions and 2 breaths. If you cannot give breaths, give chest compressions and follow the dispatcher’s directions.',
 'Use the AED as soon as it is ready and follow its prompts. Use child pads or child mode if available. If they are not available, use standard pads and make sure they do not touch.',
],tap:q('A child is unresponsive and only gasping. A helper has called 911. What should you start with?','Chest compressions, then breaths','Wait for the AED before starting','Stop to check for a pulse','For this US child CPR scenario, begin with 30 chest compressions, then give 2 breaths.'),sc:q('A child collapses in an apartment building. They do not respond or breathe normally. You and a neighbor are there. What can the neighbor do?','Call 911 and bring an AED while you start CPR','Wait to find the child’s parent before getting help','Call 911 and wait to see whether the child wakes up','Call 911 and get an AED while CPR starts. Do not delay chest compressions.')};
export const US_CARDS:Readonly<Partial<Record<string,Card[]>>>={pets:petBasics,...usFirstAid,...usCritical,'fractures':[...usFirstAid['fractures']!,usHipFracture,usFractureDepth,usChildFracture],'heat-cold':[...usFirstAid['heat-cold']!,usFrostbite,usHeatColdAge],poisoning:[...usCritical['poisoning']!,usCarbonMonoxide,usButtonBattery],'major-injury':usMajorInjury,'eye-injury':usEyeInjury,'face-injury':[...usFaceInjury,usMouthBleeding],'child-illness':usChildIllness,seizures:[...usFirstAid.seizures!,usChildSeizure],'heart-stroke':[...usFirstAid['heart-stroke']!.filter(c=>c.n!==61),usStrokeDepth],'head-spine':[...usFirstAid['head-spine']!,usOlderAdultHeadInjury,usChildConcussion],burns:[...usBurns,usChemicalBurn],'opioid-overdose':usOverdose,fainting:usFainting,'minor-injuries':usMinorInjuries,'bites-stings':[...usBitesStings,usHumanAnimalBite,usSnakebite,usMarineSting],'first-aider':[...usFoundations,usCarePlan],'cpr-adult':usAdult,'cpr-child':[usChild]};
export const supportedModule=(id:string,country:string)=>country==='United Kingdom' ? !!CLINICAL_DRAFT[id] : country===COMMON ? !!commonCards[id] : country==='US' && !!US_CARDS[id];
export const regionalCards=(id:string,country:string):Card[]=>country==='US' ? US_CARDS[id]??[] : country==='United Kingdom' ? CLINICAL_DRAFT[id]??[] : country===COMMON ? commonCards[id]??[] : [];
export const US_CHILD_CHECK:PracticeCheck={id:'us-child-aed-pads-v1',setting:'In a school hallway, with 911 already called',prompt:q('CPR is underway for a child. An AED arrives with child pads and standard pads. Which should you use?','Use the child pads and follow the AED prompts','Do not use the AED until an ambulance arrives','Use both sets of pads at once','Use child pads when available. Otherwise use standard pads, ensuring they do not touch.')};
// The key is exact text plus a curated original illustration. No positional fallback for changed steps.
export const originalUSArtStep=(card:Card,step:number):string|undefined=>{
 if(card===usChild && step===2)return child.steps[4];
 if(card===usAdult[1]&&step===2)return adult[1]!.steps[2];
 return usCriticalArt(card,step)??usFirstAidArt(card,step);
};
