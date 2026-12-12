import {createContext,useContext,useState} from 'react';
import {privateStore} from './private-store';
import type {Store} from './device-profile';
export const ProfileStore=createContext<Store>(privateStore);

// Native WebViews get their private localStorage. Hosted walkthroughs need their own adapter.
export function useLocalState<T>(key:string,fallback:T):[T,(value:T)=>void]{
 const store=useContext(ProfileStore);
 const [v,setV] = useState<T>(()=>{try{const item=store.getItem(key);return item===null?fallback:JSON.parse(item);}catch{return fallback;}});
 return [v,(value:T)=>{store.setItem(key,JSON.stringify(value));setV(value);}];
}
