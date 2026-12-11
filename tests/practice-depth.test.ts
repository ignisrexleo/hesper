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
