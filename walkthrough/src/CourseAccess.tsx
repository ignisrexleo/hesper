import {moveScreen} from './motion';
import React, {useState} from 'react';
import { MODULES, type Mod } from './cards';
import {useEnglish} from './EnglishLanguage';
import {englishSpelling} from './us-language';
import {supportedModule} from './regional-training';
import { FREE_MODULE } from './access';
import './course-access.css';

const GOALS:Record<string,readonly [string,string,string]> = {
  'first-aider':['Approach safely and explain how you can help','Check for immediate threats','Recheck and pass on useful information'],
  'opioid-overdose':['Recognise when breathing changes may indicate an overdose','Give helpers clear jobs while emergency care starts','Keep checking and report changes to responders'],
  pets:['Approach an injured pet without being bitten','Help a choking dog or cat safely','Know when a pet needs the vet straight away'],
  'major-injury':['Spot internal bleeding even without an open wound','Control severe bleeding before looking for a separated part','Keep a separated part cool without letting it freeze'],
  'eye-injury':['Care for a loose speck without rubbing the eye','Recognise high-speed or penetrating injury','Tell a chemical splash from an object stuck in the eye'],
  'face-injury':['Apply steady pressure for a nosebleed','Get help when bleeding will not stop','Protect a knocked-out tooth until dental care'],
  'child-illness':['Recognise urgent changes in breathing and alertness','Know when a fever or poor feeding needs help','Explain what changed to a healthcare team'],
  'bites-stings':['Remove a stinger or tick safely','Care for bites and stings','Recognise a serious allergic reaction'],
  'minor-injuries':['Stop, clean and cover a small wound','Treat a bruise safely','Know which small-looking wounds need medical help'],
  fainting:['Help someone who feels faint','Check and position someone who has fainted','Know when to call for emergency help'],
  burns:['Cool a thermal burn safely','Know when a burn needs urgent help','Adapt care for a child with a scald'],
  recovery:['Recognise when the recovery position is appropriate','Decide when an injury changes what you do','Keep checking the person after turning them'],
  choking:['Tell mild choking from severe choking','Practise decisions for adults and children','Know when to get emergency help'],
  bleeding:['Recognise life-threatening bleeding','Choose what to do in different situations','Adapt when equipment or help is limited'],
  'cpr-child':['Recognise when a child needs CPR','Practise child-specific decisions','Know how to work with another helper'],
  'cpr-baby':['Recognise when a baby needs CPR','Practise infant-specific decisions','Know what to ask a helper to do'],
  'choking-baby':['Recognise severe choking in a baby','Practise infant-specific decisions','Know when to get emergency help'],
  shock:['Recognise the warning signs of shock','Decide what help the person needs','Respond when an injury changes the situation'],
  'heart-stroke':['Recognise signs of a heart attack or stroke','Decide when to get urgent help','Know what information to pass on'],
  seizures:['Recognise what needs attention during a seizure','Decide when to get urgent help','Practise what to check when it ends'],
  asthma:['Recognise when breathing trouble is getting worse','Support someone during an asthma emergency','Decide when to get urgent help'],
  fractures:['Recognise a possible bone or joint injury','Practise decisions for fractures and sprains','Decide how urgently to get help'],
  allergy:['Recognise signs of a severe allergic reaction','Practise decisions around an adrenaline auto-injector','Know what to tell emergency services'],
  diabetic:['Recognise a possible low-blood-sugar emergency','Decide what is safe in different situations','Know when to get urgent help'],
  'head-spine':['Recognise a possible head or spine injury','Practise decisions when the person stops responding','Know what to tell emergency services'],
  electric:['Recognise when an electrical scene is unsafe','Decide what you can safely do before help arrives','Practise what to check once it is safe'],
  'heat-cold':['Recognise serious heat- and cold-related illness','Practise decisions in different settings','Decide when to get urgent help'],
  poisoning:['Recognise a possible poisoning or chemical injury','Decide what information to gather safely','Know when to get urgent help'],
  drowning:['Recognise when someone in water needs help','Decide how to help without putting yourself at risk','Practise decisions after rescue'],
};

export function CourseLock(){return <svg className="hs-access-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/></svg>}
export function AccessBadge({included=false}:{included?:boolean}){return <span className={'hs-access-badge'+(included?' included':'')}>{!included && <CourseLock/>}{included?'Included':'Locked'}</span>}

export function AccessModuleRow({mod,included,onOpen}:{mod:Mod;included:boolean;onOpen:()=>void}) {return <button className="hs-row hs-access-module" onClick={onOpen}><span className="n" aria-hidden="true">{MODULES.indexOf(mod)+1}</span><span className="t">{mod.title}</span><AccessBadge included={included}/><span className="hs-access-chevron" aria-hidden="true">›</span></button>}

export function LockedModule({mod,onBack,onUnlock,country,backLabel}:{country:string;mod:Mod;backLabel:string;onBack:()=>void;onUnlock:()=>void}){
 const style=useEnglish();
 const goals = GOALS[mod.id];
 return <div className="hs-body hs-access-body" key={mod.id}>
   <div className="hs-access-heading"><AccessBadge/><h1 className="hs-h1">{mod.title}</h1><p className="hs-p">{mod.blurb}.</p></div>
   <section className="hs-access-panel" aria-label={englishSpelling("What you’ll practise",style)}><h2>{englishSpelling("What you’ll practise",style)}</h2><ul>{goals?.map(goal=><li key={goal}>{englishSpelling(country==='US' && mod.id==='allergy' ? goal.replace('adrenaline','epinephrine') : goal,style)}</li>)}</ul></section>
   <div className="hs-access-actions"><button className="hs-btn pri" onClick={()=>moveScreen(()=>onUnlock?.())}>Unlock</button><button className="hs-btn" onClick={()=>moveScreen(()=>onBack?.())}>{backLabel}</button></div>
 </div>
}

export function UnlockCourse({onBack,onKeep,country,onUnlock,returnLabel,overviewLabel}:{country:string;returnLabel:string;overviewLabel:string;onBack:()=>void;onKeep:()=>void;onUnlock?:()=>void}){
 const [notice,setNotice]=useState('');
 const price=country==='United Kingdom'?'£7.99':country==='US'?'$9.99':null;
 return <div className="hs-body hs-access-body">
   <div className="hs-access-heading"><AccessBadge/><h1 className="hs-h1">Unlock all training</h1><p className="hs-p">{onUnlock?'Every module, scenario and quiz.':'One purchase. No subscription.'}</p></div>
   <section className="hs-access-panel" aria-label="What’s included"><h2>What’s included</h2><ul><li>{MODULES.filter(m=>m.id!==FREE_MODULE&&supportedModule(m.id,country)).length} more first-aid modules{', including child and baby CPR'}</li><li>More scenarios for different settings</li><li>Rapid-fire quiz and scheduled review across the course</li></ul></section>
   <div className="hs-access-actions"><button className="hs-btn pri" onClick={()=>onUnlock?moveScreen(onUnlock):setNotice('Purchases are turned off. No charge was made.')}>{price ? `Unlock for ${price}` : 'Unlock all training'}</button><p className="hs-p">One-time purchase. Lifetime access.</p>{onUnlock&&<p className="hs-access-price">Preview only. No payment is taken; the app store confirms the exact price for your country.</p>}<button className="hs-btn hs-access-back" onClick={()=>moveScreen(()=>onKeep?.())}>{returnLabel}</button><button className="hs-link hs-access-prev" onClick={()=>moveScreen(()=>onBack?.())}>{overviewLabel}</button><p className="hs-access-notice" role="status">{notice}</p></div>
 </div>
}
