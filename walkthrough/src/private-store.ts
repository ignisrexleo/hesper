import type { Store } from './device-profile';
const values = new Map<string,string>();
const writers = new Map<string,(raw:string|null)=>void>();
export function attachProfileField(key:string,raw:string|null,write:(raw:string|null)=>void){
 if(raw===null)values.delete(key);else values.set(key,raw);
 writers.set(key,write);
 return ()=>{ if(writers.get(key)===write)writers.delete(key); };
}
export const privateStore:Store={
 getItem:key=>values.get(key)??null,
 setItem:(key,raw)=>{const write=writers.get(key);if(!write)throw Error('Still opening training profile.');values.set(key,raw);write(raw);},
 removeItem:key=>{const write=writers.get(key);if(!write)throw Error('Still opening training profile.');values.delete(key);write(null);},
};
