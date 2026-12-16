import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const {chromium,webkit}=await import(process.env.HESPER_PLAYWRIGHT_MODULE || 'playwright-core');
const output=process.env.HESPER_CAPTURE_DIR;
if(output)await mkdir(output,{recursive:true});
const runs=[
  {id:'web-complete-390',size:{width:390,height:844},selected:true,web:true},
  {id:'web-skip-320',size:{width:320,height:740},web:true},
  {id:'native-complete-320',size:{width:320,height:740},selected:true},
  {id:'native-skip-390',size:{width:390,height:844}},
  {id:'web-reduced-desktop',size:{width:1024,height:820},web:true,reduced:true},
  ...(process.env.HESPER_TEST_WEBKIT ? [{id:'webkit-skip-390',size:{width:390,height:844},web:true,webkit:true}] : []),
];
for(const run of runs){
  const engine=run.webkit ? await webkit.launch() : await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/google-chrome',args:['--no-sandbox']});
  const record=output&&['web-complete-390','web-skip-320'].includes(run.id);
  const context=await engine.newContext({viewport:run.size,reducedMotion:run.reduced?'reduce':'no-preference',...(record?{recordVideo:{dir:output,size:run.size}}:{})});
  const page=await context.newPage();
  page.setDefaultTimeout(8000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const click=async(name)=>page.getByRole('button',{name,exact:true}).click();
  const head=async(name)=>page.getByRole('heading',{name,exact:true}).waitFor();
  const snap=async name=>{if(record)await page.screenshot({path:`${output}/${run.id}-${name}.png`});};
  try {
    await page.addInitScript(()=>{
      window.motionTrace={phases:[],blanks:0,maxGap:0,animated:[],frames:0};
      let prev, prevTime=0;
      function frame(time){
        const app=document.querySelector('.hs-app'), pane=app?.querySelector('.hs-body'), tour=app?.querySelector('.hs-tour');
        if(app&&pane){
          const label=tour?'tour':pane.getAttribute('data-welcome')??(pane.hasAttribute('data-setup-step')?'setup-'+pane.getAttribute('data-setup-step'):'main');
          if(label!==prev){window.motionTrace.phases.push(label);prev=label;}
          const st=getComputedStyle(pane), opacity=Number(st.opacity);
          if(opacity<=0.05&&!pane.classList.contains('hs-paged')) window.motionTrace.blanks++;
          let animations=pane.getAnimations();
          if(tour)animations=animations.concat(tour.getAnimations());
          // Child effects on the logo panel are recorded separately from the scroll pane.
          const cover=pane.querySelector('.hs-welcome-panel');if(cover)animations=animations.concat(cover.getAnimations({subtree:true}));
          if(animations.some(a=>a.playState==='running')&&!window.motionTrace.animated.includes(label))window.motionTrace.animated.push(label);
          if(prevTime&&animations.some(a=>a.playState==='running'))window.motionTrace.maxGap=Math.max(window.motionTrace.maxGap,time-prevTime);
          window.motionTrace.frames++;
        }
        prevTime=time;requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
    await page.goto(run.web?(process.env.HESPER_PAGES_URL||'http://127.0.0.1:4178/'):(process.env.HESPER_NATIVE_URL||'http://127.0.0.1:4179/'));
    await head('Welcome to Hesper');
    assert.equal(await page.getByRole('button',{name:'Begin',exact:true}).count(),0);
    await page.waitForTimeout(360); await snap('01-opening');
    await head('Begin training'); await page.waitForTimeout(330); await snap('02-entry');
    if(run.selected){
      await click('Begin'); await head('Where do you spend your time?'); await click('Skip');
      await head('What do you usually have?'); await click('Skip');
      await head('Who is around you?'); await click('Skip'); await head('Where are you?');
      await page.getByLabel('Country or territory').fill('United States');
      await page.getByRole('button',{name:/^United States US$/}).click(); await snap('03-country');
      await click('Start training');
    }else await click('Skip for now');
    await head("You're ready!");
    assert.equal(await page.getByRole('navigation',{name:'Main navigation'}).count(),0);
    assert.equal(await page.getByRole('dialog').count(),0);
    await page.waitForTimeout(360); await snap('04-arrival');
    await page.getByRole('dialog').getByRole('heading',{name:run.web?'Your next lesson':'Start with this lesson'}).waitFor();
    await page.waitForTimeout(350); await snap('05-tour');
    if(run.web) await click('Skip tour');
    else { for(let i=0;i<6;i++) await click('Next'); await click('Finish tour'); }
    const nav=page.getByRole('navigation',{name:'Main navigation'});
    await nav.getByRole('button',{name:'Study',exact:true}).click(); await head('Study');
    await nav.getByRole('button',{name:'Progress',exact:true}).click(); await head('Progress');
    await nav.getByRole('button',{name:'Menu',exact:true}).click();
    await page.getByRole('button',{name:'Replay quick tour'}).waitFor();
    await nav.getByRole('button',{name:'Train',exact:true}).click();
    await page.locator('.hs-hero').click();
    await page.getByRole('button',{name:'Start training',exact:true}).waitFor();
    await click('Start training');
    await page.locator('.hs-body.hs-paged').waitFor();
    const results=await page.evaluate(()=>window.motionTrace);
    assert.deepEqual(results.phases.slice(0,run.selected?8:4),run.selected?['welcome','setup-0','setup-1','setup-2','setup-3','setup-4','arrival','tour']:['welcome','setup-0','arrival','tour']);
    assert.equal(results.blanks,0);
    if(run.reduced)assert.deepEqual(results.animated,[]); else for(const phase of ['welcome','setup-0','arrival','tour','main'])assert(results.animated.includes(phase),phase);
    assert.deepEqual(errors,[]);
    console.log(run.id,JSON.stringify(results));
    await page.reload();
    await page.locator('.hs-app .hs-body').waitFor();
    // Native stores its local profile; the hosted tester intentionally uses a memory-only profile.
    if(run.web) await head('Welcome to Hesper');
    else assert.equal(await page.locator('[data-welcome]').count(),0);
    assert.equal(await page.getByRole('dialog').count(),0);
  }finally{
    await page.close();
    if(record) await page.video().saveAs(`${output}/${run.id}.webm`);
    await context.close();await engine.close();
  }
}
