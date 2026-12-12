import React, {useState} from 'react';
import {useBoundedSelectionPill} from './nav-motion';
import {useEnglish} from './EnglishLanguage';
import {englishSpelling} from './us-language';
import {emptyContext, environments, equipment, type TrainingContexts as Contexts, type Environment, type Channel, type Equipment} from './training-context';

const ENV: Record<Environment,string> = {home:'At home', land:'On land', 'airliner-passenger':'Flying as a passenger', 'vessel-passenger':'On a boat as a passenger', 'vessel-operator':'Operating a boat', 'offshore-installation':'On an offshore installation', 'remote-land':'In a remote area on land'};
const KIT: Record<Equipment,string> = {'commercial-tourniquet':'Manufactured tourniquet','haemostatic-dressing':'Bleeding-control dressing','standard-dressing':'Standard dressing','clean-cloth':'Clean cloth'};
const CHANNEL: Record<Channel,string> = {phone:'A phone with a connection','marine-radio':'A marine radio','site-plan':'Your site emergency plan','remote-plan':'A way to raise help without phone service'};
const routeFields: Record<Environment, Channel[]> = {home:['phone'],land:['phone'],'airliner-passenger':[],'vessel-passenger':[],'vessel-operator':['marine-radio','phone'],'offshore-installation':['site-plan'],'remote-land':['phone','remote-plan']};
export function TrainingContexts({value,onChange}:{value:Contexts;onChange:(value:Contexts)=>void}) {
 const style=useEnglish();
 const [environment,setEnvironment]=useState<Environment>('home');
 const current=value.find(x=>x.environment===environment)??emptyContext(environment);
 const save=(category:'equipment'|'channels', key:string, state:'available'|'unavailable'|'unknown')=>{
   const next={...current,[category]:{...current[category],[key]:state}};
   onChange([...value.filter(x=>x.environment!==environment),next].sort((a,b)=>environments.indexOf(a.environment)-environments.indexOf(b.environment)));
 };
 const choices=(label:string,selected:'available'|'unavailable'|'unknown',onSelect:(v:'available'|'unavailable'|'unknown')=>void)=><div className="hs-context-item" key={label}><span>{label}</span><div className="hs-seg" role="group" aria-label={label}>{(['available','unavailable','unknown'] as const).map(v=><button type="button" key={v} aria-pressed={selected===v} onClick={()=>onSelect(v)}>{v==='available'?'Usually':v==='unavailable'?'No':'Not sure'}</button>)}</div></div>;
 return <details className="hs-context"><summary>Equipment and settings</summary>
  <p className="hs-p">Optional. Tell us what you usually have in each setting. Answer for each item separately. Not having a tourniquet does not mean you lack a first-aid dressing. You can leave anything as Not sure.</p>
  <label className="hs-context-field">Practice setting<select value={environment} onChange={e=>setEnvironment(e.target.value as Environment)}>{environments.map(x=><option key={x} value={x}>{ENV[x]}</option>)}</select></label>
  <h2 className="hs-eyebrow">Equipment you can access</h2>
  {equipment.map(k=>choices(englishSpelling(KIT[k],style), current.equipment[k]??'unknown',v=>save('equipment',k,v)))}
  {routeFields[environment].length>0 && <h2 className="hs-eyebrow">How you can get help</h2>}
  {routeFields[environment].map(k=>choices(englishSpelling(CHANNEL[k],style),current.channels[k]??'unknown',v=>save('channels',k,v)))}
 </details>;
}

export function HomeKitPrompt({value,onChange}:{value:Contexts;onChange:(value:Contexts)=>void}) {
 const home=value.find(c=>c.environment==='home')??emptyContext('home');
 const selected=home.equipment['commercial-tourniquet']??'unknown';
 const choose=(v:'available'|'unavailable'|'unknown')=>onChange([...value.filter(c=>c.environment!=='home'),{...home,equipment:{...home.equipment,'commercial-tourniquet':v}}]);
 const options = ['available','unavailable','unknown'] as const;
 const {track,pill}=useBoundedSelectionPill(options.indexOf(selected));
 return <div className="hs-context-item"><span>Do you usually have a manufactured tourniquet at home?</span>
  <div ref={track} className="hs-seg hs-home-kit-options" role="group" aria-label="Do you usually have a manufactured tourniquet at home?">
   <span ref={pill} className="hs-home-kit-pill" aria-hidden="true" />
   {options.map(v=><button type="button" key={v} aria-pressed={selected===v} onClick={()=>choose(v)}>{v==='available'?'Yes':v==='unavailable'?'No':'Not sure'}</button>)}
  </div></div>;
}
