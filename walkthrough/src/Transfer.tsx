import React,{useRef,useState} from 'react';
import {makeSnapshot,replaceProfile,type ProfileSnapshot} from './device-profile';
import {encryptProfile,decryptProfile} from './backup';
import {exportBackupFile} from './export-file';
import {privateStore,flushPrivateStore} from './private-store';
export function Transfer(){
 const [mode,setMode]=useState<'save'|'open'|null>(null),[status,S]=useState(''),[busy,B]=useState(false),[snapshot,A]=useState<ProfileSnapshot|null>(null);
 const file=useRef<HTMLInputElement>(null),pass=useRef<HTMLInputElement>(null),again=useRef<HTMLInputElement>(null);
 const reset=(m:typeof mode)=>{if(pass.current)pass.current.value='';if(again.current)again.current.value='';A(null);S('');setMode(m);};
 const run=async()=>{B(true);S('');try{
  const secret=pass.current?.value??'';
  if(mode==='save'){
   if(secret!==again.current?.value)throw Error('The passphrases do not match.');
   const bytes=await encryptProfile(makeSnapshot(privateStore),secret);
   await exportBackupFile(bytes);S('Encrypted file prepared. Keep your passphrase somewhere safe.');
  }else{
   const f=file.current?.files?.[0];if(!f||f.size>512*1024)throw Error('Choose a Hesper backup file under 512 KB.');A(await decryptProfile(await f.arrayBuffer(),secret));S('Backup unlocked. Restoring it will replace the Hesper data on this device.');
  }
 }catch(e){S(e instanceof Error?e.message:'The backup did not work.');}finally{if(pass.current)pass.current.value='';if(again.current)again.current.value='';B(false);}};
 return <details className="hs-review-list"><summary>Data and storage</summary><p className="hs-p">Your answers and progress are used on this device. You can move an encrypted copy yourself.</p><details className="hs-review-list"><summary>Move data to another phone</summary><p className="hs-p">An encrypted Hesper backup contains your questionnaire answers, progress and settings, not your subscription. You'll need the same passphrase to open it.</p><button className="hs-btn" onClick={()=>reset('save')}>Create encrypted backup</button><button className="hs-btn" onClick={()=>reset('open')}>Open encrypted backup</button>
 {mode==='open' && !snapshot && <label className="hs-p">Hesper backup file <input type="file" accept=".hesperbackup,application/octet-stream" ref={file}/></label>}
 {mode && !snapshot && <><label className="hs-p">Passphrase<input type="password" className="hs-btn" ref={pass} autoComplete="off" /></label>{mode==='save'&&<label className="hs-p">Confirm passphrase<input type="password" className="hs-btn" ref={again} autoComplete="off" /></label>}<button className="hs-btn pri" disabled={busy} onClick={run}>{busy?'Working…':mode==='save'?'Save file':'Unlock backup'}</button></>}
 {status && <p className="hs-p" role="status">{status}</p>}
 {snapshot && <><button className="hs-btn pri" onClick={async()=>{try{replaceProfile(privateStore,snapshot);await flushPrivateStore();location.reload();}catch{S('Could not finish restoring the backup. Do not delete your backup file.');}}}>Replace data on this device</button><button className="hs-btn" onClick={()=>reset(null)}>Cancel</button></>}
 </details></details>;
}
