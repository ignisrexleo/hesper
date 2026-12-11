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
// Explicit authored alert-route exercises. Personalisation only chooses a card; it never supplies incident facts.
function collapse(title:string,scene:string,route:string,reason:string){
 const start=`${scene} It is safe to approach an adult who has collapsed and does not respond.`;
 return patch(title,[
  `${start} ${route}.`,
  'Check breathing. Occasional gasps are not normal breathing.',
  'If they are not breathing normally, start CPR immediately. If an AED is available, ask someone else to bring it.',
 ],q(`${start} How do you raise help now?`,route,'Wait to see if they wake up','Wait until you find an AED before raising the alert',reason),
 q(`${scene} Another person is raising the alert. The adult is still unresponsive and only gasping. What should you do?`,'Start CPR immediately','Put them on their side and wait','Wait for the responders before you start','Occasional gasps are not normal breathing. The other person is already raising the alert, so start CPR now.'));
}
const collapseCabin=collapse('Adult CPR: On a commercial flight','You are a passenger on a commercial flight in the air. Cabin crew are nearby.','Alert cabin crew immediately','Cabin crew are trained in first-aid and can coordinate medical help on board.');
const collapseVessel=collapse('Adult CPR: On a crewed vessel','You are a passenger on a crewed vessel at sea. A crew member is nearby.','Alert the vessel’s crew immediately','The crew can start the vessel’s emergency response and contact outside assistance.');
const collapseInstallation=collapse('Adult CPR: On an offshore installation','You are on a UK offshore installation with a site emergency plan.','Activate the site emergency plan to reach the medic or first-aider','Use the installation’s emergency procedure to get its designated first-aid or medical support.');
const collapseRemote=collapse('Adult CPR: No phone signal','You are on land in a remote area with no phone signal. Your group has an agreed emergency plan and a working way to use it.','Activate the agreed emergency plan now','The group’s plan gives you a working way to raise help without a phone signal.');
const collapseUnknown=collapse('Adult CPR: Phone signal is unknown','You are at a trailhead on land. You do not know if your phone has a signal. A nearby staffed ranger station has a confirmed working phone and another person can safely reach it.','Ask the other person to raise emergency help from the ranger station now','The ranger station has a confirmed working way to raise help. Do not assume your mobile phone can connect.');
const collapseRadio=collapse('Adult CPR: Operating a boat','You are operating a boat in UK waters. The boat has a working marine VHF radio.','Use the marine VHF distress procedure to alert the Coastguard on Channel 16','UK Coastguard guidance uses marine VHF Channel 16 for distress. This case has a working radio and a life-threatening emergency.');
// The learner is a witness; each scene specifies access, help and what has already happened.
function recovery(title:string,scene:string,alert:string,handover:string){
 const start=`${scene} An adult who was already lying down has stopped responding. There has been no fall or impact. It is safe to reach them and there is room to move them safely.`;
 return patch(title,[
  `${start} ${alert}. Check whether the adult is breathing normally.`,
  'If they are breathing normally and you do not suspect an injury, turn them onto their side in the recovery position. Keep their airway open.',
  `Stay with them and keep checking breathing. If they are only gasping or stop breathing normally, start CPR. ${handover}.`,
 ],q(`${start} How should you get help while you check the adult’s breathing?`,alert,'Wait until after they come round','Go alone to look for supplies without alerting anyone','Get help as soon as they do not respond. The scene gives you a way to raise the alert while staying with the adult.'),
 q(`${scene} Help has already been alerted. The unresponsive adult is breathing normally, there was no fall or impact, you do not suspect an injury and there is room to move them safely. What next?`,
 'Put them on their side in the recovery position and keep checking breathing','Start chest compressions while they are breathing normally','Leave them alone on their back until help arrives','With normal breathing, no suspected trauma and enough room, use the recovery position. Keep checking and start CPR if breathing becomes abnormal.'));
}
const recoveryVessel=recovery('Recovery position: On a crewed vessel','You are a passenger on a crewed vessel at sea. You are in a clear, sheltered space and another passenger is beside you.','Ask the other passenger to alert the vessel’s crew immediately','Tell the crew when the adult stopped responding and report any change in breathing');
const recoveryRemote=recovery('Recovery position: No phone signal','Your group is on land in a remote area with no phone signal and has a working emergency plan. Another group member is beside you.','Ask the other group member to activate the agreed emergency plan now','Make sure the group knows where you are and tell them if breathing changes');
function adultChoking(title:string,scene:string,alert:string){
 return patch(title,[
  `${scene} An adult choking after a bite of food can still cough forcefully. Encourage coughing and stay with them.`,
  'If their cough becomes ineffective, lean them forward and give up to five sharp back blows between the shoulder blades. If the blockage stays and abdominal thrusts are suitable, give up to five abdominal thrusts.',
  `If the first round of abdominal thrusts does not clear it, get emergency help: ${alert.charAt(0).toLowerCase() + alert.slice(1)}. Keep alternating up to five back blows and up to five abdominal thrusts until the blockage clears or they become unresponsive.`,
  'If they become unresponsive, make sure emergency help has been alerted and start CPR. If they recover after abdominal thrusts or chest compressions, they still need a healthcare professional to assess them.',
 ],q(`${scene} An adult chokes on a bite of food but can still cough forcefully. What should you do now?`,'Encourage them to cough and stay with them','Give abdominal thrusts before they stop coughing effectively','Offer water to wash the food down','Encourage an effective cough. Watch for it becoming weak or stopping; that is when you move to back blows.'),
 q(`${scene} The adult is conscious and not pregnant. They cannot cough effectively. Five back blows and five abdominal thrusts have not cleared the blockage, and nobody has raised the alert yet. What next?`,
 `${alert} while you continue alternating back blows and abdominal thrusts`,'Stop first aid while the adult is still choking','Give them a drink instead of alerting help','The first round of abdominal thrusts did not clear the blockage. Get emergency help started and continue first aid while the adult is responsive.'),
 q(`${scene} The blockage has cleared after abdominal thrusts. The adult is breathing again. What should happen next?`,'Arrange an assessment by a healthcare professional','They do not need to be checked because they can breathe','Give more abdominal thrusts as a precaution','Abdominal thrusts can cause injury even when they clear the blockage. A healthcare professional should assess the person.'));
}
const chokingCabin=adultChoking('Choking: On a commercial flight','You are a passenger on a commercial flight in the air. Another passenger can reach cabin crew.','Ask the other passenger to alert cabin crew now');
const chokingVessel=adultChoking('Choking: On a crewed vessel','You are a passenger in the dining area on a crewed vessel at sea. Another passenger can reach the vessel’s crew.','Ask the other passenger to alert the vessel’s crew now');
const chokingCafe=adultChoking('Choking: During café service','You are working in a café on land. A colleague beside you has a working phone.','Ask your colleague to call 999 now');
// Availability is part of each authored incident, not a claim about the learner’s workplace or flight.
const aedCabin=patch('AED: Cabin crew bring the device',[
 'You are a passenger on a commercial flight. Cabin crew are already responding to an adult in cardiac arrest. One crew member brings a working AED while CPR is underway.',
 'Use the AED as soon as it arrives. Turn it on, follow its prompts, and put the pads on the bare chest as shown on the device or pads. If someone else is giving CPR, they can continue while the pads are attached.',
 'Make sure nobody touches the person during analysis or a shock. Restart compressions immediately after the device delivers a shock or says no shock is advised.',
],q('On a commercial flight, cabin crew have brought an AED to an adult in cardiac arrest. Someone else is doing CPR. What next?','Turn on the AED and follow its prompts while the other rescuer continues CPR as the pads go on','Wait until landing to switch it on','Put the pads on over the shirt','The device is available in this case. Turn it on and use the pad diagrams to place the pads on bare skin.'),q('On a commercial flight, the AED is attached and the crew are helping. It says it is analysing the rhythm. What should everyone do?','Stand clear so nobody touches the person','Keep compressing while the machine analyses','Remove a pad to make room','Stand clear during analysis and any shock, then restart compressions immediately after a shock or a no-shock decision.'));
const aedRemote=patch('AED: No device within reach',[
 'You are on a remote trail. An adult is in cardiac arrest and your group’s working emergency plan has already been activated. No AED is available nearby.',
 'Keep giving CPR. Do not stop to search for an AED when none is available nearby.',
 'If another person brings an AED later, use it as soon as it arrives and follow its prompts.',
],q('On a remote trail, your group has already raised help. An adult is in cardiac arrest and no AED is available nearby. What now?','Keep giving CPR','Stop CPR to look for an AED even though none is nearby','Wait for an AED before doing compressions','CPR should continue while help is coming. Use an AED as soon as an available one reaches you.'),q('On a remote trail, a group member has used the agreed emergency plan, and you are giving CPR. No AED is available nearby. A companion can stay with you. What is the priority?','Keep CPR going while your companion helps with the response','Leave the person and send everyone to search for an unspecified AED','Stop compressions until the emergency team arrives','Do not interrupt CPR to search for an AED that is not available. Continue CPR while help is coming.'));
const aedOffice=patch('AED: A colleague knows where it is',[
 'In an office on land, one colleague is calling emergency services from a working phone while you give an adult CPR. Another colleague can reach a working AED at reception.',
 'Ask the second colleague to bring the AED. Keep giving CPR while it is fetched.',
 'When the AED arrives, turn it on and follow the prompts. If there are two rescuers, keep CPR going while the pads go on. Stand clear when it analyses or delivers a shock.',
],q('In an office with a working phone, a colleague has called for help. Another colleague can fetch the AED from reception. What should you do while they go?','Continue CPR','Stop CPR until they return','Go with them and leave the person alone','A helper can fetch the AED while you continue CPR. Use the AED as soon as it arrives.'),q('In an office, emergency services are on the phone and an adult needs CPR. A second colleague knows where the accessible AED is. How should you split the work?','Keep giving CPR and ask the second colleague to bring the AED','Have everyone go to reception to look for the AED','Take the caller away from the phone and wait for the responders','Use the people who are there: one stays on the call, one fetches the AED, and CPR continues.'));
const infantSupport='Support the baby face down along your forearm, with your forearm resting on your leg. Support their head and keep it below their chest. Give up to five sharp back blows between the shoulder blades.';
const infantNext='If back blows do not clear it, turn the baby onto their back on your knees. Use both thumbs on the lower half of the breastbone with hands encircling the chest, and give up to five sharp chest thrusts. Alternate back blows and chest thrusts while they respond and the blockage remains.';
const infantStop='Stop blows and thrusts if the baby can breathe loudly, cough effectively or cry again. Never use abdominal thrusts on a baby or sweep blindly inside their mouth.';
const infantHome=patch('Baby choking: At home with another adult',[
 'At home in the UK, a nine-month-old suddenly cannot cry or cough effectively while eating. Another adult has a working phone. Ask them to call 999 immediately while you start first aid.',infantSupport,infantNext,infantStop,
 'If the baby becomes unresponsive, tell the person on the emergency call. Start baby CPR immediately with five rescue breaths and follow the call handler’s instructions.',
],q('At home in the UK, a nine-month-old cannot cry or cough effectively while eating. Another adult has a working phone. What do you do?','Ask the other adult to call 999 while you give supported back blows','Wait to call until the baby stops responding','Give water so the baby can swallow the food','Call for help as soon as possible. Give up to five back blows with the head supported below the chest.'),q('At home, the other adult is on the emergency call. The nine-month-old still responds but up to five back blows have not cleared the blockage. What next?','Give up to five chest thrusts using both thumbs with hands around the chest','Use abdominal thrusts as for an adult','Sweep inside the mouth without seeing the object','For a baby under one, use two-thumb encircling chest thrusts, not abdominal thrusts. Stop blows and thrusts if effective coughing, loud breathing or crying returns.'));
const infantCabin=patch('Baby choking: A helper alerts cabin crew',[
 'You are a passenger on a commercial flight. An eight-month-old suddenly cannot cry or cough effectively while eating. A passenger beside you can reach the cabin crew. Ask them to alert crew immediately while you start first aid.',infantSupport,infantNext,infantStop,
 'If the baby becomes unresponsive, get the passenger to update cabin crew immediately. Start baby CPR immediately with five rescue breaths.',
],q('On a commercial flight, an eight-month-old cannot cry or cough effectively while eating. A passenger beside you can reach cabin crew. What now?','Ask the passenger to alert cabin crew while you give supported back blows','Wait to see if the baby stops responding','Give the baby a drink to wash the food down','Get immediate help through cabin crew in this scene while you give up to five supported back blows.'),q('On the flight, crew have been alerted. The eight-month-old begins crying loudly after back blows. What next?','Stop blows and thrusts, stay with the baby and update cabin crew','Continue chest thrusts until the crew arrive','Try abdominal thrusts next','Loud crying shows air is moving again. Stop the blows or thrusts and tell crew what happened.'));
type Entry={id:string; card:number; when:TrainingContext; regions?:readonly string[]; contextLabel?:string; tags?:readonly string[]; tagOnly?:boolean; content:ReturnType<typeof patch>};
export const contextCatalogue:readonly Entry[]=[
 {id:'bleed-home-no-kit-first-v1',card:8,when:{environment:'home',equipment:{'standard-dressing':'unavailable','haemostatic-dressing':'unavailable'},channels:{}},content:firstWithoutDressings},
 {id:'bleed-home-no-kit-controlled-v1',card:9,when:{environment:'home',equipment:{'commercial-tourniquet':'unavailable'},channels:{}},content:controlledWithoutTourniquet},
 {id:'bleed-cabin-passenger-v1',card:8,when:{environment:'airliner-passenger',equipment:{},channels:{}},content:cabin},
 {id:'bleed-vessel-passenger-uk-v1',card:8,when:{environment:'vessel-passenger',equipment:{},channels:{}},regions:['United Kingdom'],content:vessel},
 {id:'bleed-vessel-operator-uk-v1',card:8,when:{environment:'vessel-operator',equipment:{},channels:{'marine-radio':'available'}},regions:['United Kingdom'],content:operator},
 {id:'bleed-installation-uk-v1',card:8,when:{environment:'offshore-installation',equipment:{},channels:{'site-plan':'available'}},regions:['United Kingdom'],content:installation},
 {id:'bleed-remote-plan-v1',card:8,when:{environment:'remote-land',equipment:{},channels:{phone:'unavailable','remote-plan':'available'}},content:remote},
 {id:'adult-cpr-cabin-alert-v1',card:1,when:{environment:'airliner-passenger',equipment:{},channels:{}},tags:['In the air'],content:collapseCabin},
 {id:'adult-cpr-vessel-alert-v1',card:1,when:{environment:'vessel-passenger',equipment:{},channels:{}},tags:['On or near water'],content:collapseVessel},
 {id:'adult-cpr-radio-alert-uk-v1',card:1,when:{environment:'vessel-operator',equipment:{},channels:{'marine-radio':'available'}},regions:['United Kingdom'],content:collapseRadio},
 {id:'adult-cpr-installation-alert-uk-v1',card:1,when:{environment:'offshore-installation',equipment:{},channels:{'site-plan':'available'}},regions:['United Kingdom'],content:collapseInstallation},
 {id:'adult-cpr-remote-alert-v1',card:1,when:{environment:'remote-land',equipment:{},channels:{phone:'unavailable','remote-plan':'available'}},content:collapseRemote},
 {id:'adult-cpr-unknown-signal-v1',card:1,when:{environment:'remote-land',equipment:{},channels:{}},contextLabel:'On land at a trailhead, with unknown mobile signal and a working phone at a staffed station',tags:['Farms or remote outdoors'],content:collapseUnknown},
 {id:'recovery-vessel-v1',card:10,when:{environment:'vessel-passenger',equipment:{},channels:{}},tags:['On or near water'],content:recoveryVessel},
 {id:'recovery-remote-plan-v1',card:10,when:{environment:'remote-land',equipment:{},channels:{phone:'unavailable','remote-plan':'available'}},content:recoveryRemote},
 {id:'choking-cabin-v1',card:6,when:{environment:'airliner-passenger',equipment:{},channels:{}},tags:['In the air'],content:chokingCabin},
 {id:'choking-vessel-v1',card:6,when:{environment:'vessel-passenger',equipment:{},channels:{}},tags:['On or near water'],content:chokingVessel},
 {id:'choking-cafe-v1',card:6,when:{environment:'land',equipment:{},channels:{}},tags:['Kitchens or hospitality'],tagOnly:true,contextLabel:'In a café on land, with a colleague who has a working phone',content:chokingCafe},
 {id:'aed-cabin-confirmed-v1',card:3,when:{environment:'airliner-passenger',equipment:{},channels:{}},tags:['In the air'],contextLabel:'On a commercial flight where cabin crew bring a working AED',content:aedCabin},
 {id:'aed-remote-absent-v1',card:3,when:{environment:'remote-land',equipment:{},channels:{phone:'unavailable','remote-plan':'available'}},contextLabel:'On a remote trail with help alerted and no AED nearby',content:aedRemote},
 {id:'aed-office-access-v1',card:3,when:{environment:'land',equipment:{},channels:{}},tags:['Office or desk work'],tagOnly:true,contextLabel:'In an office on land with a working phone and AED at reception',content:aedOffice},
 {id:'infant-choking-home-helper-uk-v1',card:7,when:{environment:'home',equipment:{},channels:{}},tags:['Babies'],regions:['United Kingdom'],contextLabel:'At home in the UK, with another adult and a working phone',content:infantHome},
 {id:'infant-choking-cabin-helper-v1',card:7,when:{environment:'airliner-passenger',equipment:{},channels:{}},tags:['In the air'],contextLabel:'On a commercial flight, with another passenger who can reach cabin crew',content:infantCabin},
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
const asCase=(base:Card, entry:Entry):PracticeCase => ({id:entry.id,card:{...base,...entry.content},setting:entry.contextLabel ?? setting[entry.when.environment]});
export const coreCase = (card:Card):PracticeCase => ({id:CORE_CASE, card, setting:land});
const moduleByCard: Readonly<Partial<Record<number,string>>> = {1:'cpr-adult',3:'cpr-adult',6:'choking',7:'choking-baby',8:'bleeding',9:'bleeding',10:'recovery'};
// Tags affect recommendations. A case is always a self-contained authored scene, not inferred incident facts.
export function practiceCases(base:Card,moduleId:string,country:string,saved:TrainingContexts,seen:(id:string)=>boolean=()=>false,tags:readonly string[]=[]):PracticeCase[]{
 const all=moduleByCard[base.n]===moduleId?contextCatalogue.filter(e=>e.card===base.n&&(!e.regions||e.regions.includes(country))):[];
 return [coreCase(base), ...all.filter(e=>seen(e.id) || (!e.tagOnly && saved.some(c=>matches(c,e.when))) || e.tags?.some(tag=>tags.includes(tag))).map(e=>asCase(base,e))];
}
