import {test} from 'node:test';
import assert from 'node:assert/strict';
import contacts from '../walkthrough/src/dispatch.json' with {type:'json'};
import territories from '../walkthrough/src/territories.json' with {type:'json'};
import {lessonEmergencyNumber,localDispatchCopy} from '../walkthrough/src/lesson-dispatch.ts';
import {practiceQuestion} from '../walkthrough/src/practice-locale.ts';

test('entire place picker uses only the applicable sourced country-level number or safe fallback',()=>{
  for(const code of new Set([...territories.map(row=>row.code), ...Object.keys(contacts), '', 'CA', 'ZZ'])){
    const row=(contacts as Record<string,{number?:string;note?:string;heading?:string;source:string}|undefined>)[code];
    const expected = code==='GB' ? '999' : row?.source && !row.note && !row.heading && /^\d{2,5}$/.test(row.number??'') ? row.number : undefined;
    assert.equal(lessonEmergencyNumber(code),expected,code);
    const q=practiceQuestion({q:'Someone has called 911.',o:['Call 911 and bring an AED','Wait'],a:0,why:'Call 999 immediately.'},'US',code);
    assert.deepEqual(q,{q:`Someone has called ${expected??'the local emergency number'}.`,o:[`Call ${expected??'the local emergency number'} and bring an AED`,'Wait'],a:0,why:`Call ${expected??'the local emergency number'} immediately.`},code);
  }
  assert.equal(lessonEmergencyNumber('IN'),'112');
  assert.equal(lessonEmergencyNumber('AU'),'000');
  assert.equal(lessonEmergencyNumber('JP'),'119');
  assert.equal(lessonEmergencyNumber('CA'),undefined);
  assert.equal(lessonEmergencyNumber('AF'),undefined);
});
test('specialist and numberless wording preserves the type of help',()=>{
  assert.equal(localDispatchCopy('Call US Poison Control at 1-800-222-1222.','IN'),'Call a local poison information service.');
  assert.equal(localDispatchCopy('Call US Poison Control at 1-800-222-1222.','US'),'Call US Poison Control at 1-800-222-1222.');
  assert.equal(localDispatchCopy('Call NHS 111 for advice.','AU'),'Call a local urgent medical advice service for advice.');
  assert.equal(localDispatchCopy('Call NHS 111 for advice.','GB'),'Call NHS 111 for advice.');
  assert.equal(localDispatchCopy('999 has been called. 999 is on speaker.','CA'),'Emergency services have been called. The emergency call is on speaker.');
  assert.equal(localDispatchCopy('Use VHF Channel 16 for distress. Cool for 20 minutes.','IN'),'Use VHF Channel 16 for distress. Cool for 20 minutes.');
});
