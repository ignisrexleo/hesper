import {test} from 'node:test';import assert from 'node:assert/strict';
import {CLINICAL_DRAFT} from '../src/clinical.ts';import {contextCard,practiceCases,browsablePracticeCases,contextCase,contextCatalogue} from '../src/context-catalog.ts';import {emptyContext} from '../src/training-context.ts';
const [first,next]=CLINICAL_DRAFT.bleeding!; const gb='United Kingdom';
const id=(geo:string,...contexts:Parameters<typeof contextCase>[3])=>contextCase(first,'bleeding',geo,contexts)?.id;
test('seven distinct sourced variants preserve question shape and context boundaries',()=>{
 assert.equal(contextCatalogue.filter(c=>c.card===8||c.card===9).length,7);for(const c of contextCatalogue.filter(c=>c.card===8||c.card===9)){assert.equal(typeof c.content.x,'undefined'===typeof (c.card===8?first:next).x?'undefined':'object');for(const q of [c.content.tap,c.content.sc,c.content.x].filter(Boolean)){assert.equal(q?.o.length,3);assert.equal(q?.a,0);}}
 assert.equal(id(gb,emptyContext('home')),undefined);
 const home={...emptyContext('home'),equipment:{'commercial-tourniquet':'unavailable' as const}};
 assert.equal(id('',home),undefined);assert.equal(contextCase(next,'bleeding',gb,[home])?.id,'bleed-home-no-kit-controlled-v1');
 assert.match(contextCard(next,'bleeding','',[home]).sc.o[0],/Keep pressure/);
 assert.equal(id('',emptyContext('airliner-passenger')),'bleed-cabin-passenger-v1');
 const boat={...emptyContext('vessel-operator'),channels:{'marine-radio':'available' as const}};
 assert.equal(id(gb,boat),'bleed-vessel-operator-uk-v1');assert.equal(id('JP',boat),undefined);assert.equal(id(gb,emptyContext('vessel-operator')),undefined);
 const remote={...emptyContext('remote-land'),channels:{phone:'unavailable' as const,'remote-plan':'available' as const}};
 assert.equal(id(gb,remote),'bleed-remote-plan-v1');assert.equal(contextCase(first,'bleeding',gb,[home],emptyContext('land')),undefined);
});
test('practice cases preserve the core and include every matched variant once',()=>{
 const home={...emptyContext('home'),equipment:{'commercial-tourniquet':'unavailable' as const}};
 const noDressings={...home,equipment:{...home.equipment,'standard-dressing':'unavailable' as const,'haemostatic-dressing':'unavailable' as const}};
 const profile=[noDressings,emptyContext('airliner-passenger'),emptyContext('vessel-passenger'),emptyContext('vessel-operator')];
 const cases=practiceCases(first,'bleeding',gb,profile);
 assert.deepEqual(cases.map(c=>c.id),['core','bleed-home-no-kit-first-v1','bleed-cabin-passenger-v1','bleed-vessel-passenger-uk-v1']);
 assert.equal(cases[0]!.card,first);assert.match(cases[0]!.setting,/On land, with phone service/);
 assert.match(cases[2]!.card.sc.o[0]!,/Alert cabin crew/);assert.match(cases[3]!.card.sc.o[0]!,/Alert the vessel/);
 assert.equal(practiceCases(first,'choking',gb,profile).length,1);
});
test('a saved review stays available after settings change, without exposing it in regular practice',()=>{
 const old='bleed-installation-uk-v1';
 assert.equal(practiceCases(first,'bleeding',gb,[]).length,1);
 const due=practiceCases(first,'bleeding',gb,[],id=>id===old);
 assert.deepEqual(due.map(c=>c.id),['core',old]);
 assert.match(due[1]!.setting,/offshore installation/);assert.match(due[1]!.card.sc.o[0]!,/site emergency plan/);
 assert.equal(practiceCases(first,'bleeding','JP',[],id=>id===old).length,1);
});
test('home dressing and tourniquet evidence are independent, and unknown does not count as absent',()=>{
 const home=emptyContext('home');
 const resolve=(equipment:typeof home.equipment)=>[practiceCases(first,'bleeding',gb,[{...home,equipment}]),practiceCases(next,'bleeding',gb,[{...home,equipment}])];
 const [noTourniquet,controlled]=resolve({'commercial-tourniquet':'unavailable','standard-dressing':'available'});
 assert.equal(noTourniquet.length,1);assert.equal(controlled.length,2);assert.match(controlled[1]!.card.tap.q,/Direct pressure is controlling/);
 const [oneUnknown]=resolve({'standard-dressing':'unavailable','haemostatic-dressing':'unknown'});assert.equal(oneUnknown.length,1);
 const [noDressings,hasTourniquet]=resolve({'commercial-tourniquet':'available','standard-dressing':'unavailable','haemostatic-dressing':'unavailable'});
 assert.equal(noDressings.length,2);assert.match(noDressings[1]!.card.sc.q,/no first-aid dressing/);assert.equal(hasTourniquet.length,1);
 assert.equal(practiceCases(first,'bleeding',gb,[],id=>id==='bleed-home-no-kit-first-v1')[1]?.id,'bleed-home-no-kit-first-v1');
});
test('adult CPR practice separates on-land and explicit alternative alert routes',()=>{
 const base=CLINICAL_DRAFT['cpr-adult']![0]!;
 const installation={...emptyContext('offshore-installation'),channels:{'site-plan':'available' as const}};
 const remote={...emptyContext('remote-land'),channels:{phone:'unavailable' as const,'remote-plan':'available' as const}};
 const all=practiceCases(base,'cpr-adult',gb,[installation,remote],undefined,['In the air','On or near water']);
 assert.deepEqual(all.map(x=>x.id),['core','adult-cpr-cabin-alert-v1','adult-cpr-vessel-alert-v1','adult-cpr-installation-alert-uk-v1','adult-cpr-remote-alert-v1','adult-cpr-unknown-signal-v1']);
 assert.match(all[0]!.setting,/On land, with phone service/);assert.match(all[0]!.card.tap.o[0]!,/999/);
 for(const c of all.slice(1)){
  assert.doesNotMatch(JSON.stringify(c.card),/\b999\b|call handler/);
  assert.equal(c.card.sc.o[c.card.sc.a],'Start CPR immediately');
  assert.match(c.card.sc.why,/already raising the alert/);
 }
 assert.match(all[3]!.card.tap.o[0]!,/site emergency plan/);assert.match(all[4]!.card.tap.o[0]!,/agreed emergency plan/);assert.match(all[5]!.card.tap.o[0]!,/ranger station/);
 assert.deepEqual(practiceCases(base,'cpr-adult',gb,[emptyContext('vessel-operator')]).map(c=>c.id),['core']);
 assert.deepEqual(practiceCases(base,'cpr-adult','JP',[installation]).map(c=>c.id),['core']);
});
test('recovery practice tests safe positioning after the scene-specific alert',()=>{
 const base=CLINICAL_DRAFT.recovery![0]!;
 const remote={...emptyContext('remote-land'),channels:{phone:'unavailable' as const,'remote-plan':'available' as const}};
 const cases=practiceCases(base,'recovery',gb,[remote],undefined,['On or near water']);
 assert.deepEqual(cases.map(c=>c.id),['core','recovery-vessel-v1','recovery-remote-plan-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.tap.o[0]!,/vessel’s crew/);assert.match(cases[2]!.card.tap.o[0]!,/agreed emergency plan/);
 for(const {card} of cases.slice(1)){
  assert.match(card.sc.q,/normally.*do not suspect an injury.*room/);
  assert.match(card.sc.o[0]!,/recovery position and keep checking breathing/);
  assert.match(card.steps.at(-1)!,/start CPR/);
  assert.doesNotMatch(JSON.stringify(card),/\b999\b|call handler/);
 }
 assert.equal(practiceCases(base,'recovery',gb,[emptyContext('remote-land')]).length,1);
 assert.deepEqual(practiceCases(base,'recovery',gb,[],id=>id==='recovery-remote-plan-v1').map(c=>c.id),['core','recovery-remote-plan-v1']);
});
test('adult choking cases separate effective cough, severe obstruction and aftercare',()=>{
 const base=CLINICAL_DRAFT.choking![0]!;
 const cases=practiceCases(base,'choking',gb,[],undefined,['Kitchens or hospitality','In the air','On or near water']);
 assert.deepEqual(cases.map(c=>c.id),['core','choking-cabin-v1','choking-vessel-v1','choking-cafe-v1']);
 assert.equal(cases[0]!.card,base);
 assert.equal(practiceCases(base,'choking',gb,[emptyContext('land')]).length,1);
 assert.ok(practiceCases(CLINICAL_DRAFT['choking-baby']![0]!,'choking-baby',gb,[emptyContext('airliner-passenger')]).every(c=>!c.id.startsWith('choking-cabin')));
 for(const {card} of cases.slice(1)){
  assert.match(card.tap.q,/can still cough forcefully/);assert.match(card.tap.o[0]!,/Encourage them to cough/);
  assert.match(card.sc.q,/not pregnant.*Five back blows and five abdominal thrusts have not cleared/);
  assert.match(card.x!.o[0]!,/assessment by a healthcare professional/);
 }
 assert.match(cases[1]!.card.sc.o[0]!,/cabin crew/);assert.match(cases[2]!.card.sc.o[0]!,/vessel’s crew/);
 assert.doesNotMatch(JSON.stringify(cases.slice(1,3)),/\b999\b|call handler/);
 assert.match(cases[3]!.card.sc.o[0]!,/colleague to call 999/);
});
test('AED cases keep availability and who can fetch it explicit',()=>{
 const base=CLINICAL_DRAFT['cpr-adult']![2]!;
 const group={...emptyContext('remote-land'),channels:{phone:'unavailable' as const,'remote-plan':'available' as const}};
 const cases=practiceCases(base,'cpr-adult',gb,[group],undefined,['In the air','Office or desk work']);
 assert.deepEqual(cases.map(c=>c.id),['core','aed-cabin-confirmed-v1','aed-remote-absent-v1','aed-office-access-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.tap.q,/crew have brought an AED/);
 assert.match(cases[1]!.card.sc.o[0]!,/nobody touches/);
 assert.match(cases[2]!.card.sc.q,/No AED is available nearby/);
 assert.match(cases[2]!.card.sc.o[0]!,/Keep CPR going/);
 assert.match(cases[3]!.card.sc.o[0]!,/second colleague to bring the AED/);
 assert.deepEqual(practiceCases(base,'cpr-adult',gb,[emptyContext('land'),emptyContext('remote-land')]).map(c=>c.id),['core']);
 assert.doesNotMatch(JSON.stringify(cases.slice(1,3)),/\b999\b|call handler/);
});
test('infant choking cases preserve explicit infant ages, helper routes and infant-only next steps',()=>{
 const base=CLINICAL_DRAFT['choking-baby']![0]!;
 const cases=practiceCases(base,'choking-baby',gb,[],undefined,['Babies','In the air']);
 assert.deepEqual(cases.map(c=>c.id),['core','infant-choking-home-helper-uk-v1','infant-choking-cabin-helper-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.tap.q,/nine-month-old/);
 assert.match(cases[1]!.card.tap.o[0]!,/call 999/);
 assert.match(cases[1]!.card.sc.o[0]!,/chest thrusts using both thumbs/);
 assert.match(cases[2]!.card.tap.q,/eight-month-old/);
 assert.match(cases[2]!.card.tap.o[0]!,/alert cabin crew/);
 assert.match(cases[2]!.card.sc.o[0]!,/Stop blows and thrusts/);
 assert.doesNotMatch(JSON.stringify(cases[2]),/\b999\b|call handler/);
 assert.equal(practiceCases(base,'choking-baby','France',[emptyContext('home')],undefined,['Babies']).length,1);
 assert.equal(practiceCases(base,'choking-baby',gb,[emptyContext('land')]).length,1);
});
test('paediatric CPR takes the authored help route and keeps age-specific care separate',()=>{
 const child=CLINICAL_DRAFT['cpr-child']![0]!;
 const baby=CLINICAL_DRAFT['cpr-baby']![0]!;
 const school=practiceCases(child,'cpr-child',gb,[],undefined,['Schools or nurseries']);
 assert.deepEqual(school.map(c=>c.id),['core','child-cpr-school-helper-uk-v1']);
 assert.match(school[1]!.card.tap.o[0]!,/call 999 on speaker/);
 assert.match(school[1]!.card.sc.o[0]!,/five initial rescue breaths/);
 assert.equal(practiceCases(child,'cpr-child',gb,[emptyContext('land')]).length,1);
 const infant=practiceCases(baby,'cpr-baby',gb,[],undefined,['Babies','In the air']);
 assert.deepEqual(infant.map(c=>c.id),['core','infant-cpr-home-solo-uk-v1','infant-cpr-flight-helper-v1']);
 assert.equal(infant[0]!.card,baby);
 assert.match(infant[1]!.card.tap.o[0]!,/immediately on speaker and stay/);
 assert.match(infant[1]!.card.sc.o[0]!,/mouth and nose/);
 assert.match(infant[2]!.card.tap.o[0]!,/Alert cabin crew immediately/);
 assert.match(infant[2]!.card.sc.o[0]!,/both thumbs/);
 assert.doesNotMatch(JSON.stringify(infant[2]),/\b999\b|call handler/);
 assert.equal(practiceCases(baby,'cpr-baby','France',[emptyContext('home')],undefined,['Babies']).length,1);
});
test('asthma cases separate a personal plan from explicit absence of an inhaler',()=>{
 const base=CLINICAL_DRAFT.asthma![0]!;
 const tags=['Schools or nurseries','Sport, gyms or events'];
 const cases=practiceCases(base,'asthma',gb,[],undefined,tags);
 assert.deepEqual(cases.map(c=>c.id),['core','asthma-school-personal-plan-uk-v1','asthma-pitch-no-reliever-uk-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.tap.o[0]!,/own reliever as directed by their plan/);
 assert.match(cases[1]!.card.sc.q,/getting worse before reaching/);
 assert.match(cases[1]!.card.sc.o[0]!,/call 999 immediately/);
 assert.match(cases[2]!.card.tap.q,/do not have their reliever/);
 assert.match(cases[2]!.card.tap.o[0]!,/call 999 straight away/);
 assert.match(cases[2]!.card.sc.o[0]!,/give the exact pitch and access route/);
 assert.equal(practiceCases(base,'asthma','France',[],undefined,tags).length,1);
 assert.equal(practiceCases(base,'asthma',gb,[emptyContext('land')]).length,1);
});
test('anaphylaxis practice uses only explicitly available prescribed devices and the correct alert route',()=>{
 const base=CLINICAL_DRAFT.allergy![0]!;
 const tags=['Schools or nurseries','In the air'];
 const cases=practiceCases(base,'allergy',gb,[],undefined,tags);
 assert.deepEqual(cases.map(c=>c.id),['core','anaphylaxis-school-own-device-uk-v1','anaphylaxis-flight-own-device-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.tap.o[0]!,/own injector promptly.*call 999/);
 assert.match(cases[1]!.card.sc.q,/Five minutes.*second prescribed injector is available/);
 assert.match(cases[1]!.card.sc.o[0]!,/second dose/);
 assert.match(cases[2]!.card.tap.o[0]!,/their injector promptly.*alert cabin crew/);
 assert.match(cases[2]!.card.sc.o[0]!,/whether a second prescribed injector is available/);
 assert.doesNotMatch(JSON.stringify(cases[2]),/\b999\b|call handler/);
 assert.equal(practiceCases(base,'allergy','France',[],undefined,['Schools or nurseries']).length,1);
 assert.equal(practiceCases(base,'allergy',gb,[emptyContext('land')]).length,1);
});
test('seizure variants separate the known first seizure from unknown usual duration',()=>{
 const base=CLINICAL_DRAFT.seizures![0]!;
 const tags=['Schools or nurseries','Shops or public places'];
 const cases=practiceCases(base,'seizures',gb,[],undefined,tags);
 assert.deepEqual(cases.map(c=>c.id),['core','seizure-school-timing-uk-v1','seizure-station-first-uk-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.sc.q,/six minutes.*do not know how long/);
 assert.match(cases[1]!.card.sc.o[0]!,/call 999 now/);
 assert.match(cases[1]!.card.x!.q,/breathing normally/);
 assert.match(cases[2]!.card.tap.o[0]!,/call 999 immediately/);
 assert.match(cases[2]!.card.x!.o[0]!,/Start CPR/);
 assert.equal(practiceCases(base,'seizures','France',[],undefined,tags).length,1);
});
test('stroke cases distinguish last known well from observed onset and keep escalation after improvement',()=>{
 const base=CLINICAL_DRAFT['heart-stroke']![1]!;
 const cases=practiceCases(base,'heart-stroke',gb,[emptyContext('home')],undefined,['Office or desk work']);
 assert.deepEqual(cases.map(c=>c.id),['core','stroke-office-last-known-well-uk-v1','stroke-home-improving-uk-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.sc.o[0]!,/last known well at 10:05.*first noticed at 10:20/);
 assert.match(cases[2]!.card.tap.o[0]!,/started at 08:15/);
 assert.match(cases[2]!.card.sc.o[0]!,/still need urgent assessment/);
 assert.equal(practiceCases(base,'heart-stroke','France',[emptyContext('home')],undefined,['Office or desk work']).length,1);
});
test('heart attack cases use the authored venue route and do not assume medicines',()=>{
 const base=CLINICAL_DRAFT['heart-stroke']![0]!;
 const tags=['In the air','Healthcare or care homes'];
 const cases=practiceCases(base,'heart-stroke',gb,[],undefined,tags);
 assert.deepEqual(cases.map(c=>c.id),['core','heart-attack-flight-crew-v1','heart-attack-care-home-visitor-uk-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.tap.o[0]!,/alert cabin crew immediately/);
 assert.doesNotMatch(JSON.stringify(cases[1]),/\b999\b|call handler/);
 assert.match(cases[2]!.card.tap.o[0]!,/staff member to call 999 immediately/);
 assert.match(cases[2]!.card.sc.o[0]!,/update the call handler/);
 assert.equal(practiceCases(base,'heart-stroke','France',[],undefined,['Healthcare or care homes']).length,1);
});
test('electrical injury cases distinguish confirmed safe access from a dark display',()=>{
 const base=CLINICAL_DRAFT.electric![0]!;
 const tags=['Building sites or workshops','Factories or warehouses'];
 const cases=practiceCases(base,'electric',gb,[],undefined,tags);
 assert.deepEqual(cases.map(c=>c.id),['core','electrical-workshop-isolated-uk-v1','electrical-warehouse-unconfirmed-uk-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.tap.q,/confirmed the supply is securely isolated/);
 assert.match(cases[1]!.card.tap.o[0]!,/Check response and breathing/);
 assert.match(cases[2]!.card.tap.o[0]!,/Keep back.*call 999/);
 assert.match(cases[2]!.card.sc.o[0]!,/Stay back until/);
 assert.equal(practiceCases(base,'electric','France',[],undefined,tags).length,1);
});
test('hypoglycaemia variants require safe swallowing before oral sugar',()=>{
 const base=CLINICAL_DRAFT.diabetic![0]!;
 const cases=practiceCases(base,'diabetic',gb,[emptyContext('home')],undefined,['Healthcare or care homes']);
 assert.deepEqual(cases.map(c=>c.id),['core','hypo-home-safe-swallow-uk-v1','hypo-care-home-no-swallow-uk-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.tap.q,/can swallow safely/);
 assert.match(cases[1]!.card.sc.o[0]!,/repeat fast-acting sugar and recheck/);
 assert.match(cases[2]!.card.tap.q,/No glucagon is available/);
 assert.match(cases[2]!.card.tap.o[0]!,/Give nothing by mouth.*call 999/);
 assert.match(cases[2]!.card.sc.o[0]!,/recovery position.*checking breathing/);
 assert.equal(practiceCases(base,'diabetic','France',[emptyContext('home')],undefined,['Healthcare or care homes']).length,1);
});
test('fracture and ankle cases distinguish emergency from urgent advice without changing core',()=>{
 const base=CLINICAL_DRAFT.fractures![0]!;
 const tags=['Sport, gyms or events'];
 const cases=practiceCases(base,'fractures',gb,[emptyContext('home')],undefined,tags);
 assert.deepEqual(cases.map(c=>c.id),['core','fracture-pitch-bent-leg-uk-v1','ankle-home-urgent-advice-uk-v1']);
 assert.equal(cases[0]!.card,base);
 assert.match(cases[1]!.card.tap.o[0]!,/call 999.*keep the player still/);
 assert.match(cases[1]!.card.sc.o[0]!,/padding.*without moving/);
 assert.match(cases[2]!.card.tap.o[0]!,/Keep weight off.*111/);
 assert.equal(practiceCases(base,'fractures','France',[emptyContext('home')],undefined,tags).length,1);
});
test('shock and head/spine cases retain core, use independent recall IDs and UK scope',()=>{
 for(const [mod,tags,ids,needs] of [
  ['shock',['Kitchens or hospitality','Shops or public places'],['shock-kitchen-ongoing-bleed-uk-v1','shock-shop-controlled-bleed-uk-v1'],[/999.*direct pressure/,/999.*suspected shock/]],
  ['head-spine',['Building sites or workshops','Sport, gyms or events'],['spine-workshop-fall-uk-v1','head-sport-drowsy-uk-v1'],[/999.*stay still/,/999.*difficulty staying awake/]],
 ] as const){
  const base=CLINICAL_DRAFT[mod]![0]!;
  const cases=practiceCases(base,mod,gb,[],undefined,tags);
  assert.deepEqual(cases.map(c=>c.id),['core',...ids]);
  assert.equal(cases[0]!.card,base);
  assert.match(cases[1]!.card.tap.o[0]!,needs[0]);
  assert.match(cases[2]!.card.tap.o[0]!,needs[1]);
  assert.equal(practiceCases(base,mod,'France',[],undefined,tags).length,1);
 }
});
test('heat/cold and chemical cases encode access and make no kit or call-route inference',()=>{
 const heat=CLINICAL_DRAFT['heat-cold']![0]!;
 const poison=CLINICAL_DRAFT.poisoning![0]!;
 const coldContext={...emptyContext('remote-land'),channels:{phone:'available' as const}};
 const hs=practiceCases(heat,'heat-cold',gb,[coldContext],undefined,['Kitchens or hospitality']);
 assert.deepEqual(hs.map(c=>c.id),['core','heat-kitchen-confusion-uk-v1','cold-trail-shelter-phone-uk-v1']);
 assert.equal(practiceCases(heat,'heat-cold',gb,[emptyContext('remote-land')]).length,1);
 assert.match(hs[1]!.card.tap.o[0]!,/call 999 and start cooling/);
 assert.match(hs[2]!.card.sc.o[0]!,/dry insulation/);
 const cs=practiceCases(poison,'poisoning',gb,[emptyContext('home')],undefined,['Factories or warehouses']);
 assert.deepEqual(cs.map(c=>c.id),['core','poison-home-cleaner-uk-v1','chemical-eye-workplace-water-uk-v1']);
 assert.match(cs[1]!.card.tap.o[0]!,/Call 999.*nothing to eat or drink/);
 assert.match(cs[2]!.card.sc.o[0]!,/at least 20 minutes/);
 assert.equal(practiceCases(poison,'poisoning','France',[emptyContext('home')],undefined,['Factories or warehouses']).length,1);
});
test('drowning and compressions cases distinguish shore safety, CPR, and local scope',()=>{
 const wet=CLINICAL_DRAFT.drowning![0]!;
 const tags=['On or near water','Sport, gyms or events'];
 const ws=practiceCases(wet,'drowning',gb,[],undefined,tags);
 assert.deepEqual(ws.map(c=>c.id),['core','drowning-coast-shore-flotation-uk-v1','drowning-pool-post-rescue-uk-v1']);
 assert.equal(ws[0]!.card,wet);
 assert.match(ws[1]!.card.tap.o[0]!,/Coastguard.*stay on shore/);
 assert.match(ws[2]!.card.tap.o[0]!,/five initial rescue breaths/);
 assert.match(ws[2]!.card.sc.o[0]!,/Dry the chest quickly/);
 assert.equal(practiceCases(wet,'drowning','France',[],undefined,tags).length,1);
 const cpr=CLINICAL_DRAFT['cpr-adult']![1]!;
 const ps=practiceCases(cpr,'cpr-adult',gb,[emptyContext('home')],undefined,tags);
 assert.deepEqual(ps.map(c=>c.id),['core','adult-cpr-gym-recoil-uk-v1','adult-cpr-home-bed-uk-v1']);
 assert.match(ps[1]!.card.sc.o[0]!,/chest rises fully/);
 assert.match(ps[2]!.card.tap.o[0]!,/Start chest compressions on the bed/);
});
test('browse offers locale-eligible cases before preferences, and ranks matches first',()=>{
 const base=CLINICAL_DRAFT.diabetic![0]!;
 const ids=['hypo-home-safe-swallow-uk-v1','hypo-care-home-no-swallow-uk-v1'];
 assert.deepEqual(browsablePracticeCases(base,'diabetic',gb,[]).map(c=>c.id),ids);
 assert.deepEqual(browsablePracticeCases(base,'diabetic',gb,[],['Healthcare or care homes']).map(c=>c.id),[...ids].reverse());
 assert.equal(browsablePracticeCases(base,'diabetic','France',[]).length,0);
});
