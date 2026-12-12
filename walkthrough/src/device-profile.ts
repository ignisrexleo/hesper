import { REVIEW_INVITE_KEY, validReviewInvite } from './review-invite.ts';
import { RETENTION_KEY, validReviewHistory } from './retention.ts';
import {validTrainingDays} from './streak.ts';
import {validEnglishStyle} from './english-profile.ts';
import {validTrainingContexts} from './training-context.ts';
export const deviceKeys = {
 // Legacy wording keys remain valid for older backups, but no longer drive wording.
 languageTerritory:'hs.language-territory.v1',englishOverride:'hs.english-override.v1',onboardingCountry:'hs.onboarding-country.v1',guidance:'hs.training-guidance.v1',trainingPlace:'hs.training-place.v1',contexts:'hs.training-contexts.v1',haptics:'hs.haptics.v1', family:'hs.fam.v2', theme:'hs.mode.v2', place:'hs.place.v2', legacyPlace:'hs.country.v1', area:'hs.dispatch-area.v1',
 streakDays:'hs.streak-days.v1',progress:'hs.prog.v1', setup:'hs.setup.v1', places:'hs.places.v1', around:'hs.around.v1', tour:'hs.tour.v1', quickTour:'hs.quick-tour.v2',
 scenarioVisits:'hs.scenario-visits.v1', stats:'hs.stats.v1', retention:RETENTION_KEY, reviewInvite:REVIEW_INVITE_KEY
} as const;
export const allowedKeys = Object.values(deviceKeys) as string[];
export type ProfileSnapshot={schema:1; createdAt:string; profile:Record<string,unknown>};
export type Store=Pick<Storage,'getItem'|'setItem'|'removeItem'>;
const str=(v:unknown)=>typeof v==='string' && v.length <= 120;
const list=(v:unknown)=>Array.isArray(v) && v.length<=32 && v.every(str);
const obj=(v:unknown):v is Record<string,unknown>=>!!v && typeof v==='object' && !Array.isArray(v) && Object.keys(v).length<=200;
const timestamp=(v:unknown)=>str(v) && Number.isFinite(Date.parse(v as string));
const count=(v:unknown)=>Number.isSafeInteger(v) && Number(v)>=0 && Number(v)<=100000;
const check=(k:string,v:unknown):boolean=>{
 switch(k){
 case deviceKeys.places: case deviceKeys.around:return list(v);
 case deviceKeys.streakDays:return v===null||validTrainingDays(v);
 case deviceKeys.trainingPlace: case deviceKeys.onboardingCountry: case deviceKeys.languageTerritory:return v===''||(typeof v==='string'&&/^[A-Z]{2}$/.test(v));
 case deviceKeys.englishOverride:return v===''||validEnglishStyle(v);
 case deviceKeys.guidance:return v===''||v==='US'||v==='GB'||v==='COMMON';
 case deviceKeys.contexts:return validTrainingContexts(v);
 case deviceKeys.haptics: case deviceKeys.setup: case deviceKeys.tour: case deviceKeys.quickTour:return typeof v==='boolean';
 case deviceKeys.family:return ['navy','delft','sage','plum'].includes(String(v));
 case deviceKeys.theme:return ['light','dark'].includes(String(v));
 case deviceKeys.area:return ['','iqaluit','nunavut','elsewhere'].includes(String(v));
 case deviceKeys.place:return v===null || v==='' || (typeof v==='string' && /^[A-Z]{2}$/.test(v));
 case deviceKeys.legacyPlace:return str(v);
 case deviceKeys.retention:return validReviewHistory(v);
 case deviceKeys.reviewInvite:return validReviewInvite(v);
 case deviceKeys.progress:return obj(v)&&Object.values(v).every(x=>typeof x==='boolean'||timestamp(x));
 case deviceKeys.scenarioVisits:return obj(v)&&Object.values(v).every(count);
 case deviceKeys.stats:return obj(v)&&Object.values(v).every(x=>obj(x)&&Object.keys(x).sort().join(',')==='best,last,runs'&&count(x.runs)&&count(x.best)&&Number(x.best)<=100&&str(x.last));
 default:return false;
 }
};
export function parseSnapshot(value:unknown):ProfileSnapshot {
 if(!obj(value)||value.schema!==1||!timestamp(value.createdAt)||!obj(value.profile)||!Object.entries(value.profile).every(([k,v])=>check(k,v))) throw Error('This is not a supported Hesper backup.');
 return {schema:1,createdAt:value.createdAt as string,profile:value.profile};
}
export function makeSnapshot(store:Store,now=new Date()):ProfileSnapshot{
 const profile:Record<string,unknown>={};
 for(const k of allowedKeys){const raw=store.getItem(k);if(raw===null)continue;const val=JSON.parse(raw);if(!check(k,val))throw Error('Some local data could not be read safely.');profile[k]=val;}
 return {schema:1,createdAt:now.toISOString(),profile};
}
export function replaceProfile(store:Store,value:unknown){
 const s=parseSnapshot(value);const prev=Object.fromEntries(allowedKeys.map(k=>[k,store.getItem(k)]));
 const restoreRaw=(k:string,v:string|null)=>v===null?store.removeItem(k):store.setItem(k,v);
 try{for(const k of allowedKeys)restoreRaw(k,Object.hasOwn(s.profile,k)?JSON.stringify(s.profile[k]):null);}catch(err){for(const k of allowedKeys)restoreRaw(k,prev[k]);throw err;}
}
