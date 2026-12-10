import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { courseProgress } from '../src/course-progress.ts';

const keys = (m: { questions: string[] }) => m.questions;
const core = { id: 'core', questions: ['a','b','c','d'] };
const next = { id: 'new', questions: ['e','f'] };

test('catalog expansion recalculates the same answers against the expanded course', () => {
  const stored = { a: true, b: '2026-12-10T00:00:00Z', c: true, d: true };
  assert.deepEqual(courseProgress([core],keys,stored).course,{ done:4,total:4,percent:100 });
  const expanded = courseProgress([core,next],keys,stored);
  assert.deepEqual(expanded.course,{ done:4,total:6,percent:67 });
  assert.equal(expanded.byModule.get('core')?.percent,100);
  assert.equal(expanded.byModule.get('new')?.percent,0);
  assert.equal(courseProgress([core,next],keys,{...stored,e:true,f:true}).course.percent,100);
});

test('nearly complete is not 100%; empty or removed questions cannot inflate totals', () => {
  const questions = Array.from({length:251},(_,i)=>`q${i}`);
  const answers = Object.fromEntries(questions.slice(1).map(k=>[k,true]));
  const near = courseProgress([{id:'long',questions}],keys,{...answers,archived:true});
  assert.deepEqual(near.course,{done:250,total:251,percent:99});
  assert.equal(near.byModule.get('long')?.percent,99);
  const empty = courseProgress([{id:'empty',questions:[]}],keys,answers);
  assert.deepEqual(empty.course,{done:0,total:0,percent:0});
  assert.equal(courseProgress([{id:'repeat',questions:['a','a','b']}],keys,{a:true}).course.percent,50);
});

test('walkthrough and native use the same course progress logic', () => {
  assert.equal(...['../src/course-progress.ts','../walkthrough/src/course-progress.ts'].map(p=>readFileSync(new URL(p,import.meta.url),'utf8')) as [string,string]);
});
