import {test} from 'node:test';
import assert from 'node:assert/strict';
import {orderReviewCards} from '../src/session-plan.ts';
import {CARDS} from '../src/cards.ts';
test('results prioritise missed topics without duplicating or mutating steps; perfect returns all in original order',()=>{
 const base=CARDS.slice(0,3);const ids=base.map(c=>c.n);
 assert.deepEqual(orderReviewCards(base,[]),base);
 assert.deepEqual(orderReviewCards(base,[ids[2],ids[2],ids[0]]),[base[0],base[2],base[1]]);
 assert.deepEqual(base.map(c=>c.n),ids);
});
