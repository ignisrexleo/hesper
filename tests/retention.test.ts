import { test } from 'node:test';
import assert from 'node:assert/strict';
import { REVIEW_DAY as D, RETENTION_KEY, type ReviewHistory, retentionKey, recordExposure, recordDelayedAnswer, reviewDue, delayedTotals, validReviewHistory } from '../src/retention.ts';
import { parseSnapshot } from '../src/device-profile.ts';
const now = Date.parse('2026-12-10T22:00:00Z');
const core = retentionKey('uk-draft-v1','United Kingdom','cpr-adult',1,'sc');
const prompt = { key:core,moduleId:'cpr-adult',priority:true };
test('same-day practice never counts; earliest due is 24 hours after last answer',()=>{
 let h=recordExposure({},core,now);
 assert.deepEqual(reviewDue([prompt],h,now+D-1),[]);
 assert.equal(recordDelayedAnswer(h,core,true,now+D-1),h);
 assert.deepEqual(reviewDue([prompt],h,now+D),[prompt]);
 h=recordExposure(h,core,now+D);
 assert.deepEqual(reviewDue([prompt],h,now+D),[]);
 assert.deepEqual(delayedTotals([prompt],h),{attempts:0,correct:0});
});
test('a correct delayed first answer lengthens interval; a miss resets it; quick retries cannot inflate recall',()=>{
 let h=recordExposure({},core,now);
 h=recordDelayedAnswer(h,core,true,now+D);
 assert.equal(h[core].due,now+4*D);
 assert.equal(recordDelayedAnswer(h,core,true,now+D+10),h);
 h=recordDelayedAnswer(h,core,false,now+4*D);
 assert.equal(h[core].due,now+5*D);
 assert.equal(recordDelayedAnswer(h,core,true,now+4*D+10),h);
 assert.deepEqual(delayedTotals([prompt,prompt],h),{attempts:2,correct:1});
});
test('prioritise high-stakes and mix topics; never borrow metrics from a different variant, locale or curriculum',()=>{
 const variants=[prompt,{...prompt,key:'second'},{key:'bleed',moduleId:'bleeding',priority:true},{key:'shock',moduleId:'shock',priority:false}];
 let h:ReviewHistory={}; for(const p of variants)h=recordExposure(h,p.key,now);
 assert.deepEqual(reviewDue(variants,h,now+D,3).map(p=>p.moduleId),['bleeding','cpr-adult','shock']);
 const other={...prompt,key:retentionKey('uk-draft-v1','United Kingdom','cpr-adult',1,'sc','airliner')};
 assert.deepEqual(reviewDue([other],h,now+D),[]);
 assert.deepEqual(delayedTotals([other],h),{attempts:0,correct:0});
});
test('backups accept valid history and reject impossible scores or timestamps',()=>{
 const h=recordDelayedAnswer(recordExposure({},core,now),core,true,now+D);
 const base={schema:1,createdAt:new Date(now).toISOString()};
 assert(validReviewHistory(h));
 assert.doesNotThrow(()=>parseSnapshot({...base,profile:{[RETENTION_KEY]:h}}));
 assert.throws(()=>parseSnapshot({...base,profile:{[RETENTION_KEY]:{[core]:{...h[core],correct:4}}}}));
 assert.throws(()=>parseSnapshot({...base,profile:{[RETENTION_KEY]:{[core]:{...h[core],due:1}}}}));
});
