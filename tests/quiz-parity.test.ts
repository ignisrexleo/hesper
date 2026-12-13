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

test('native quiz unique-digit cues: core is clean in every edition, remaining UK context cues are the pinned flagged set', async()=>{
  const {createServer}=await import('vite');
  const root=process.cwd();
  const native=await createServer({root,server:{middlewareMode:true,ws:false},appType:'custom',logLevel:'error'});
  try{
    const {MODULES,CARDS}=await native.ssrLoadModule('/src/cards.ts');
    const {CLINICAL_DRAFT}=await native.ssrLoadModule('/src/clinical.ts');
    const {browsablePracticeCases}=await native.ssrLoadModule('/src/context-catalog.ts');
    const {practiceQuestion}=await native.ssrLoadModule('/src/practice-locale.ts');
    const isNum=(s:string)=>/\d/.test(s);
    const cue=(q:{o:readonly string[];a:number},country:string)=>{const r=practiceQuestion(q,country);return isNum(r.o[r.a])&&r.o.every((s:string,j:number)=>j===r.a||!isNum(s));};
    const keys=['tap','sc','x'] as const;
    const flagged=new Set<string>();
    for(const m of MODULES) for(const c of (CLINICAL_DRAFT as any)[m.id]??m.parts.map((n:number)=>(CARDS as any[]).find(x=>x.n===n))) {
      for(const k of keys){const q=(c as any)[k];if(q)for(const country of ['United Kingdom','US','']) assert.equal(cue(q,country),false,`core unique-digit cue: ${m.id} card ${(c as any).n} ${k} (${country||'unset'})`);}
      for(const v of browsablePracticeCases(c,m.id,'United Kingdom',[])) for(const k of keys){const q=(v.card as any)[k];if(q&&cue(q,'United Kingdom'))flagged.add(`${v.id}|${k}`);}
    }
    // Flagged because native and web wording are already identical; a fix needs new reviewed wording, not an invented number.
    const pinned=[
      'adult-cpr-radio-alert-uk-v1|tap',
      'bleed-vessel-operator-uk-v1|tap','bleed-vessel-operator-uk-v1|sc',
      'choking-cafe-v1|sc',
      'infant-choking-home-helper-uk-v1|tap',
      'shock-kitchen-ongoing-bleed-uk-v1|tap','shock-shop-controlled-bleed-uk-v1|tap',
      'stroke-office-last-known-well-uk-v1|tap',
      'asthma-pitch-no-reliever-uk-v1|tap',
      'anaphylaxis-school-own-device-uk-v1|tap',
      'hypo-care-home-no-swallow-uk-v1|tap',
      'fracture-pitch-bent-leg-uk-v1|tap','ankle-home-urgent-advice-uk-v1|tap',
      'spine-workshop-fall-uk-v1|tap','head-sport-drowsy-uk-v1|tap',
      'electrical-workshop-isolated-uk-v1|tap','electrical-warehouse-unconfirmed-uk-v1|tap',
      'cold-trail-shelter-phone-uk-v1|tap',
      'chemical-eye-workplace-water-uk-v1|tap','chemical-eye-workplace-water-uk-v1|sc',
    ];
    assert.deepEqual([...flagged].sort(),pinned.sort());
  }finally{await native.close();}
});

test('native and UK Pages keep the same existing heat and cold answers and feedback after the distractor parity fix', async()=>{
  const {createServer}=await import('vite');
  const root=process.cwd();
  const native=await createServer({root,server:{middlewareMode:true,ws:false},appType:'custom',logLevel:'error'});
  const pages=await createServer({root:`${root}/walkthrough`,server:{middlewareMode:true,ws:false},appType:'custom',logLevel:'error'});
  try{
    const {CLINICAL_DRAFT}=await native.ssrLoadModule('/src/clinical.ts');
    const {regionalCards}=await pages.ssrLoadModule('/src/regional-training.ts');
    const {practiceQuestion}=await native.ssrLoadModule('/src/practice-locale.ts');
    const card=(CLINICAL_DRAFT as any)['heat-cold'].find((c:{n:number})=>c.n===21);
    const web=regionalCards('heat-cold','United Kingdom').find((c:{n:number})=>c.n===21);
    assert.deepEqual(practiceQuestion(card.tap,'United Kingdom'),web.tap);
    assert.deepEqual(practiceQuestion(card.sc,'United Kingdom'),web.sc);
    assert.equal(card.tap.o[card.tap.a],'Call 999 now and start cooling');
    assert.equal(card.sc.o[card.sc.a],'Call for emergency help, shelter them and wrap them in dry layers');
  }finally{await Promise.all([native.close(),pages.close()]);}
});
