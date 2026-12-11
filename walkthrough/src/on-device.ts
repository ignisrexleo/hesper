import {useState} from 'react';
import {privateStore} from './private-store';

// Native WebViews get their private localStorage. Hosted walkthroughs need their own adapter.
export function useLocalState<T>(key:string,fallback:T):[T,(value:T)=>void]{
 const [v,setV] = useState<T>(()=>{try{const item=privateStore.getItem(key);return item===null?fallback:JSON.parse(item);}catch{return fallback;}});
 return [v,(value:T)=>{privateStore.setItem(key,JSON.stringify(value));setV(value);}];
}
