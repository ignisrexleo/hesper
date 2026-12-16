import assert from 'node:assert/strict';
import {mkdir,readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {resolve,extname} from 'node:path';
const {chromium,webkit}=await import(process.env.HESPER_PLAYWRIGHT_MODULE||'playwright-core');
const output=process.env.HESPER_CAPTURE_DIR||'/downloads/Hesper-equipment-scoped';
await mkdir(output,{recursive:true});
const roots={web:resolve('walkthrough/dist'),native:resolve('dist')};
const server=createServer(async (req,res)=>{
 try{const [route,...parts]=new URL(req.url,'http://localhost').pathname.slice(1).split('/');const root=roots[route];if(!root)throw Error();const p=resolve(root,parts.join('/')||'index.html');if(!p.startsWith(root+'/'))throw Error();const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2','.webp':'image/webp'};res.setHeader('content-type',types[extname(p)]||'application/octet-stream');res.end(await readFile(p));}catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base=`http://127.0.0.1:${server.address().port}`;
const contextKey='hs.training-contexts.v1';
const legacy=[{environment:'home',equipment:{'standard-dressing':'unavailable','commercial-tourniquet':'unknown'},channels:{phone:'available'}},{environment:'remote-land',equipment:{'standard-dressing':'available','clean-cloth':'unavailable'},channels:{'remote-plan':'available',phone:'unavailable'}}];
const engines={chrome:await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']})};
if(process.env.HESPER_TEST_WEBKIT)engines.webkit=await webkit.launch();
const trials=[];
async function run(engine,renderer,width,kind){
 const id=[engine,renderer,width,kind].join('-');
 const motion=kind==='motion';
 const video=motion&&engine==='chrome'&&renderer==='web';
 const ctx=await engines[engine].newContext({viewport:{width,height:width===320?740:844},hasTouch:true,isMobile:true,reducedMotion:motion?'no-preference':'reduce',...(video?{recordVideo:{dir:output,size:{width,height:width===320?740:844}}}:{})});
 const page=await ctx.newPage();page.setDefaultTimeout(7000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const button=(name)=>page.getByRole('button',{name,exact:true});
 const answer=(item,setting,name)=>page.getByRole('group',{name:`${item}: ${setting}`,exact:true}).getByRole('button',{name,exact:true});
 const snap=(label)=>page.screenshot({path:`${output}/${id}-${label}.png`});
 const measure=()=>page.locator('[data-setup-step="2"]').evaluate(el=>{
   const visible=e=>e.getBoundingClientRect().height>0;
   const controls=[...el.querySelectorAll('button,summary')].filter(e=>visible(e)&&(!e.closest('[inert]')));
   const next=el.querySelector('.hs-btn.pri');
   return {controls:controls.length,words:(()=>{const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const tokens=[];while(walker.nextNode()){const node=walker.currentNode;if(!node.parentElement?.closest('[inert],[aria-hidden=true]'))tokens.push(node.textContent.trim());}return tokens.join(' ').trim().split(/\s+/).length;})(),overflowX:el.scrollWidth-el.clientWidth,scrollY:el.scrollHeight-el.clientHeight,continueBottom:Math.round(next.getBoundingClientRect().bottom),fold:Math.min(innerHeight,Math.round(el.getBoundingClientRect().bottom)),minimum:Math.min(...controls.filter(e=>e.matches('.hs-kit button,.hs-kit summary')).map(e=>e.getBoundingClientRect().height))};
 });
 const open=async()=>{
   await page.goto(renderer==='web'&&process.env.HESPER_PAGES_URL?process.env.HESPER_PAGES_URL:`${base}/${renderer}/`);if(kind==='full')await button('All training').tap();await button('Begin').tap();
   if(['skip','full','no-places'].includes(kind))await button('Skip').tap();else{
     for(const label of ['At home','Office or desk work',...(kind==='water'?['On or near water']:[])])if(await button(label).getAttribute('aria-pressed')!=='true')await button(label).tap();
     await button('Continue').tap();
   }
   await page.getByRole('heading',{name:'What do you usually have?',exact:true}).waitFor();await page.evaluate(()=>document.fonts.ready);
 };
 try {
  if(kind==='legacy') await page.addInitScript(({contextKey,legacy})=>{if(!localStorage.getItem(contextKey))localStorage.setItem(contextKey,JSON.stringify(legacy));},{contextKey,legacy});
  await open();const initial=await measure();assert.equal(initial.overflowX,0);assert.ok(initial.minimum>=44);assert.ok(initial.continueBottom<=initial.fold);await snap('collapsed');
  if(kind==='skip'||kind==='full'){
   await button('Skip').tap();await page.getByRole('heading',{name:'Who is around you?'}).waitFor();await button('Skip').tap();await button('Start training without a location').tap();await page.getByRole('heading',{name:"You're ready!",exact:true}).waitFor();await page.getByRole('dialog').getByText('This card shows the next lesson on your learning path.',{exact:true}).waitFor();
   assert.equal(await page.evaluate(k=>localStorage.getItem(k),contextKey),null);
   await snap('tour');
   if(renderer==='web'){await button('Open highlighted lesson').tap();await page.getByRole('dialog').waitFor({state:'detached'});await button('Start training').waitFor();}
   else assert.equal(await button('Open highlighted lesson').count(),0);
   trials.push({id,initial,fast:1});return;
  }
  const standard=page.getByRole('button',{name:/^Standard dressing/});
  if(kind==='no-places'){
    await standard.tap();
    const groups=page.getByRole('group',{name:/^Standard dressing:/});
    const names=await groups.evaluateAll(es=>es.map(e=>e.getAttribute('aria-label')));
    assert.equal(names.length,7);
    const homeNo=answer('Standard dressing','At home','No');
    await homeNo.focus();await page.keyboard.press('Space');
    assert.equal(await homeNo.getAttribute('aria-pressed'),'true');
    assert.equal(await homeNo.evaluate(e=>e===document.activeElement),true);
    assert.deepEqual(await groups.evaluateAll(es=>es.map(e=>e.getAttribute('aria-label'))),names);
    assert.equal(await button('Show other settings').count(),0);
    await snap('after-answer');
    await answer('Standard dressing','Other places on land','Usually').tap();
    assert.equal(await groups.count(),7);
    trials.push({id,initial,settingsBeforeAndAfter:names.length});return;
  }
  if(motion){
    const observe=async(control)=>{
      const panel=await control.getAttribute('aria-controls');
      await page.evaluate(id=>{window.equipmentFrames=[];const started=performance.now();function tick(t){const e=document.getElementById(id);if(e)window.equipmentFrames.push({height:e.getBoundingClientRect().height,alpha:+getComputedStyle(e.firstElementChild).opacity,inert:e.inert});if(t-started<410)requestAnimationFrame(tick);}requestAnimationFrame(tick);},panel);
      await control.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(410);
      return await page.evaluate(()=>window.equipmentFrames);
    };
    const open=await observe(standard);const close=await observe(standard);
    const openEnd=open.at(-1).height;
    assert.ok(openEnd>80&&open.filter(f=>f.height>2&&f.height<openEnd-2).length>=4);
    assert.ok(close.filter(f=>f.height>2&&f.height<openEnd-2).length>=4);
    assert.deepEqual(close.at(-1),{height:0,alpha:0,inert:true});
    assert.ok(await standard.evaluate(el=>el===document.activeElement));
    await standard.tap();await page.waitForTimeout(300);await snap('animated-expanded');
    await standard.tap();await page.waitForTimeout(300);await snap('animated-collapsed');
    assert.deepEqual(errors,[]);
    trials.push({id,initial,openFrames:open.filter(f=>f.height>2&&f.height<openEnd-2).length,closeFrames:close.filter(f=>f.height>2&&f.height<openEnd-2).length});return;
  }
  await standard.focus();await page.keyboard.press('Enter');assert.equal(await standard.getAttribute('aria-expanded'),'true');
  let expanded=await measure();assert.equal(expanded.overflowX,0);assert.ok(expanded.minimum>=44);
  const homeNo=answer('Standard dressing','At home','No');
  const landYes=answer('Standard dressing','Other places on land','Usually');
  assert.equal(await homeNo.getAttribute('aria-pressed'),kind==='legacy'?'true':'false');
  await answer('Standard dressing','Other places on land','Not sure').tap();
  if(renderer==='native'&&kind!=='legacy')assert.equal(await page.evaluate(k=>localStorage.getItem(k),contextKey),null);
  await homeNo.tap();await landYes.tap();
  assert.equal(await homeNo.getAttribute('aria-pressed'),'true');assert.equal(await landYes.getAttribute('aria-pressed'),'true');
  await snap('expanded');
  await page.getByRole('button',{name:/^Clean cloth/}).tap();assert.equal(await standard.getAttribute('aria-expanded'),'false');
  if(kind==='water'){
   assert.equal(await answer('Clean cloth','On a boat as a passenger','Not sure').count(),1);
   assert.equal(await answer('Clean cloth','Operating a boat','Not sure').count(),1);
   assert.equal(await answer('Clean cloth','On an offshore installation','Not sure').count(),1);
   await button('Show other settings').tap();assert.equal(await answer('Clean cloth','Flying as a passenger','Not sure').count(),1);
   await button('Ways to get help').tap();await button('A marine radio').tap();
   assert.equal(await answer('A marine radio','Operating a boat','Not sure').count(),1);
   assert.equal(await answer('A marine radio','At home','Not sure').count(),0);
   await answer('A marine radio','Operating a boat','Usually').tap();
  }
  await button('Continue').tap();await button('Back').tap();await standard.tap();
  assert.equal(await landYes.getAttribute('aria-pressed'),'true');
  if(renderer==='native'){
   const next=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),contextKey);
   assert.equal(next.find(e=>e.environment==='home').equipment['standard-dressing'],'unavailable');
   assert.equal(next.find(e=>e.environment==='land').equipment['standard-dressing'],'available');
   if(kind==='legacy')assert.deepEqual(next.filter(e=>e.environment!=='land'),legacy);
   await open(); await standard.tap(); assert.equal(await landYes.getAttribute('aria-pressed'),'true');
  }else {await open();await standard.tap();assert.equal(await landYes.getAttribute('aria-pressed'),'false');assert.equal(await page.evaluate(k=>localStorage.getItem(k),contextKey),null);}
  assert.deepEqual(errors,[]);
  trials.push({id,initial,expanded,sameItemAcrossTwoSettings:4,singleSettingAndNext:3});
 }finally{await page.close();if(video)await page.video().saveAs(`${output}/${id}.webm`);await ctx.close();}
}
try{
 const renderers=process.env.HESPER_PAGES_URL?['web']:['web','native'];
 if(!process.env.HESPER_MOTION_ONLY){
 for(const width of [320,390])await Promise.all(renderers.flatMap(r=>['multi','skip','no-places'].map(k=>run('chrome',r,width,k))));
 await Promise.all([run('chrome','web',390,'full'),run('chrome','web',390,'water'),...(!process.env.HESPER_PAGES_URL?[run('chrome','native',390,'legacy')]:[])]);
 if(engines.webkit)await Promise.all([run('webkit','web',390,'water'),...(!process.env.HESPER_PAGES_URL?[run('webkit','native',320,'legacy')]:[])]);
 }
 for(const r of renderers)await run('chrome',r,320,'motion');
 if(engines.webkit)await run('webkit','web',390,'motion');
 console.log(JSON.stringify(trials,null,2));
}finally{await Promise.all(Object.values(engines).map(e=>e.close()));server.close();}
