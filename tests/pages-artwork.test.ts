import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

test('Pages: exact step and feedback art resolve to decodable-format web assets across the catalog', async()=>{
 const root=fileURLToPath(new URL('../walkthrough/',import.meta.url));
 const server=await createServer({root,server:{middlewareMode:true},appType:'custom',logLevel:'error'});
 try {
  const {MODULES}=await server.ssrLoadModule('/src/cards.ts');
  const {regionalCards}=await server.ssrLoadModule('/src/regional-training.ts');
  const {browsablePracticeCases,coreCase}=await server.ssrLoadModule('/src/context-catalog.ts');
  const {lessonArt,lessonArtForDisplay}=await server.ssrLoadModule('/src/lesson-art.ts');
  const {feedbackArt}=await server.ssrLoadModule('/src/question-art.ts');
  const local=new Set<string>();
  const visit=(art:{src:string;high?:string;alt:string}|undefined)=>{
   if(!art)return;
   assert.ok(art.alt.trim());
   for(const url of [art.src,art.high]){
    if(!url||url.startsWith('data:image/svg+xml,'))continue;
    if(url.startsWith('data:image/svg+xml;base64,')){
     assert.match(Buffer.from(url.split(',')[1]!, 'base64').toString('utf8'), /^<svg[\s>]/);
     continue;
    }
    assert.match(url,/^\/src\/art-web\/.+-(?:440|880)\.webp$/);
    if(local.has(url))continue;
    local.add(url);
    assert.equal(readFileSync(root+url.slice(1)).subarray(8,12).toString(),'WEBP');
   }
  };
  for(const locale of ['United Kingdom','US'])for(const mod of MODULES)for(const base of regionalCards(mod.id,locale)){
   const parts=[coreCase(base),...browsablePracticeCases(base,mod.id,locale,[])];
   for(const {card} of parts){card.steps.forEach((_:string,i:number)=>visit(lessonArt(card,i)));for(const q of [card.tap,card.sc,card.x])if(q)visit(feedbackArt(q));}
   if(locale==='US'&&mod.id==='recovery'&&base.n===10){
    assert.match(base.steps[1],/suspected injury to the head, neck or spine/);
    assert.equal(lessonArt(base,1)?.alt,'Unresponsive and breathing normally and no suspected head, neck or spine injury: place them on their side to help keep the airway clear.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===1?step+' Changed.':step)},1),undefined);
    const monitor=base.steps.findIndex((step:string)=>step.startsWith('Keep checking breathing.'));
    assert.notEqual(monitor,-1);
    assert.equal(lessonArt(base,monitor)?.alt,'Keep checking breathing. If breathing stops or they only gasp, roll them onto their back and start CPR. Follow the dispatcher.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===monitor?step+' Changed.':step)},monitor),undefined);
    assert.match(base.steps[0],/check breathing and get emergency help/);
    assert.match(lessonArt(base,0)?.src??'',/shock-emergency-call/);
    assert.equal(lessonArt({...base,steps:[base.steps[0]+' Changed.',...base.steps.slice(1)]},0),undefined);
   }
   if(locale==='US'&&mod.id==='cpr-child'&&base.n===4){
    assert.match(base.steps[4],/Keep alternating 30 compressions and 2 breaths/);
    assert.equal(lessonArt(base,4)?.alt,'Keep alternating 30 compressions, then 2 breaths. If you cannot give breaths, give chest compressions and follow the dispatcher.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===4?step+' Changed.':step)},4),undefined);
    assert.match(base.steps[1],/call 911/);
    assert.match(lessonArt(base,1)?.src??'',/shock-emergency-call/);
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===1?step+' Changed.':step)},1),undefined);
    assert.match(base.steps[5],/Use child pads or child mode if available/);
    assert.equal(lessonArt(base,5)?.alt,'An AED with the power button highlighted.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===5?step+' Changed.':step)},5),undefined);
   }
   if(locale==='US'&&mod.id==='cpr-baby'&&base.n===5){
    assert.match(lessonArt(base,1)?.src??'',/adult-cpr-rate/);
    assert.match(lessonArt(base,2)?.src??'',/us-infant-cpr-two-thumb/);
    assert.equal(lessonArt(base,3),undefined);
   }
   if(locale==='US'&&mod.id==='electric'&&base.n===20){
    assert.match(base.steps[2],/Once it is safe/);
    assert.equal(lessonArt(base,2)?.alt,'Only when safe, check response and breathing. If not breathing normally, start CPR and use an AED if available.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===2?step+' Changed.':step)},2),undefined);
    assert.match(base.steps[1],/without approaching the hazard/);
    assert.equal(lessonArt(base,1)?.alt,'Stay away from fallen power lines and unknown or high-voltage sources. Keep others away. Use the breaker only if you can do so safely without approaching the hazard.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===1?step+' Changed.':step)},1),undefined);
    assert.match(base.steps[0],/still in contact with electricity/);
    assert.equal(lessonArt(base,0)?.alt,'Still in contact with electricity? Do not touch them. Call emergency services and describe the electrical hazard.');
    assert.equal(lessonArt({...base,steps:[base.steps[0]+' Changed.',...base.steps.slice(1)]},0),undefined);
   }
   if(mod.id==='seizures'&&base.n===37){
    assert.match(base.steps[0],/note the start time, move hazards away/);
    assert.equal(lessonArt(base,0)?.alt,'Stay with the child and note the start time. Clear hazards and protect their head. Do not hold the child still or put anything in their mouth.');
    assert.equal(lessonArt({...base,steps:[base.steps[0]+' Changed.',...base.steps.slice(1)]},0),undefined);
   }
   if(mod.id==='poisoning'&&base.n===54){
    if(locale==='US'){
     assert.match(base.steps[2],/detector near sleeping areas/);
     assert.equal(lessonArt(base,2)?.alt,'Carbon monoxide detector: keep one near sleeping areas. Test and replace it as the maker instructs.');
     assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===2?step+' Changed.':step)},2),undefined);
    }else assert.equal(lessonArt(base,2),undefined);
   }
   if(locale==='US'&&mod.id==='poisoning'&&base.n===22){
    assert.match(base.steps[1],/call US Poison Control at 1-800-222-1222/);
    assert.equal(lessonArt(base,1)?.alt,'Call US Poison Control at 1-800-222-1222 promptly, even before symptoms appear. Have the container or product name ready if you can get it safely.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===1?step+' Changed.':step)},1),undefined);
    assert.equal(lessonArtForDisplay(base,1,base.steps[1])?.alt,'Call US Poison Control at 1-800-222-1222 promptly, even before symptoms appear. Have the container or product name ready if you can get it safely.');
    assert.equal(lessonArtForDisplay(base,1,base.steps[1].replace('US Poison Control at 1-800-222-1222','a local poison information service')),undefined);
    assert.match(base.steps[2],/Do not make the person vomit/);
    assert.equal(lessonArt(base,2)?.alt,'Do not make them vomit. Follow your local poison service or emergency dispatcher.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===2?step+' Changed.':step)},2),undefined);
   }
   if(locale==='US'&&mod.id==='seizures'&&base.n===14){
    assert.match(base.steps[4],/Stay with the person until they are awake and aware/);
    assert.equal(lessonArt(base,4)?.alt,'After a seizure, stay with the person until they are awake and aware. Tell responders the timing and what you saw.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===4?step+' Changed.':step)},4),undefined);
   }
   if(locale==='US'&&mod.id==='choking'&&base.n===6){
    assert.match(base.steps[3],/visibly pregnant or you cannot reach around/);
    assert.equal(lessonArt(base,3)?.alt,'If visibly pregnant or you cannot reach around their abdomen, use chest thrusts instead of abdominal thrusts. Alternate up to 5 back blows and up to 5 thrusts until the blockage clears or they become unresponsive.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===3?step+' Changed.':step)},3),undefined);
    assert.match(base.steps[4],/Never sweep blindly/);
    assert.equal(lessonArt(base,4)?.alt,'If they become unresponsive, start CPR with chest compressions on a firm, flat surface. When opening the airway, remove only a visible object. Never sweep blindly.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===4?step+' Changed.':step)},4),undefined);
    assert.match(base.steps[1],/call on speaker/);
    assert.equal(lessonArt(base,1)?.alt,'A phone with the speaker on.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===1?step+' Changed.':step)},1),undefined);
   }
   if(locale==='US'&&mod.id==='choking-baby'&&base.n===7){
    const compressions=base.steps.findIndex((step:string)=>step.startsWith('If the infant becomes unresponsive'));
    const thrusts=base.steps.findIndex((step:string)=>step.includes('Give up to 5 quick chest thrusts'));
    assert.notEqual(compressions,-1);
    assert.notEqual(thrusts,-1);
    assert.match(lessonArt(base,compressions)?.src??'',/us-infant-cpr-two-thumb/);
    assert.match(lessonArt(base,thrusts)?.src??'',/us-infant-heel-thrusts/);
    assert.equal(lessonArt({...base,steps:base.steps.map((st:string,i:number)=>i===thrusts?st+' Changed.':st)},thrusts),undefined);
    const backBlows=base.steps.findIndex((step:string)=>step.startsWith('Support the infant face down'));
    assert.notEqual(backBlows,-1);
    assert.equal(lessonArt(base,backBlows),undefined);
    assert.match(base.sc.q,/becomes unresponsive while you are helping/);
    assert.match(feedbackArt(base.sc)?.src??'',/us-infant-cpr-two-thumb/);
    assert.equal(feedbackArt({...base.sc,why:base.sc.why+' Changed.'}),undefined);
   }
   if(locale==='United Kingdom'&&mod.id==='choking-baby'&&base.n===7){
    const index=base.steps.findIndex((step:string)=>step.includes('use both thumbs to give up to 5 sharp chest thrusts'));
    assert.notEqual(index,-1);
    assert.equal(lessonArt(base,index),undefined);
    assert.match(lessonArt(base,index-1)?.src??'',/infant-back-blows/);
    assert.match(base.tap.why,/two-thumb encircling chest thrusts/);
    assert.equal(feedbackArt(base.tap),undefined);
    assert.match(feedbackArt(base.sc)?.src??'',/infant-back-blows/);
   }
   if(locale==='US'&&mod.id==='bleeding'&&base.n===8){
    assert.match(feedbackArt(base.sc)?.src??'',/embedded-object/);
    assert.equal(feedbackArt({...base.sc,why:base.sc.why+' Changed.'}),undefined);
    assert.match(lessonArt(base,1)?.src??'',/wound-direct-pressure/);
    assert.match(lessonArt(base,2)?.alt??'',/manufactured windlass tourniquet/);
    assert.equal(lessonArt({...base,steps:base.steps.map((st:string,i:number)=>i===2?st+' Changed.':st)},2),undefined);
   }
   if(locale==='US'&&mod.id==='bleeding'&&base.n===9){
    const equipment=lessonArt(base,0);
    assert.match(equipment?.alt??'',/manufactured windlass tourniquet/);
    assert.equal(lessonArt(base,1),undefined);
    assert.match(lessonArt(base,2)?.alt??'',/telling emergency responders the tourniquet application time/);
    assert.equal(lessonArt({...base,steps:[base.steps[0]+' Changed.',...base.steps.slice(1)]},0),undefined);
   }
   if(locale==='United Kingdom'&&mod.id==='bleeding'&&base.n===9){
    const index=base.steps.findIndex((step:string)=>step.startsWith('For life-threatening arm or leg bleeding not controlled by direct pressure'));
    assert.notEqual(index,-1);
    assert.equal(lessonArt(base,index),undefined);
    const placement=base.steps.findIndex((step:string)=>step.startsWith('Place the tourniquet 5 to 7 cm'));
    assert.notEqual(placement,-1);
    assert.equal(lessonArt(base,placement),undefined);
    assert.equal(feedbackArt(base.sc),undefined);
   }
   if(locale==='US'&&mod.id==='cpr-adult'&&base.n===2){
    assert.match(base.steps[4],/If you are not trained or cannot give breaths/);
    assert.equal(lessonArt(base,4)?.alt,'Not trained or unable to give breaths? Keep giving chest compressions. Follow the dispatcher and AED prompts.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===4?step+' Changed.':step)},4),undefined);
    assert.match(base.steps[3],/If you are trained and able/);
    assert.equal(lessonArt(base,3)?.alt,'If trained and able to give breaths: 30 compressions followed by 2 breaths.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===3?step+' Changed.':step)},3),undefined);
   }
   if(locale==='US'&&mod.id==='cpr-adult'&&base.n===1){
    assert.equal(lessonArt(base,1)?.alt,'Adult does not respond and is not breathing normally or only gasping: treat as cardiac arrest. Do not stop to check a pulse.');
    assert.equal(lessonArt({...base,steps:base.steps.map((step:string,i:number)=>i===1?step+' Changed.':step)},1),undefined);
   }
   if(mod.id==='cpr-adult'&&base.n===1){
    const cabin=parts.find(p=>p.id==='adult-cpr-cabin-alert-v1')!.card;
    assert.match(lessonArt(cabin,0)?.src??'',/alert-cabin-crew/);
    assert.equal(lessonArt({...cabin,steps:cabin.steps.map((x:string,i:number)=>i===0?x+' Changed.':x)},0),undefined);
   }
   if(mod.id==='cpr-adult'&&base.n===3){
    const cabin=parts.find(p=>p.id==='aed-cabin-confirmed-v1')!.card;
    assert.match(feedbackArt(cabin.sc)?.src??'',/aed-stand-clear/);
    assert.equal(feedbackArt({...cabin.sc,why:cabin.sc.why+' Changed.'}),undefined);
   }
  }
  assert(local.size>=130);
 } finally {await server.close();}
});

test('Pages: country-specific numbers never render in artwork when localized text removes them', async()=>{
 const root=fileURLToPath(new URL('../walkthrough/',import.meta.url));
 const server=await createServer({root,server:{middlewareMode:true},appType:'custom',logLevel:'error'});
 try {
  const {MODULES}=await server.ssrLoadModule('/src/cards.ts');
  const {regionalCards}=await server.ssrLoadModule('/src/regional-training.ts');
  const {lessonArt,lessonArtForDisplay}=await server.ssrLoadModule('/src/lesson-art.ts');
  const {feedbackArt}=await server.ssrLoadModule('/src/question-art.ts');
  const {practiceText}=await server.ssrLoadModule('/src/practice-locale.ts');
  const tokens=[/1-800-222-1222/,/\b911\b/,/\b999\b/,/\b112\b/,/\bNHS 111\b/,/\b(?:US )?Poison (?:Control|Help)\b/i,/\bNHS\b/i];
  const visibleText=(art:{src:string;alt:string})=>{
   let text=art.alt;
   if(art.src.startsWith('data:image/svg+xml;base64,'))text+=' '+Buffer.from(art.src.split(',')[1]!,'base64').toString('utf8').replace(/<[^>]+>/g,' ');
   else if(art.src.startsWith('data:image/svg+xml,'))text+=' '+decodeURIComponent(art.src.split(',')[1]!).replace(/<[^>]+>/g,' ');
   return text;
  };
  for(const locale of ['United Kingdom','US'])for(const mod of MODULES)for(const base of regionalCards(mod.id,locale)){
   base.steps.forEach((step:string,i:number)=>{
    const art=lessonArt(base,i);
    if(!art)return;
    const carries=tokens.some(rx=>rx.test(visibleText(art)));
    if(carries){
     assert.ok('usNumber' in art && (art as {usNumber?:boolean}).usNumber===true,`${mod.id} step ${i} artwork carries a country-specific number or service without the usNumber gate`);
     for(const place of ['', 'IN', 'GB', 'US', 'FR']){
      const displayed=practiceText(step,locale,place);
      const gated=lessonArtForDisplay(base,i,displayed);
      const missing=tokens.some(rx=>rx.test(step)&&!rx.test(displayed));
      if(missing)assert.equal(gated,undefined,`${mod.id} step ${i} artwork must stay hidden for place "${place}" where the display localizes the number away`);
      else assert.ok(gated,`${mod.id} step ${i} gated artwork should render for place "${place}"`);
     }
    }
   });
   for(const q of [base.tap,base.sc,base.x]){
    if(!q)continue;
    const art=feedbackArt(q);
    if(art)assert.ok(!tokens.some(rx=>rx.test(visibleText(art))),`${mod.id} feedback artwork carries a country-specific number or service and needs a display gate before use`);
   }
  }
  const app=readFileSync(root+'src/App.tsx','utf8');
  const withoutImport=app.split('\n').filter(line=>!line.includes("from './lesson-art'")).join('\n');
  assert.ok(!/[^\w]lessonArt\(/.test(withoutImport),'App.tsx must render through lessonArtForDisplay, never raw lessonArt (Train, Study and review steps)');
  assert.match(app,/lessonArtForDisplay\(c,item\.i!,wording/);
  assert.match(app,/lessonArtForDisplay\(card,i,step\)/);
 } finally {await server.close();}
});
