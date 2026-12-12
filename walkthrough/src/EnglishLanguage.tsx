import React, {createContext,useContext} from 'react';
import {type EnglishStyle} from './english-profile';
import {englishText,englishSetting} from './us-language';
export const EnglishContext=createContext<EnglishStyle>('en-001');
export const useEnglish=()=>useContext(EnglishContext);
export const englishQuestion=<T extends {q:string;o:string[];why:string}>(q:T,style:EnglishStyle):T=>({...q,q:englishText(q.q,style),o:q.o.map(o=>englishText(o,style)),why:englishText(q.why,style)});
export function EnglishLabel({id}:{id:string}){return <>{englishSetting(id,useEnglish())}</>;}
