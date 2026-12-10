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
