import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EMPTY_INVITE, REVIEW_INVITE_KEY, considerReviewInvite } from '../src/review-invite.ts';
import { REVIEW_DAY as DAY } from '../src/retention.ts';
import { parseSnapshot } from '../src/device-profile.ts';
const now = Date.parse('2026-12-10T22:00:00Z');
const completed = ['cpr-adult','choking','recovery'];
const notExpected = () => { throw Error('Ineligible visits must not roll.'); };
test('three unique course modules required and due review always takes precedence', () => {
  for (const [modules, due] of [[[],false], [[completed[0],completed[0],completed[1]],false],[completed,true]] as const) {
    assert.deepEqual(considerReviewInvite(modules,due,EMPTY_INVITE,now,notExpected),{state:EMPTY_INVITE,show:false});
  }
});
test('random invitation uses one daily draw, with at least three days between appearances', () => {
  const miss = considerReviewInvite(completed,false,EMPTY_INVITE,now,()=>.5);
  assert.deepEqual(miss,{state:{checkedAt:now,shownAt:0},show:false});
  assert.equal(considerReviewInvite(completed,false,miss.state,now+DAY-1,notExpected).show,false);
  const win = considerReviewInvite(completed,false,miss.state,now+DAY,()=>.1);
  assert.equal(win.show,true);
  assert.equal(considerReviewInvite(completed,false,win.state,now+4*DAY-1,notExpected).show,false);
  assert.equal(considerReviewInvite(completed,false,win.state,now+4*DAY,()=>.1).show,true);
});
test('device backups preserve a valid cooldown and reject impossible values', () => {
  const snapshot = (checkedAt:number,shownAt:number) => ({schema:1,createdAt:new Date(now).toISOString(),profile:{[REVIEW_INVITE_KEY]:{checkedAt,shownAt}}});
  assert.doesNotThrow(()=>parseSnapshot(snapshot(now,now-DAY)));
  assert.throws(()=>parseSnapshot(snapshot(now,now+DAY)));
});
