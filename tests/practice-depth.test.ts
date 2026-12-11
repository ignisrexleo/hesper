import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRAFT} from '../src/clinical.ts';
import {practiceCheckFor} from '../src/practice-depth.ts';
import {cardDecisions,questionFor,sessionPlan} from '../src/session-plan.ts';
test('diabetes has a third related practice decision without a new core scoring key',()=>{
 const cards=CLINICAL_DRAFT.diabetic!;
 const before=cardDecisions(cards[0]!);
 const additional=practiceCheckFor('diabetic');
 const decisions=sessionPlan(cards,undefined,additional).filter(item=>item.kind!=='step');
 assert.equal(decisions.length,3);
 assert.deepEqual(decisions.slice(0,2),before);
 assert.match(questionFor(decisions[2]!).o[0]!,/repeat the fast-acting sugar and recheck/);
 assert.equal(cardDecisions(cards[0]!).length,2);
});
test('priority lessons use distinct, practice-only decisions and leave existing core question counts intact',()=>{
 for(const [id,why] of [['cpr-child',/child mode/],['asthma',/personal plan/],['allergy',/second auto-injector/],['drowning',/Stay on shore/]] as const){
  const cards=CLINICAL_DRAFT[id]!;
  const practice=practiceCheckFor(id)!;
  const plan=sessionPlan(cards,undefined,practice).filter(item=>item.kind!=='step');
  assert.equal(plan.length,3);
  assert.deepEqual(plan.slice(0,2),cardDecisions(cards[0]!));
  assert.match(questionFor(plan[2]!).o[0]!,why);
 }
});
test('every current module offers at least three decisions on the default Train path without moving core keys',()=>{
 const uniqueIds=new Set<string>();
 let coreCount=0;
 for(const [mod,cards] of Object.entries(CLINICAL_DRAFT)){
  const core=cards!.flatMap(cardDecisions);
  const extra=practiceCheckFor(mod);
  const plan=sessionPlan(cards!,undefined,extra).filter(item=>item.kind!=='step');
  assert.ok(plan.length>=3,mod);
  assert.deepEqual(plan.filter(d=>!d.practice),core);
  if(extra){assert.ok(!uniqueIds.has(extra.id));uniqueIds.add(extra.id);assert.equal(extra.prompt.o.length,3);}
  coreCount+=core.length;
 }
 assert.equal(uniqueIds.size,14);
 assert.equal(coreCount,49);
});
