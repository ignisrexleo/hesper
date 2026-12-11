import {parseSnapshot,type ProfileSnapshot} from './device-profile.ts';
const encoder=new TextEncoder(),decoder=new TextDecoder();
const HEADER=encoder.encode('HESPER1\n');
const SALT=16,IV=12, MAX=512*1024, MIN=HEADER.length+SALT+IV+16;
const aad=HEADER;
async function derive(passphrase:string,salt:Uint8Array<ArrayBuffer>){
 if(passphrase.length<12)throw Error('Use a passphrase at least 12 characters long.');
 const seed=await crypto.subtle.importKey('raw',encoder.encode(passphrase),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt},seed,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
export async function encryptProfile(snapshot:ProfileSnapshot,passphrase:string){
 const valid=parseSnapshot(snapshot),data=encoder.encode(JSON.stringify(valid));
 if(data.length+MIN>MAX)throw Error('Backup exceeds the supported size.');
 const salt=crypto.getRandomValues(new Uint8Array(SALT)),iv=crypto.getRandomValues(new Uint8Array(IV));
 const key=await derive(passphrase,salt);
 const encrypted=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad},key,data));
 const all=new Uint8Array(HEADER.length+SALT+IV+encrypted.length);all.set(HEADER);all.set(salt,HEADER.length);all.set(iv,HEADER.length+SALT);all.set(encrypted,HEADER.length+SALT+IV);return all;
}
export async function decryptProfile(buf:ArrayBuffer,passphrase:string){
 const bytes=new Uint8Array(buf);if(bytes.length<MIN||bytes.length>MAX||!HEADER.every((b,i)=>b===bytes[i]))throw Error('This is not a supported Hesper backup file.');
 const salt=bytes.slice(HEADER.length,HEADER.length+SALT),iv=bytes.slice(HEADER.length+SALT,HEADER.length+SALT+IV);
 const key=await derive(passphrase,salt);let plain;
 try{plain=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad},key,bytes.slice(HEADER.length+SALT+IV));}catch{throw Error('Could not unlock this backup. Check the passphrase and file.');}
 return parseSnapshot(JSON.parse(decoder.decode(plain)));
}
