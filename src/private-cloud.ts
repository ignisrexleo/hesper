import {type ProfileSnapshot,parseSnapshot} from './device-profile.ts';

export type CloudProvider = 'icloud-private' | 'google-app-data';
export type CloudRevision = {revision:string; profile:ProfileSnapshot};
/** Implemented by native platform code, never by a Hesper endpoint or website. */
export interface PrivateCloudPort {
 readonly provider:CloudProvider;
 readLatest():Promise<CloudRevision|null>;
 /** Writes only if the provider confirms the expected revision, or if it is still empty. */
 writeLatest(profile:ProfileSnapshot,expectedRevision:string|null):Promise<CloudRevision>;
}
export type SyncPlan = { action:'none' } | {action:'restore'; remote:CloudRevision} | {action:'save'; local:ProfileSnapshot; expectedRevision:string|null} | {action:'resolve'; local:ProfileSnapshot; remote:CloudRevision};
function stable(x:unknown):unknown {if(Array.isArray(x))return x.map(stable);if(x&&typeof x==='object')return Object.fromEntries(Object.entries(x).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,stable(v)]));return x;}
const same=(a:ProfileSnapshot,b:ProfileSnapshot)=>JSON.stringify(stable(a.profile))===JSON.stringify(stable(b.profile));
/** No last-write-wins: clocks can differ, and old devices must not erase new-device data. */
export async function planSync(port:PrivateCloudPort,local:ProfileSnapshot|null,baseline:CloudRevision|null):Promise<SyncPlan> {
 const raw=await port.readLatest();const remote=raw?{revision:raw.revision,profile:parseSnapshot(raw.profile)}:null;
 if (!local) return remote ? {action:'restore',remote} : {action:'none'};
 local=parseSnapshot(local);
 if (!remote) {
  // A missing remote after prior sync can be a cloud deletion or account change. Do not recreate automatically.
  return baseline ? {action:'none'} : {action:'save',local,expectedRevision:null};
 }
 if (same(local,remote.profile)) return {action:'none'};
 if (baseline && same(local,baseline.profile) && remote.revision!==baseline.revision) return {action:'restore',remote};
 if (baseline && remote.revision===baseline.revision) return {action:'save',local,expectedRevision:remote.revision};
 return {action:'resolve',local,remote};
}
