import React, {useId,useState,type ReactNode} from 'react';
import {emptyContext,environments,type Channel,type Environment,type Equipment,type TrainingContext,type TrainingContexts} from '../src/training-context';
import './equipment-check.css';

const settingLabels: Record<Environment,string> = {home:'At home', land:'Other places on land','airliner-passenger':'Flying as a passenger','vessel-passenger':'On a boat as a passenger','vessel-operator':'Operating a boat','offshore-installation':'On an offshore installation','remote-land':'In a remote area on land'};
const kitLabels: Record<Equipment,string> = {'standard-dressing':'Standard dressing','clean-cloth':'Clean cloth','haemostatic-dressing':'Bleeding-control dressing','commercial-tourniquet':'Manufactured tourniquet'};
const kitOrder: Equipment[] = ['standard-dressing','clean-cloth','haemostatic-dressing','commercial-tourniquet'];
const channelLabels: Record<Channel,string> = {phone:'A phone with a connection','marine-radio':'A marine radio','site-plan':'Your site emergency plan','remote-plan':'A way to get help without phone service'};
const channelSettings: Record<Channel, readonly Environment[]> = {phone:['home','land','vessel-operator','remote-land'],'marine-radio':['vessel-operator'],'site-plan':['offshore-installation'],'remote-plan':['remote-land']};
const suggested = (p: string): Environment[] => p==='At home'?['home']:p==='In the air'?['airliner-passenger']:p==='On or near water'?['vessel-passenger','vessel-operator','offshore-installation']:p==='Farms or remote outdoors'?['remote-land','land']:['land'];
type Evidence=NonNullable<TrainingContext['equipment'][Equipment]>;
const options: readonly [Evidence,string][] = [['available','Usually'],['unavailable','No'],['unknown','Not sure']];
type Item={category:'equipment';key:Equipment}|{category:'channels';key:Channel};
const equipmentItems=kitOrder.map((key):Item=>({category:'equipment',key}));
const channelItems=(Object.keys(channelLabels) as Channel[]).map((key):Item=>({category:'channels',key}));
const labelFor=(item:Item)=>item.category==='equipment'?kitLabels[item.key]:channelLabels[item.key];
const answerFor=(context:TrainingContext|undefined,item:Item)=>item.category==='equipment'?context?.equipment[item.key]:context?.channels[item.key];

function DisclosurePanel({id,open,children}:{id:string;open:boolean;children:ReactNode}){
 return <div id={id} className="hs-kit-reveal" data-open={open} inert={!open} aria-hidden={!open||undefined}>
   <div className="hs-kit-reveal-inner">{children}</div>
 </div>;
}
export function EquipmentSettings(props:Parameters<typeof EquipmentCheck>[0]){
 const id=useId(); const [open,setOpen]=useState(false);
 return <div className="hs-context hs-kit-context">
   <button type="button" className="hs-kit-item" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(!open)}>Equipment and settings<span className="hs-kit-indicator" aria-hidden="true" /></button>
   <DisclosurePanel id={id} open={open}><EquipmentCheck {...props}/></DisclosurePanel>
 </div>;
}

export const hasEquipmentDetails=(value:TrainingContexts)=>value.some(c=>[...Object.values(c.equipment),...Object.values(c.channels)].some(v=>v!=='unknown'));
export function EquipmentCheck({value,onChange,places}:{value:TrainingContexts;onChange:(v:TrainingContexts)=>void;places:string[]}){
 const id=useId();
 const [open,setOpen]=useState<string|null>(null);
 const [more,setMore]=useState(false);
 const [helpOpen,setHelpOpen]=useState(false);
 // Opening a new screen may re-rank suggestions, but saving in place must not hide other settings.
 const [priorEnvironments]=useState(()=>value.map(v=>v.environment));
 const preferred=new Set([...places.flatMap(suggested),...priorEnvironments]);
 const update=(item:Item,environment:Environment,answer:Evidence)=>{
   const current=value.find(c=>c.environment===environment);
   if ((answerFor(current,item)??'unknown')===answer) return;
   const old=current??emptyContext(environment);
   const next=item.category==='equipment'?{...old,equipment:{...old.equipment,[item.key]:answer}}:{...old,channels:{...old.channels,[item.key]:answer}};
   onChange(environments.flatMap(e=>e===environment?[next]:value.filter(c=>c.environment===e)));
 };
 const row=(item:Item)=>{
   const name=labelFor(item), expanded=open===item.key, panel=`${id}-${item.key}`;
   const allowed=item.category==='equipment'?environments:channelSettings[item.key];
   const shortlist=allowed.filter(e=>preferred.has(e));
   const visible=shortlist.length?shortlist:allowed;
   const other=allowed.filter(e=>!visible.includes(e));
   const count=value.filter(c=>{const a=answerFor(c,item);return a&&a!=='unknown';}).length;
   const setting=(environment:Environment)=>{
     const current=answerFor(value.find(c=>c.environment===environment),item)??'unknown';
     return <div className="hs-kit-setting" key={environment}>
       <div>{settingLabels[environment]}</div>
       <div className="hs-kit-choices" role="group" aria-label={`${name}: ${settingLabels[environment]}`}>
         {options.map(([answer,word])=><button type="button" key={answer} aria-pressed={current===answer} onClick={()=>update(item,environment,answer)}>{word}</button>)}
       </div>
     </div>;
   };
   return <div className="hs-kit-card" key={item.key}>
     <button type="button" className="hs-kit-item" aria-expanded={expanded} aria-controls={panel} onClick={()=>{setOpen(expanded?null:item.key);if(!expanded)setMore(false);}}>
       <span>{name}</span><small data-saved={count>0} aria-hidden={count===0||undefined}>{count} saved</small><span className="hs-kit-indicator" aria-hidden="true" />
     </button>
     <DisclosurePanel id={panel} open={expanded}>
       <div className="hs-kit-panel">
         <p>Usually within reach?</p>
         {visible.map(setting)}
         {other.length>0&&<>
           <button type="button" className="hs-link hs-kit-more" aria-expanded={expanded&&more} aria-controls={`${panel}-other`} onClick={()=>setMore(!more)}>{expanded&&more?'Show fewer settings':'Show other settings'}</button>
           <DisclosurePanel id={`${panel}-other`} open={more&&expanded}>{other.map(setting)}</DisclosurePanel>
         </>}
       </div>
     </DisclosurePanel>
   </div>;
 };
 return <div className="hs-kit">
   <p className="hs-kit-help">Optional. Open an item to say where you can usually reach it. Leave anything you're unsure about.</p>
   {equipmentItems.map(row)}
   <div className="hs-kit-help-access">
     <button type="button" className="hs-kit-item" aria-expanded={helpOpen} aria-controls={`${id}-help`} onClick={()=>setHelpOpen(!helpOpen)}><span>Ways to get help</span><span className="hs-kit-indicator" aria-hidden="true" /></button>
     <DisclosurePanel id={`${id}-help`} open={helpOpen}>{channelItems.map(row)}</DisclosurePanel>
   </div>
 </div>;
}
