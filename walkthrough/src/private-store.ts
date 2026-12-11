import type {Store} from './device-profile';
const memory:Record<string,string>={};
const safe={
 get:(k:string)=>{try{return localStorage.getItem(k);}catch{return memory[k]??null;}},
 set:(k:string,v:string)=>{memory[k]=v;try{localStorage.setItem(k,v);}catch{/* sandboxed preview */}},
 del:(k:string)=>{delete memory[k];try{localStorage.removeItem(k);}catch{/* sandboxed preview */}},
};
export async function initPrivateStore(){}
export async function flushPrivateStore(){}
export const privateStore:Store={getItem:safe.get,setItem:safe.set,removeItem:safe.del};
