import assert from 'node:assert/strict';
import {mkdir,readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {resolve,extname} from 'node:path';
const {chromium,webkit}=await import(process.env.HESPER_PLAYWRIGHT_MODULE||'playwright-core');
const output=process.env.HESPER_CAPTURE_DIR;
if(output)await mkdir(output,{recursive:true});
const roots={web:resolve('walkthrough/dist'),native:resolve('dist')};
const server=createServer(async(req,res)=>{try{const [route,...parts]=new URL(req.url,'http://localhost').pathname.slice(1).split('/');const root=roots[route];if(!root)throw Error();const p=resolve(root,parts.join('/')||'index.html');if(!p.startsWith(root+'/'))throw Error();const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.woff2':'font/woff2','.webp':'image/webp'};res.setHeader('Content-Type',types[extname(p)]||'application/octet-stream');res.end(await readFile(p));}catch{res.writeHead(404).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin=`http://127.0.0.1:${server.address().port}`;
const browsers={chrome:await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']})};
if(process.env.HESPER_TEST_WEBKIT)browsers.webkit=await webkit.launch();
const trials=[['chrome','web',320,false,'skip'],['chrome','web',390,false,'location'],['chrome','native',320,false,'location'],['chrome','native',390,false,'skip'],['chrome','web',1024,true,'skip'],['chrome','native',390,true,'skip'],...(browsers.webkit?[['webkit','web',390,false,'skip'],['webkit','native',320,false,'skip']]:[])].filter(([,surface])=>!process.env.HESPER_PAGES_URL||surface==='web');
async function trial([engine,surface,width,reduced,kind]){
 const video=output&&engine==='chrome'&&surface==='web'&&!reduced;
 const id=[engine,surface,width,kind,reduced?'reduce':'full'].join('-');
 const viewport={width,height:width===320?740:width===390?844:820};
 const ctx=await browsers[engine].newContext({viewport,reducedMotion:reduced?'reduce':'no-preference',...(video?{recordVideo:{dir:output,size:viewport}}:{})});
 const page=await ctx.newPage(); const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const head=name=>page.getByRole('heading',{name,exact:true});
 const click=name=>page.getByRole('button',{name,exact:true}).click();
 try{
  await page.addInitScript(()=>{
   const rows=[];window.overlapTrace=rows;
   function collect(t){
    const cover=document.querySelector('.hs-body[data-welcome]'),out=document.querySelector('.hs-welcome-exit');
    const setup=document.querySelector('.hs-setup-screen'),tour=document.querySelector('.hs-tour');
    const root=document.querySelector('.hs-app')?.getBoundingClientRect().top??0;
    const pos=el=>el?Math.round(el.querySelector('.hs-welcome-panel').getBoundingClientRect().top-root):null;
    if(cover||out||setup||tour)rows.push({t:Math.round(t),root:Math.round(root),cover:cover?.dataset.welcome,exit:out?.dataset.welcomeExit,coverTop:pos(cover),outTop:pos(out),alpha:out?+getComputedStyle(out).opacity:null,setup:setup?.dataset.setupStep,tour:!!tour,outInert:out?.inert,outHidden:out?.getAttribute('aria-hidden'),pointer:out?getComputedStyle(out).pointerEvents:null});
    requestAnimationFrame(collect);
   }
   requestAnimationFrame(collect);
  });
  await page.goto(process.env.HESPER_PAGES_URL??`${origin}/${surface}/`);
  await head('Welcome to Hesper').waitFor();
  let pane=page.locator('.hs-body[data-welcome=welcome]');
  assert.equal((await pane.innerText()).trim(),'Welcome to Hesper');assert.equal(await pane.locator('.hs-mark').count(),1);
  if(output)await page.screenshot({path:`${output}/${id}-opening.png`,animations:'disabled'});
  await head('Begin training').waitFor();
  if(kind==='location'){
   await click('Begin');await click('Skip');await head('What do you usually have?').waitFor();
   await page.locator('[data-setup-step="2"] .pri').click();await click('Skip');
   await page.getByLabel('Country or territory').fill('United States');await page.getByRole('button',{name:/^United States US$/}).click();await click('Start training');
  }else await click('Skip for now');
  await head("You're ready!").waitFor();
  pane=page.locator('.hs-body[data-welcome=arrival]');
  assert.equal((await pane.innerText()).trim(),"You're ready!");assert.equal(await pane.locator('.hs-mark').count(),0);
  if(output)await page.screenshot({path:`${output}/${id}-arrival.png`,animations:'disabled'});
  await page.getByRole('dialog').waitFor();await page.locator('.hs-welcome-exit').waitFor({state:'detached'});
  const trace=await page.evaluate(()=>window.overlapTrace);
  const evidence=[];
  for(const moment of ['welcome','arrival']){
    const edges=trace.filter(r=>r.exit===moment);
    if(reduced){assert.deepEqual(edges,[]);continue;}
    assert.ok(edges.length>=7,JSON.stringify({id,moment,edges}));
    const first=trace.indexOf(edges[0]);
    assert.equal(trace[first-1].cover,moment);assert.ok(Math.abs(trace[first-1].coverTop-edges[0].outTop)<=1,JSON.stringify({id,moment,first:trace[first-1],out:edges[0]}));
    assert(edges.every(e=>e.outInert&&e.outHidden==='true'&&e.pointer==='none'&&(moment==='welcome'?e.setup==='0'||e.setup==='1'||e.cover==='arrival':e.tour)));
    const alpha=edges.map(e=>e.alpha);
    assert.ok(alpha[0]>.87&&alpha.at(-1)<.06,JSON.stringify({id,moment,alpha}));
    assert.ok(alpha.slice(1).every((v,i)=>v<=alpha[i]+.001));
    assert.ok(alpha.filter(a=>a>.18&&a<.82).length>=3);
    evidence.push({moment,frames:edges.length,first:alpha[0],last:alpha.at(-1),startMs:edges[0].t,endMs:edges.at(-1).t,centerTopDelta:edges[0].outTop-trace[first-1].coverTop,canvasDelta:edges[0].root-trace[first-1].root});
  }
  assert.deepEqual(errors,[]);
  if(surface==='web')await click('Skip tour'); else {for(let i=0;i<6;i++)await click('Next');await click('Finish tour');}
  const nav=page.getByRole('navigation',{name:'Main navigation'});await nav.getByRole('button',{name:'Study',exact:true}).click();await head('Study').waitFor();
  console.log(JSON.stringify({id,evidence}));
 }finally{await page.close();if(video)await page.video().saveAs(`${output}/${id}.webm`);await ctx.close();}
}
try{for(const test of trials)await trial(test);}finally{await Promise.all(Object.values(browsers).map(e=>e.close()));server.close();}
