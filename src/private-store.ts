import {Capacitor} from '@capacitor/core';
import {Directory,Encoding,Filesystem} from '@capacitor/filesystem';
import {allowedKeys,type Store} from './device-profile';
const PATHS=['hesper-profile.a.json','hesper-profile.b.json'];
let cursor=0;
const directory=Capacitor.getPlatform()==='ios'?Directory.LibraryNoCloud:Directory.Library;
const native=Capacitor.isNativePlatform();
let saved:Record<string,string>={};
let chain:Promise<void>=Promise.resolve();
let failure:unknown;
const safe=(x:unknown):x is Record<string,string>=>!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([k,v])=>allowedKeys.includes(k)&&typeof v==='string');
export async function initPrivateStore(){
 if(!native)return;
 await Filesystem.mkdir({path:'profile',directory,recursive:true}).catch(async()=>{const s=await Filesystem.stat({path:'profile',directory});if(s.type!=='directory')throw Error('Could not open private profile storage.');});
 const files=await Filesystem.readdir({path:'profile',directory});
 let recognized=0, recovered=0;
 for(const path of PATHS){
  if(!files.files.some(x=>x.name===path))continue;
  recognized++;
  try {
   const raw=await Filesystem.readFile({path:`profile/${path}`,directory,encoding:Encoding.UTF8});
   if(typeof raw.data!=='string')continue;
   const decoded=JSON.parse(raw.data);
   if(!Number.isSafeInteger(decoded?.rev)||decoded.rev<1||!safe(decoded.values))continue;
   recovered++;
   if(decoded.rev>cursor){saved=decoded.values;cursor=decoded.rev;}
  }catch{/* keep last valid slot */}
 }
 if(recognized&&!recovered)throw Error('Could not recover saved profile.');
}
function persist(){
 const values=saved;
 chain=chain.catch(()=>undefined).then(async()=>{try{const rev=cursor+1;await Filesystem.writeFile({path:`profile/${PATHS[rev%2]}`,directory,encoding:Encoding.UTF8,data:JSON.stringify({rev,values})});cursor=rev;failure=undefined;}catch(e){failure=e;dispatchEvent(new Event('hesper-storage-failed'));}});
}
export async function flushPrivateStore(){await chain;if(failure)throw failure;}
export const privateStore:Store={
 getItem:k=>native ? (saved[k]??null) : localStorage.getItem(k),
 setItem:(k,v)=>{if(!allowedKeys.includes(k))throw Error('Unknown profile field.');if(native){saved={...saved,[k]:v};persist();}else localStorage.setItem(k,v);},
 removeItem:k=>{if(native){if(Object.hasOwn(saved,k)){const next={...saved};delete next[k];saved=next;persist();}}else localStorage.removeItem(k);}
};
