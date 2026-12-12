import assert from 'node:assert/strict';
import {test} from 'node:test';
import {regionalCards} from '../walkthrough/src/regional-training.ts';

test('both Pets editions teach immediate cooling and prompt vet contact without a fixed wait',()=>{
 for (const country of ['United Kingdom','US']) {
  const lesson=regionalCards('pets',country).find(card=>card.n===67)!;
  assert.match(lesson.steps[1],/start cooling the body right away/);
  assert.match(lesson.steps[2],/As soon as cooling is underway, call the vet.*urgent transport/);
  assert.match(lesson.sc.why,/As soon as cooling is underway, call the vet.*urgent transport/);
  assert.match(lesson.x!.o[lesson.x!.a],/Call the vet.*urgent transport, even if he looks better/);
  assert.doesNotMatch(JSON.stringify(lesson),/15 minutes|pat them dry/i);
 }
});
