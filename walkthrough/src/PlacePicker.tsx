import React, {useState} from 'react';
import {filterCountries,matchTerritory} from './territory';
export function PlacePicker({value,onChange}:{value:string,onChange:(code:string)=>void}) {
 const [query,setQuery]=useState('');
 const [showAll,setShowAll]=useState(false);
 const options=filterCountries(query);
 const exact=matchTerritory(query);
 const choose=(code:string)=>{onChange(code);setQuery('');setShowAll(false);};
 return <div className="hs-place">
  <label className="hs-eyebrow" htmlFor="hs-place-search">Country or territory</label>
  <input id="hs-place-search" className="hs-btn" type="search" placeholder="Search by name or code" value={query} onChange={e=>setQuery(e.target.value)} />
  {exact.status==='ambiguous' && <p className="hs-p" role="status">Choose which place you mean.</p>}
  {(query.trim() || showAll) ? <div className="hs-place-results" aria-label="Matching places">{options.length ? options.map(o=><button type="button" className="hs-row" key={o.code} aria-pressed={value===o.code} onClick={()=>choose(o.code)}><span className="t">{o.label}</span><span className="p">{o.code}</span></button>) : <p className="hs-p" role="status">No matching place. Try another name or code.</p>}</div> : <button className="hs-link" type="button" onClick={()=>setShowAll(true)}>Browse all places</button>}
 </div>;
}
