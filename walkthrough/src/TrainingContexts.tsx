import React, {useState} from 'react';
import {useBoundedSelectionPill} from './nav-motion';
import {useEnglish} from './EnglishLanguage';
import {englishSpelling} from './us-language';
import {emptyContext, environments, equipment, type TrainingContexts as Contexts, type Environment, type Channel, type Equipment} from './training-context';

const ENV: Record<Environment,string> = {home:'At home', land:'On land', 'airliner-passenger':'Flying as a passenger', 'vessel-passenger':'On a boat as a passenger', 'vessel-operator':'Operating a boat', 'offshore-installation':'On an offshore installation', 'remote-land':'In a remote area on land'};
const KIT: Record<Equipment,string> = {'commercial-tourniquet':'Manufactured tourniquet','haemostatic-dressing':'Bleeding-control dressing','standard-dressing':'Standard dressing','clean-cloth':'Clean cloth'};
const CHANNEL: Record<Channel,string> = {phone:'A phone with a connection','marine-radio':'A marine radio','site-plan':'Your site emergency plan','remote-plan':'A way to raise help without phone service'};
const routeFields: Record<Environment, Channel[]> = {home:['phone'],land:['phone'],'airliner-passenger':[],'vessel-passenger':[],'vessel-operator':['marine-radio','phone'],'offshore-installation':['site-plan'],'remote-land':['phone','remote-plan']};

type Choice = 'available'|'unavailable'|'unknown';
const OPTIONS: readonly Choice[] = ['available','unavailable','unknown'];

function ChoiceRow({label,selected,onSelect}:{label:string;selected:Choice;onSelect:(v:Choice)=>void}) {
  const {track,pill}=useBoundedSelectionPill(OPTIONS.indexOf(selected));
  return <div className="hs-context-item"><span>{label}</span>
    <div ref={track} className="hs-seg hs-choice-options" role="group" aria-label={label}>
      <span ref={pill} className="hs-choice-pill" aria-hidden="true" />
      {OPTIONS.map(v=><button type="button" key={v} aria-pressed={selected===v} onClick={()=>onSelect(v)}>{v==='available'?'Usually':v==='unavailable'?'No':'Not sure'}</button>)}
    </div></div>;
}

export function ContextFields({value,onChange}:{value:Contexts;onChange:(value:Contexts)=>void}) {
  const style=useEnglish();
  const [environment,setEnvironment]=useState<Environment>('home');
  const current=value.find(x=>x.environment===environment)??emptyContext(environment);
  const save=(category:'equipment'|'channels', key:string, state:Choice)=>{
    const next={...current,[category]:{...current[category],[key]:state}};
    onChange([...value.filter(x=>x.environment!==environment),next].sort((a,b)=>environments.indexOf(a.environment)-environments.indexOf(b.environment)));
  };
  return <>
    <label className="hs-context-field">Practice setting<select value={environment} onChange={e=>setEnvironment(e.target.value as Environment)}>{environments.map(x=><option key={x} value={x}>{ENV[x]}</option>)}</select></label>
    <h2 className="hs-eyebrow">Equipment you can access</h2>
    {equipment.map(k=><ChoiceRow key={k} label={englishSpelling(KIT[k],style)} selected={current.equipment[k]??'unknown'} onSelect={v=>save('equipment',k,v)}/>)}
    {routeFields[environment].length>0 && <h2 className="hs-eyebrow">How you can get help</h2>}
    {routeFields[environment].map(k=><ChoiceRow key={k} label={englishSpelling(CHANNEL[k],style)} selected={current.channels[k]??'unknown'} onSelect={v=>save('channels',k,v)}/>)}
  </>;
}

export function TrainingContexts({value,onChange}:{value:Contexts;onChange:(value:Contexts)=>void}) {
  return <details className="hs-context"><summary>Equipment and settings</summary>
    <p className="hs-p">Optional. Tell us what you usually have in each setting. Answer for each item separately. Not having a tourniquet does not mean you lack a first-aid dressing. You can leave anything as Not sure.</p>
    <ContextFields value={value} onChange={onChange}/>
  </details>;
}
