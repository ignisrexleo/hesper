import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {join} from 'node:path';

// Optional browser check; no Playwright dependency is needed for npm test.
const {chromium}=await import(process.env.HESPER_PLAYWRIGHT_MODULE ?? 'playwright-core');
const target=process.env.HESPER_PAGES_URL ?? 'http://localhost:4173/';
const captureDir=process.env.HESPER_CAPTURE_DIR;
if(captureDir)await mkdir(captureDir,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH ?? '/usr/bin/google-chrome-stable'});
const number='1-800-222-1222';
const numberArt=/1-800-222-1222/;
const safety='if you can get it safely';
const cases=[['unset',null],['US','United States US'],['UK','United Kingdom GB'],['India','India IN']];

try {
 for(const width of [320,390])for(const [name,choice] of cases){
  const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
  try {
   const errors=[];
   p.setDefaultTimeout(6500);
   p.on('pageerror',error=>errors.push(error.message));
   const button=name=>p.getByRole('button',{name,exact:true});
   await p.goto(target);
   await button('All training').click();
   await button('Skip for now').click();
   if(await button('Skip tour').isVisible())await button('Skip tour').click();
   if(choice){
    await button('Menu').click();
    await button('Update training location').click();
    await p.getByRole('searchbox').fill(choice.split(' ').at(-1));
    const option=button(choice);
    await option.click();
    await button('Use this location').click();
   }
   await button('Study').click();
   await button('Injuries').click();
   await p.locator('.hs-study-library .hs-row').filter({hasText:'Poisoning and chemicals'}).click();
   const studyStep=p.locator('.hs-part').first().locator('ol > li').nth(1);
   await check(studyStep,studyStep,name,p,'Study');
   await button('Start training').click();
   await button('Next step').click();
   await p.getByText('Step 2 of 5',{exact:true}).waitFor();
   await check(p.locator('.hs-step'),p.locator('.hs-body'),name,p,'Train');
   for(let i=0;i<3;i++)await button('Next step').click();
   await button('Continue to decision').click();
   await p.getByRole('group',{name:'Answer options'}).waitFor();
   assert.deepEqual(errors,[],`${name}/${width} page errors`);
   console.log(`${name}/${width}: Study and Train pass; reached first decision`);
  }finally{await p.close();}
 }
}finally{await browser.close();}

async function check(step,area,name,page,surface){
 await step.waitFor();
 const label=`${name}/${page.viewportSize().width} ${surface}`;
 const art=area.getByAltText(numberArt);
 const text=await step.textContent();
 if(name==='US'){
  assert.ok(text.includes(number)&&text.includes(safety),`${label}: lesson number and safety condition`);
  await art.waitFor();
  await art.evaluate(img=>img.decode());
  const visibleSvg=await svgText(art);
  assert.ok(visibleSvg.includes(number)&&visibleSvg.includes(safety),`${label}: the visible SVG includes the number and full safety condition`);
 }else{
  assert.ok(!text.includes(number),`${label}: no US number in lesson text`);
  const artwork=area.locator('img.hs-lesson-art');
  assert.equal(await art.count(),0,`${label}: no US number in alternative text`);
  if(name==='UK'){
   assert.match(text,/if safe, but do not delay the call/);
   for(const img of await artwork.all())assert.ok(!(await svgText(img)).includes(number),`${label}: no US number in UK artwork`);
  }else{
   assert.equal(await artwork.count(),0,`${label}: localized Poison Control step should be text-only`);
   assert.ok(text.includes('a local poison information service')&&text.includes(safety),`${label}: generic service and full safety condition`);
  }
 }
 if(captureDir){
  await step.scrollIntoViewIfNeeded();
  await page.screenshot({path:join(captureDir,`Hesper-poison-${surface}-${name}-${page.viewportSize().width}.png`)});
 }
}

async function svgText(art){
 return art.evaluate(async img=>{
  await img.decode();
  const source=await fetch(img.currentSrc);
  if(!source.headers.get('content-type')?.includes('svg'))return '';
  const svg=new DOMParser().parseFromString(await source.text(),'image/svg+xml');
  return [...svg.querySelectorAll('text')].map(line=>line.textContent).join(' ');
 });
}
