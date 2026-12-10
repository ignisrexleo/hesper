import {Capacitor} from '@capacitor/core';
import {Filesystem,Directory} from '@capacitor/filesystem';
import {Share} from '@capacitor/share';
export async function exportBackupFile(bytes:Uint8Array<ArrayBuffer>){
 const name='Hesper.hesperbackup';
 if(Capacitor.isNativePlatform()){
  if(!(await Share.canShare()).value)throw Error('This device cannot open a save or share menu.');
  const path=`transfer-${crypto.randomUUID()}/${name}`;
  const data=btoa(Array.from(bytes, n=>String.fromCharCode(n)).join(''));
  const f=await Filesystem.writeFile({path,data,directory:Directory.Cache,recursive:true});
  try{await Share.share({files:[f.uri],dialogTitle:'Save encrypted Hesper backup'});}
  finally{try{await Filesystem.deleteFile({path,directory:Directory.Cache});}catch{/* encrypted cache only, OS can purge */}}
  return;
 }
 const blob=new Blob([bytes],{type:'application/octet-stream'});const url=URL.createObjectURL(blob);
 const link=document.createElement('a');link.href=url;link.download=name;document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
