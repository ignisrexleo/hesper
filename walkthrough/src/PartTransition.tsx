import React,{useEffect} from 'react';

export type PartMoment = {part:number;title:string};
export const PART_TRANSITION_MS = 1750;

export function PartTransition({moment,onFinish}:{moment:PartMoment;onFinish:()=>void}) {
 useEffect(()=>{
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  if(preference.matches){onFinish();return;}
  const changed=(event:MediaQueryListEvent)=>{if(event.matches)onFinish();};
  preference.addEventListener('change',changed);
  const timer=window.setTimeout(onFinish,PART_TRANSITION_MS);
  return ()=>{window.clearTimeout(timer);preference.removeEventListener('change',changed);};
 },[onFinish]);
 return <div className="hs-part-transition">
  <div className="hs-part-transition-kicker">Up next · Part {moment.part}</div>
  <h1>{moment.title}</h1>
  <button type="button" onClick={onFinish} className="hs-part-transition-forward" aria-label="Skip transition and start part">
   <svg viewBox="0 0 24 24" width="32" height="32" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>
  </button>
 </div>;
}
