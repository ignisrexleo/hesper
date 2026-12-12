import React from 'react';
import {countryLabel} from './territory';
import contacts from './dispatch.json' with { type: 'json' };

type Dispatch={heading?:string;number?:string;note?:string;source:string;authority:string};
export const dispatch:Record<string,Dispatch>=contacts;
const RCMP='https://rcmp.ca/en/nunavut/corporate-information/contact-nunavut-rcmp';
const CRTC='https://crtc.gc.ca/eng/phone/911/can.htm';
const IQALUIT='https://iqaluit.ca/departments/emergency-services';
export const emergencyFor = (code:string, area:string):Dispatch|undefined => {
 if(code!=='CA')return dispatch[code];
 if(area==='iqaluit')return {heading:'Iqaluit fire and ambulance',number:'867-979-4422',note:'For Iqaluit only. Nunavut does not have 911 service.',source:IQALUIT,authority:'City of Iqaluit'};
 if(area==='nunavut')return {heading:'Nunavut emergency assistance',number:'1-867-979-1111',note:'Nunavut does not have 911. Use your community’s fire or ambulance number if you know it. If you don’t, call this RCMP emergency line for help.',source:RCMP,authority:'Nunavut RCMP'};
 if(area==='elsewhere')return {number:'911 where available',note:'Most of Canada has 911. In places without service, use the local emergency number.',source:CRTC,authority:'CRTC'};
 return {note:'Choose your area to see the right contact. Nunavut does not have 911.',source:RCMP,authority:'Nunavut RCMP'};
};
export function EmergencyPanel({code,area,setArea,clear}:{code:string;area:string;setArea:(s:string)=>void;clear:()=>void}){
 const item=emergencyFor(code,area);
 return <div className="hs-emergency" aria-live="polite">
  {code && <div className="hs-contact-title"><h2>{countryLabel(code)}</h2><button className="hs-contact-clear" type="button" aria-label="Clear selected location" onClick={clear}>Clear</button></div>}
  {!code && <div className="hs-eyebrow">Emergency ambulance</div>}
  {item?.number && code!=='CA' && <p className="hs-emergency-number">{item.number}</p>}
  {code && item?.heading && <div className="hs-eyebrow">{item.heading}</div>}
  {code==='CA' && <><label className="hs-p" htmlFor="hs-dispatch-area">Where in Canada?</label><select className="hs-btn" id="hs-dispatch-area" value={area} onChange={e=>setArea(e.target.value)}><option value="">Choose an area</option><option value="iqaluit">Iqaluit, Nunavut</option><option value="nunavut">Elsewhere in Nunavut</option><option value="elsewhere">Outside Nunavut</option></select></>}
  {item?.number && code==='CA' && <p className="hs-emergency-number">{item.number}</p>}
  {code && <p className="hs-p hs-location-explain">Location sets your emergency contact.</p>}
  {item?.note && <p className="hs-p">{item.note}</p>}
  {item ? <a className="hs-source" href={item.source} target="_blank" rel="noreferrer">Source: {item.authority}</a> : <p className="hs-p">{code ? `No ambulance number verified here for ${countryLabel(code)}. Check with local emergency services or a local hospital before you need it.` : 'Choose the place you are in to see its emergency contact.'}</p>}
 </div>;
}
