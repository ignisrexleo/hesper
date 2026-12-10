import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CLINICAL_DRAFT } from '../src/clinical.ts';
import { MODULES } from '../src/cards.ts';
import { practiceText } from '../src/practice-locale.ts';

test('each module has an opening step and the reported recovery step localizes without losing its subject',()=>{
  for(const m of MODULES) assert.ok(CLINICAL_DRAFT[m.id]?.[0]?.steps[0],m.id);
  const first=CLINICAL_DRAFT.recovery![0]!.steps[0]!;
  assert.match(first,/^If you find someone who does not respond/);
  assert.match(practiceText(first,''),/call emergency services on speaker/);
  assert.match(practiceText(first,'United Kingdom'),/call 999 on speaker/);
});

test('art stays matched to revised recovery and choking step text',()=>{
  const map=readFileSync(new URL('../src/lesson-art.ts',import.meta.url),'utf-8');
  for(const id of ['recovery','choking']){
    const opener=CLINICAL_DRAFT[id]![0]!;
    assert.ok(map.includes(`[${opener.n},'${opener.steps[0]}'`),id);
  }
});

test('the shuffled quiz stems supply their own actor and action context',()=>{
  for(const [id,n,k,lead] of [
    ['cpr-adult',1,'tap','an adult who has collapsed'],
    ['cpr-child',4,'tap','A child is unresponsive'],
    ['choking-baby',7,'tap','A choking baby'],
    ['seizures',14,'x','A person’s seizure stops'],
    ['allergy',17,'sc','for anaphylaxis'],
  ] as const) assert.ok(CLINICAL_DRAFT[id]?.find(c=>c.n===n)?.[k]?.q.includes(lead),`${id}/${k}`);
});

test('generic emergency-service prose stays capitalized at the start of a sentence',()=>{
  assert.equal(practiceText('999 has been called.',''),'Emergency services have been called.');
  assert.equal(practiceText('Stay with the person. 999 is on the line.',''),'Stay with the person. Emergency services are on the line.');
  assert.equal(practiceText('Call 999 now.',''),'Call emergency services now.');
});
