import {test} from 'node:test';
import assert from 'node:assert/strict';
import {CLINICAL_DRAFT as native} from '../src/clinical.ts';
import {practiceCases as nativeCases} from '../src/context-catalog.ts';
import {practiceCases as webCases} from '../walkthrough/src/context-catalog.ts';
import {emptyContext,validTrainingContexts,type TrainingContexts} from '../src/training-context.ts';
const base=native.bleeding![0]!;
const gb='United Kingdom';
const reasons=(saved:TrainingContexts,fn:typeof nativeCases)=>fn(base,'bleeding',gb,saved).map(c=>c.id);
test('equipment preferences stay in their setting and only select authored practice',()=>{
 const land={...emptyContext('land'),equipment:{'standard-dressing':'available','haemostatic-dressing':'unavailable'}} as const;
 const home={...emptyContext('home'),equipment:{'standard-dressing':'unavailable','haemostatic-dressing':'unknown'}} as const;
 const full={...home,equipment:{...home.equipment,'haemostatic-dressing':'unavailable'}} as const;
 for(const fn of [nativeCases,webCases]){
  assert.ok(validTrainingContexts([home,land]));
  assert.deepEqual(reasons([home,land],fn),['core']);
  assert.deepEqual(reasons([full,land],fn),['core','bleed-home-no-kit-first-v1']);
  assert.equal(fn(base,'bleeding',gb,[full,land])[0]!.card,base);
  assert.deepEqual(reasons([land],fn),['core']);
 }
});
