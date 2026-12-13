import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createServer} from 'vite';
import type {Card, Mod, Q} from '../walkthrough/src/cards.ts';

const normalize=(text:string)=>text.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
const questions=(card:Card)=>[card.tap,card.sc,card.x].filter((q):q is Q=>!!q);

// A training-location override changes dispatch wording, not the English style.
// Test the styles that can actually be selected by onboarding, independently
// of the place used for dispatch. Use the same transforms as the live screens.
test('Pages quiz choices stay distinct and complete after location and English rendering',async()=>{
 const root=fileURLToPath(new URL('../walkthrough/',import.meta.url));
 const server=await createServer({root,server:{middlewareMode:true,ws:false},appType:'custom',logLevel:'error'});
 try{
  const {MODULES}=await server.ssrLoadModule('/src/cards.ts');
  const {regionalCards}=await server.ssrLoadModule('/src/regional-training.ts');
  const {browsablePracticeCases}=await server.ssrLoadModule('/src/context-catalog.ts');
  const {practiceQuestion}=await server.ssrLoadModule('/src/practice-locale.ts');
  const {englishQuestion}=await server.ssrLoadModule('/src/EnglishLanguage.tsx');
  const {englishDefault}=await server.ssrLoadModule('/src/english-profile.ts');
  const {registry}=await server.ssrLoadModule('/src/territory.ts');
  const places=['',...registry.map((entry:{code:string})=>entry.code)];
  const styles=[...new Set(places.map(place=>englishDefault(place).locale))];
  assert.ok(places.includes('TW')&&places.includes('XK')&&places.includes('GB')&&places.includes('US'));
  assert.ok(styles.length>1);
  for(const edition of ['United Kingdom','US']){
   const unique=new Map<string,{q:Q;module:string}>();
   for(const mod of MODULES as Mod[])for(const card of regionalCards(mod.id,edition) as Card[]){
    const cases=browsablePracticeCases(card,mod.id,edition,[]) as {card:Card}[];
    for(const entry of [card,...cases.map(item=>item.card)])for(const q of questions(entry)){
      unique.set(JSON.stringify(q),{q,module:mod.id});
    }
   }
   assert.ok(unique.size>=200,`Expected core and context coverage for ${edition}`);
   for(const {q,module} of unique.values()){
    const dispatchOutputs=new Set<string>();
    for(const place of places){
     const byPlace=practiceQuestion(q,edition,place) as Q;
     const dispatchKey=JSON.stringify(byPlace);
     if(dispatchOutputs.has(dispatchKey))continue;
     dispatchOutputs.add(dispatchKey);
     for(const style of styles){
      const rendered=englishQuestion(byPlace,style) as Q;
      const options=rendered.o.map(normalize);
      const problem=rendered.a!==q.a||!options[rendered.a]||options.length!==q.o.length||options.some(s=>!s)||new Set(options).size!==options.length||[rendered.q,rendered.why,...rendered.o].some(s=>s.includes('${number}'));
      if(problem) assert.fail(`${edition}, ${place||'unset'}, ${style}, ${module}: ${q.q}\n${JSON.stringify(rendered)}`);
     }
    }
   }
  }
  console.log(`Checked ${places.length} dispatch states and ${styles.length} onboarding English styles in each web edition`);
 }finally{await server.close();}
});
