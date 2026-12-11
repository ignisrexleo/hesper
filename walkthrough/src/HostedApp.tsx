import React, { useLayoutEffect, useState } from 'react';
import { useLocalState } from '@instinct/files';
import { App } from './App';
import { allowedKeys } from './device-profile';
import { attachProfileField } from './private-store';

// Files saves device-local fields by File and viewer, rather than by a revision URL.
// Hydrate the whole profile before App reads defaults or starts the quick tour.
function Field({name, update}: {name:string; update:(name:string, status:string)=>void}) {
  const [raw,write,saved] = useLocalState<string|null>(name,null);
  useLayoutEffect(()=> {
    if (!saved.ready) return;
    return attachProfileField(name,raw,write);
  },[name,saved.ready,raw,write]);
  useLayoutEffect(()=> { if (saved.ready) update(name,saved.status); },[name,saved.ready,saved.status,update]);
  return null;
}
export function HostedApp() {
  const [states,setStates] = useState<Record<string,string>>({});
  const update = React.useCallback((name:string,status:string)=>setStates(prev=>prev[name]===status?prev:{...prev,[name]:status}),[]);
  const ready=allowedKeys.every(key=>Object.hasOwn(states,key));
  const statuses=Object.values(states);
  const memory=statuses.some(s=>s==='memory');
  const saveFailed=statuses.some(s=>!['memory','saved','saving'].includes(s));
  return <>{allowedKeys.map(name=><Field name={name} update={update} key={name}/>)}
    {ready ? <>
      {(memory || saveFailed) && <p className="hs-storage-status" role="status">{saveFailed ? 'Some of your progress couldn’t be saved. Keep Hesper open to continue this session.' : 'Progress from this session won’t be saved when you close or restart Hesper.'}</p>}
      <App />
    </> : <p className="hs-storage-status" role="status">Opening your training profile…</p>}
  </>;
}
