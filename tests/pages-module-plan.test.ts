import {test} from 'node:test';
import assert from 'node:assert/strict';
import {courseProgress} from '../walkthrough/src/course-progress.ts';
import {lessonCopy,practiceQuestion} from '../walkthrough/src/practice-locale.ts';
import {answerKey,moduleAnswerKeys,moduleItems,nextPartIndex,moduleParts,partKey} from '../walkthrough/src/module-plan.ts';
import {CORE_CASE} from '../walkthrough/src/context-catalog.ts';
import type {Card} from '../walkthrough/src/cards.ts';

const heat = {n:21,title:'Heat and cold',steps:['A step']} as Card;
const core = [{...heat}, {...heat,n:71,title:'Frostbite'}, {...heat,n:72,title:'Heat and cold: babies and older adults'}].map(c=>({...c,tap:{q:'Pick',o:['A'],a:0,why:'Because'},sc:{q:'Try',o:['B'],a:0,why:'Because'}}));
const plan = (country:string,tags:string[]) => moduleParts(core,'heat-cold',country,[],tags);
const warehouse = 'Heat stroke in a warehouse';
test('module plan keeps all core first, appends only matching eligible cases, and shares exact overview order with training',()=>{
 const found=plan('US',['Factories or warehouses']);
 assert.deepEqual(found.map(x=>x.card.title),[...core.map(c=>c.title),warehouse]);
 assert.equal(found.filter(x=>x.id===CORE_CASE).length,3);
 assert.deepEqual(plan('US',[]).map(x=>x.card.title),core.map(c=>c.title));
 assert(!plan('United Kingdom',['Factories or warehouses']).some(x=>x.card.title===warehouse));
 assert(plan('United Kingdom',['Kitchens or hospitality']).length>3);
 assert.deepEqual([...new Set(moduleItems(found).map(x=>partKey(x.part)))],found.map(partKey));
});
test('core saved keys stay valid, each matched decision adds independent module coverage, and old answers are not erased',()=>{
 const module={id:'heat-cold'};
 const parts=plan('US',['Factories or warehouses']);
 const coreKeys=moduleAnswerKeys('edition',plan('US',[]));
 const all=moduleAnswerKeys('edition',parts);
 assert.equal(answerKey('edition',parts[0]!,'tap'),'edition:21-tap');
 assert.equal(new Set(all).size,all.length);
 const old=Object.fromEntries(coreKeys.map(k=>[k,true]));
 assert.equal(courseProgress([module],()=>all,old).course.done,coreKeys.length);
 assert(courseProgress([module],()=>all,old).course.percent<100);
 assert.equal(courseProgress([module],()=>coreKeys,old).course.percent,100);
 assert.equal(courseProgress([module],()=>all,Object.fromEntries(all.map(k=>[k,true]))).course.percent,100);
});
test('narrator regions drop without changing emergency routing or answers',()=>{
 assert.equal(lessonCopy('At a US warehouse, ask a coworker to call 911.'),'At a warehouse, ask a coworker to call 911.');
 assert.equal(lessonCopy('At home in England, call NHS 111.'),'At home, call NHS 111.');
 assert.equal(lessonCopy('Call US Poison Control.'),'Call US Poison Control.');
 const q=practiceQuestion({q:'At a UK school, what next?',o:['Call 999','Wait'],a:0,why:'Call 999.'},'United Kingdom');
 assert.deepEqual(q,{q:'At a school, what next?',o:['Call 999','Wait'],a:0,why:'Call 999.'});
});

test('part transitions use authored part order and never fire within a part or on retries',()=>{
 const parts=plan('US',['Factories or warehouses']);
 const items=moduleItems(parts);
 assert.deepEqual(items.flatMap((_,pos)=>{const n=nextPartIndex(parts,items,pos);return n===undefined?[]:[n];}),[1,2,3]);
 assert.equal(nextPartIndex(parts,items,-1),undefined);
 assert.equal(nextPartIndex(parts,items,items.length-1),undefined);
 assert.equal(nextPartIndex(parts,items,items.length),undefined);
 const onePart=parts.slice(0,1), onePlan=moduleItems(onePart);
 assert(onePlan.every((_,pos)=>nextPartIndex(onePart,onePlan,pos)===undefined));
});

test('native standard training uses authored card boundaries without counting a retry or a standalone case', async()=>{
 const {sessionPlan,nextTrainingPartIndex}=await import('../src/session-plan.ts');
 const original=sessionPlan(core);
 assert.deepEqual(original.flatMap((_,pos)=>{const i=nextTrainingPartIndex(core,original,pos);return i===undefined?[]:[i];}),[1,2]);
 assert.equal(nextTrainingPartIndex(core,[...original,...original],original.length-1,original.length),undefined);
 for(let run=0;run<core.length;run++){
  const scenario=sessionPlan(core,run);
  assert.deepEqual(scenario.flatMap((_,pos)=>{const i=nextTrainingPartIndex(core,scenario,pos);return i===undefined?[]:[i];}),[1,2]);
 }
 assert(sessionPlan([core[0]!]).every((_,pos,items)=>nextTrainingPartIndex([core[0]!],items,pos)===undefined));
});
