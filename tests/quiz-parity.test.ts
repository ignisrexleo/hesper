import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync,readdirSync} from 'node:fs';

// Standing rule (Agni, 13 Dec 2026): before selection, every scored option must
// carry equal at-a-glance weight - same card height within a question, same
// type, spacing and neutral styling, and no length or detail cue to the answer.

const QRE=/\bq\('((?:[^'\\]|\\.)*)','((?:[^'\\]|\\.)*)','((?:[^'\\]|\\.)*)','((?:[^'\\]|\\.)*)','((?:[^'\\]|\\.)*)'\)/g;
const words=(s:string)=>s.split(/\s+/).length;
function* questions(root:string){
  const files=[...readdirSync(root).filter(f=>f.endsWith('-training.ts')).map(f=>root+'/'+f),root+'/clinical.ts'];
  for(const f of files){let m;const s=readFileSync(f,'utf8');
    while((m=QRE.exec(s)))yield{file:f,correct:m[2]!,d1:m[3]!,d2:m[4]!};}
}

test('every scored option render path uses the shared equal-height options wrapper',()=>{
  for(const f of ['walkthrough/src/App.tsx','walkthrough/src/RapidFire.tsx','walkthrough/src/ReviewSession.tsx','walkthrough/src/ScenarioRuns.tsx','src/App.tsx','src/RapidFire.tsx','src/ReviewSession.tsx','src/ScenarioRuns.tsx']){
    const s=readFileSync(f,'utf8');
    assert.ok(s.includes('hs-options'),`${f} renders options outside the .hs-options wrapper`);
    assert.ok(!/q\.o\.map/.test(s.replace(/<div className="hs-options"[^>]*>\{q\.o\.map[\s\S]*?\}<\/div>/,'')),`${f} has a q.o.map outside the wrapper`);
  }
});

test('no question telegraphs its answer by option length (ratchet, tighten as the backlog lands)',()=>{
  // 13 Dec 2026 baseline after batch 1: worst audited ratio was 3.5; batch 1 fixed 23 items.
  // Limit is 2.0 after batches 1-2; ratchet toward 1.6 as the remaining flagged items are revised.
  for(const root of ['walkthrough/src','src']){
    for(const q of questions(root)){
      const mean=(words(q.d1)+words(q.d2))/2;
      assert.ok(words(q.correct)/Math.max(mean,0.5)<=2,`${q.file}: correct option is ${(words(q.correct)/mean).toFixed(2)}x the mean distractor length: "${q.correct.slice(0,60)}"`);
    }
  }
});

test('no throwaway short distractor beside a long correct answer',()=>{
  for(const root of ['walkthrough/src','src']){
    for(const q of questions(root)){
      if(words(q.correct)>=10)assert.ok(words(q.d1)>3&&words(q.d2)>3,`${q.file}: short distractor beside ${words(q.correct)}-word answer: "${q.d1}" / "${q.d2}"`);
    }
  }
});

test('native and UK Pages keep the same existing Child CPR answer and feedback after the distractor typography fix', async()=>{
  const {createServer}=await import('vite');
  const root=process.cwd();
  const native=await createServer({root,server:{middlewareMode:true,ws:false},appType:'custom',logLevel:'error'});
  const pages=await createServer({root:`${root}/walkthrough`,server:{middlewareMode:true,ws:false},appType:'custom',logLevel:'error'});
  try{
    const {CLINICAL_DRAFT}=await native.ssrLoadModule('/src/clinical.ts');
    const {regionalCards}=await pages.ssrLoadModule('/src/regional-training.ts');
    const {practiceQuestion}=await native.ssrLoadModule('/src/practice-locale.ts');
    const child=CLINICAL_DRAFT['cpr-child'].find((c:{n:number})=>c.n===4).tap;
    const web=regionalCards('cpr-child','United Kingdom').find((c:{n:number})=>c.n===4).tap;
    assert.deepEqual(practiceQuestion(child,'United Kingdom'),web);
    assert.ok(child.o.includes('A pulse check and 1 breath'));
    for(const code of ['United Kingdom','US','']) assert.equal(practiceQuestion(child,code).o[child.a],'5 initial rescue breaths');
  }finally{await Promise.all([native.close(),pages.close()]);}
});
