import {test} from 'node:test';import assert from 'node:assert/strict';
import {CLINICAL_DRAFT} from '../src/clinical.ts';import {contextCard,contextCase,contextCatalogue} from '../src/context-catalog.ts';import {emptyContext} from '../src/training-context.ts';
const [first,next]=CLINICAL_DRAFT.bleeding!; const gb='United Kingdom';
const id=(geo:string,...contexts:Parameters<typeof contextCase>[3])=>contextCase(first,'bleeding',geo,contexts)?.id;
test('seven distinct sourced variants preserve question shape and context boundaries',()=>{
 assert.equal(contextCatalogue.length,7);for(const c of contextCatalogue){assert.equal(typeof c.content.x,'undefined'===typeof (c.card===8?first:next).x?'undefined':'object');for(const q of [c.content.tap,c.content.sc,c.content.x].filter(Boolean)){assert.equal(q?.o.length,3);assert.equal(q?.a,0);}}
 assert.equal(id(gb,emptyContext('home')),undefined);
 const home={...emptyContext('home'),equipment:{'commercial-tourniquet':'unavailable' as const}};
 assert.equal(id('',home),'bleed-home-no-kit-first-v1');assert.equal(contextCase(next,'bleeding',gb,[home])?.id,'bleed-home-no-kit-controlled-v1');
 assert.match(contextCard(first,'bleeding','',[home]).sc.o[0],/direct pressure/);
 assert.equal(id('',emptyContext('airliner-passenger')),'bleed-cabin-passenger-v1');
 const boat={...emptyContext('vessel-operator'),channels:{'marine-radio':'available' as const}};
 assert.equal(id(gb,boat),'bleed-vessel-operator-uk-v1');assert.equal(id('JP',boat),undefined);assert.equal(id(gb,emptyContext('vessel-operator')),undefined);
 const remote={...emptyContext('remote-land'),channels:{phone:'unavailable' as const,'remote-plan':'available' as const}};
 assert.equal(id(gb,remote),'bleed-remote-plan-v1');assert.equal(contextCase(first,'bleeding',gb,[home],emptyContext('land')),undefined);
});
