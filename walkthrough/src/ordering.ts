import {priority,type Profile} from './persona.ts';
export function recommendModule<T extends {id:string}>(open:readonly T[],profile:Profile,fallback:T):T{
 if(open.some(x=>x.id==='cpr-adult'))return open.find(x=>x.id==='cpr-adult')!;
 return [...open].sort((a,b)=>priority(b.id,profile)-priority(a.id,profile))[0]??fallback;
}
