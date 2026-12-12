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
test('web keeps the same exact-match rule and carries every native feedback binding',()=>{
 const read=(tree:string,file:string)=>readFileSync(new URL(`../${tree}/${file}`,import.meta.url),'utf8');
 assert.equal(read('src','question-art-registry.ts'),read('walkthrough/src','question-art-registry.ts').replace(' high?: string;', ''));
 const identity=(source:string)=>[...source.matchAll(/stem: (.*),\n\s*correct: (.*),\n\s*feedback: (.*),/g)].map(([,stem,correct,feedback])=>JSON.stringify([stem,correct,feedback]));
 const native=identity(read('src','question-art.ts')), web=new Set(identity(read('walkthrough/src','question-art.ts')));
 assert.ok(native.length>35);
 for(const key of native)assert.ok(web.has(key),key);
 for(const source of [read('src','question-art.ts'),read('walkthrough/src','question-art.ts'),read('src','lesson-art.ts'),read('walkthrough/src','lesson-art.ts')]) assert.doesNotMatch(source,/infantChestThrusts|infant-chest-thrusts/);
});
