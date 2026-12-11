export async function exportBackupFile(bytes:Uint8Array<ArrayBuffer>){
 const blob=new Blob([bytes],{type:'application/octet-stream'});const url=URL.createObjectURL(blob);
 const link=document.createElement('a');link.href=url;link.download='Hesper.hesperbackup';document.body.appendChild(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
}
