import {test} from 'node:test';import assert from 'node:assert/strict';
import {CLINICAL_DRAFT} from '../src/clinical.ts';import {contextCard,practiceCases,contextCase,contextCatalogue} from '../src/context-catalog.ts';import {emptyContext} from '../src/training-context.ts';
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
