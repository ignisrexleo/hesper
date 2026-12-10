import {test} from 'node:test';import assert from 'node:assert/strict';import {planSync,type CloudRevision,type PrivateCloudPort} from '../src/private-cloud.ts';import {type ProfileSnapshot,deviceKeys} from '../src/device-profile.ts';
const mk=(a:string,p:string)=>({schema:1 as const,createdAt:'2026-12-10T19:00:00Z',profile:{[deviceKeys.around]:[a],[deviceKeys.progress]:{[p]:true}}});
const a=mk('Babies','cpr'),b=mk('Older people','fractures'),c=mk('Young children','recovery');const first={revision:'old',profile:a},second={revision:'new',profile:b};
const use=(x:CloudRevision|null):PrivateCloudPort=>({provider:'icloud-private',readLatest:async()=>x,writeLatest:async()=>{throw Error('This planner must not write');}});
test('new device restores both questionnaire and progress',async()=>{assert.deepEqual(await planSync(use(first),null,null),{action:'restore',remote:first});});
test('only local edit plans conditional update',async()=>{assert.deepEqual(await planSync(use(first),b,first),{action:'save',local:b,expectedRevision:'old'});});
test('only remote edit restores new remote snapshot',async()=>{assert.deepEqual(await planSync(use(second),a,first),{action:'restore',remote:second});});
test('concurrent edits require choice; no overwrite by local clock',async()=>{assert.deepEqual(await planSync(use(second),c,first),{action:'resolve',local:c,remote:second});});
test('do not recreate an established remote after cloud data is deleted',async()=>{assert.deepEqual(await planSync(use(null),a,first),{action:'none'});});
