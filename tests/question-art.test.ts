import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { matchFeedbackArt } from '../src/question-art-registry.ts';

const art = { src:'approved.jpg',alt:'Clinically relevant test image' };
const matches = [{ stem:'Exact question',correct:'Correct action',feedback:'Full feedback',art }];
const q = { q:matches[0].stem,o:['Correct action','Distractor'],a:0,why:matches[0].feedback };
test('feedback art follows the correct answer through option rotation, but never crosses changed content',()=>{
 assert.deepEqual(matchFeedbackArt(matches,q),art);
 assert.deepEqual(matchFeedbackArt(matches,{...q,o:[...q.o].reverse(),a:1}),art);
 assert.equal(matchFeedbackArt(matches,{...q,q:'A new setting'}),undefined);
 assert.equal(matchFeedbackArt(matches,{...q,a:1}),undefined);
 assert.equal(matchFeedbackArt(matches,{...q,why:'A different reason'}),undefined);
});
test('both clients have identical art matching and approved art entries',()=>{
 for(const file of ['question-art-registry.ts','question-art.ts'])
   assert.equal(readFileSync(new URL(`../src/${file}`,import.meta.url),'utf8'),readFileSync(new URL(`../walkthrough/src/${file}`,import.meta.url),'utf8'));
});
