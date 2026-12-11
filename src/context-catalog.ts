import type { Card,Q } from './cards';
import { type TrainingContext,type TrainingContexts } from './training-context.ts';
const q=(q:string,correct:string,a:string,b:string,why:string):Q=>({q,o:[correct,a,b],a:0,why});
const patch=(title:string,steps:string[],tap:Q,sc:Q,x?:Q)=>({title,steps,tap,sc,...(x?{x}:{})});
const care='Apply firm, direct pressure to the bleeding site. Use a first-aid dressing if there is one, or clean material if there is not.';
const firstWithoutDressings=patch('Severe bleeding: No first-aid dressing',[
 'If someone is bleeding heavily, ask a helper to call the local emergency number while you help the injured person.','Apply firm, direct pressure to the bleeding site with clean material if there is no first-aid dressing.',
 'Keep firm pressure in place and follow the emergency call handler’s instructions.',
],q('Someone is bleeding heavily and there is no first-aid dressing. What can you use to apply direct pressure?','Clean material, if available','A strap tied around the limb as the first step','Nothing until someone brings a dressing','A first-aid dressing is useful, but you can use clean material to apply direct pressure if you have no dressing.'),q('At home, someone is bleeding heavily from their forearm. A helper is there and can make a call. You have a clean cloth but no first-aid dressing. What next?','Ask the helper to call the local emergency number while you apply firm direct pressure with the cloth','Wait until a first-aid dressing arrives','Wash the wound before calling or applying pressure','Call for help and apply firm, direct pressure straight away. Clean material can be used in place of a dressing.'));
const controlledWithoutTourniquet=patch('Severe bleeding: Pressure is working',[
 'If direct pressure is controlling heavy bleeding, keep pressing on the wound while you get emergency help.',
 'If a dressing is available once the bleeding is controlled, apply a pressure dressing.',
 'Keep the emergency call handler updated and follow their instructions. Tell them if the bleeding starts again.',
],q('You have no tourniquet. Direct pressure is controlling the bleeding and help is on the way. What should you do?','Keep pressure on the wound and follow the call handler','Stop helping to look for a tourniquet','Tell the call handler that help is no longer needed','Pressure is already controlling the bleeding. Keep pressure on the wound and follow the call handler.'),q('Someone is bleeding heavily at home. You have no tourniquet, but firm pressure with clean material is controlling their bleeding and help is coming. What next?','Keep pressure on the wound and follow the call handler','Tie a T-shirt tightly around the arm instead','Stop applying pressure and leave the person','An improvised tie is not a replacement for pressure that is controlling the bleeding.'),q('Someone’s bleeding gets heavier while you are giving first-aid. A helper is on the emergency call. What should the helper do?','Tell the emergency call handler immediately and follow their instructions','Wait until the responders arrive to mention it','Hang up and wait without telling anyone','An important change in bleeding should be reported to the emergency call handler straight away.'));
function venue(title:string,scene:string,route:string,reason:string,follow:string){return patch(title,[`${scene} Someone is bleeding heavily. ${route}.`,care,follow],q(`${scene} Someone is bleeding heavily. How should you first alert help?`,route,'Assume there is no way to raise help','Wait until someone else notices',reason),q(`${scene} There is life-threatening bleeding. Another person is able to apply firm pressure. What should you do while they give first-aid?`,route,'Wait until first-aid is finished before raising the alert','Wait for the person to ask for help',reason));}
const cabin=venue('Severe bleeding: On a commercial flight','You are a passenger on a commercial flight in the air.','Alert cabin crew immediately','The cabin crew can get onboard support and coordinate with the pilot and ground medical help.','Follow the cabin crew’s instructions and tell them if the bleeding changes.');
const vessel=venue('Severe bleeding: On a crewed vessel','You are a passenger on a crewed vessel at sea.','Alert the vessel’s crew immediately','The vessel’s crew can start the ship’s emergency response and contact shore assistance.','Follow the crew’s instructions and tell them if the bleeding changes.');
const operator=venue('Severe bleeding: Operating a boat','You are operating a boat in UK waters. The boat has a working marine VHF radio.','Use the marine VHF distress procedure to alert the Coastguard on Channel 16','UK Coastguard guidance uses marine VHF Channel 16 for distress. The situation has a working radio and a life-threatening emergency.','Follow Coastguard instructions.');
const installation=venue('Severe bleeding: On an offshore installation','You are on a UK offshore installation with a site emergency plan.','Activate the site emergency plan to reach the medic or first-aider','The installation has an emergency procedure and designated first-aid or medical support.','Follow the site emergency team’s instructions.');
const remote=venue('Severe bleeding: In a remote area','You are in a remote area with no phone signal. Your group has an agreed emergency plan and a working way to use it.','Activate the agreed emergency plan now','The case gives you a working way to summon help when there is no phone signal.','Use the group’s agreed procedure to report your location, what happened and what help you need.');
type Entry={id:string; card:number; when:TrainingContext; regions?:readonly string[]; content:ReturnType<typeof patch>};
export const contextCatalogue:readonly Entry[]=[
 {id:'bleed-home-no-kit-first-v1',card:8,when:{environment:'home',equipment:{'standard-dressing':'unavailable','haemostatic-dressing':'unavailable'},channels:{}},content:firstWithoutDressings},
 {id:'bleed-home-no-kit-controlled-v1',card:9,when:{environment:'home',equipment:{'commercial-tourniquet':'unavailable'},channels:{}},content:controlledWithoutTourniquet},
 {id:'bleed-cabin-passenger-v1',card:8,when:{environment:'airliner-passenger',equipment:{},channels:{}},content:cabin},
 {id:'bleed-vessel-passenger-uk-v1',card:8,when:{environment:'vessel-passenger',equipment:{},channels:{}},regions:['United Kingdom'],content:vessel},
 {id:'bleed-vessel-operator-uk-v1',card:8,when:{environment:'vessel-operator',equipment:{},channels:{'marine-radio':'available'}},regions:['United Kingdom'],content:operator},
 {id:'bleed-installation-uk-v1',card:8,when:{environment:'offshore-installation',equipment:{},channels:{'site-plan':'available'}},regions:['United Kingdom'],content:installation},
 {id:'bleed-remote-plan-v1',card:8,when:{environment:'remote-land',equipment:{},channels:{phone:'unavailable','remote-plan':'available'}},content:remote},
];
const matches=(actual:TrainingContext,needed:TrainingContext)=>actual.environment===needed.environment && Object.entries(needed.equipment).every(([key,v])=>actual.equipment[key as keyof typeof actual.equipment]===v) && Object.entries(needed.channels).every(([key,v])=>actual.channels[key as keyof typeof actual.channels]===v);
export function contextCase(base:Card,moduleId:string,country:string,saved:TrainingContexts,session?:TrainingContext){
 if(moduleId!=='bleeding')return undefined;
 const contexts=session?[session]:saved;
 return contextCatalogue.filter(c=>c.card===base.n && (!c.regions||c.regions.includes(country)) && contexts.some(v=>matches(v,c.when))).sort((a,b)=>Number(b.when.environment!=='home')-Number(a.when.environment!=='home'))[0];
}
export function chosenBleedingSettings(country:string,saved:TrainingContexts){
 return contextCatalogue.filter(c=>c.card===8 && (!c.regions||c.regions.includes(country)) && saved.some(setting=>matches(setting,c.when))).map(c=>c.when.environment);
}
export function contextCard(base:Card,moduleId:string,country:string,saved:TrainingContexts,session?:TrainingContext):Card{
 const choice=contextCase(base,moduleId,country,saved,session);
 return choice ? {...base,...choice.content}:base;
}
export type PracticeCase = { id:string; card:Card; setting:string };
export const CORE_CASE = 'core';
const land = 'On land, with phone service';
const setting: Record<TrainingContext['environment'],string> = {
 home:'At home on land, with phone service', land, 'airliner-passenger':'On a commercial flight in the air',
 'vessel-passenger':'On a crewed vessel at sea', 'vessel-operator':'Operating a boat in UK waters with a working marine radio',
 'offshore-installation':'On a UK offshore installation with a site emergency plan', 'remote-land':'In a remote area on land with no phone signal and a working group emergency plan',
};
const asCase=(base:Card, entry:Entry):PracticeCase => ({id:entry.id,card:{...base,...entry.content},setting:setting[entry.when.environment]});
export const coreCase = (card:Card):PracticeCase => ({id:CORE_CASE, card, setting:land});
// Tags affect recommendations. A case is always a self-contained authored scene, not inferred incident facts.
export function practiceCases(base:Card,moduleId:string,country:string,saved:TrainingContexts,seen:(id:string)=>boolean=()=>false):PracticeCase[]{
 const all=moduleId==='bleeding'?contextCatalogue.filter(e=>e.card===base.n&&(!e.regions||e.regions.includes(country))):[];
 return [coreCase(base), ...all.filter(e=>seen(e.id) || saved.some(c=>matches(c,e.when))).map(e=>asCase(base,e))];
}
