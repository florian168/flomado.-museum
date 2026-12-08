const {subtle}=globalThis.crypto;const enc=new TextEncoder();
const ITER=310000;const salt=crypto.getRandomValues(new Uint8Array(16));
const b64=u=>Buffer.from(u).toString('base64');
const out={it:ITER,s:b64(salt),v:[]};
for(const [code,pay] of [["CODE1","jet"],["CODE2","bday"]]){
 const km=await subtle.importKey("raw",enc.encode("flomado.admin|"+code),"PBKDF2",false,["deriveKey"]);
 const k=await subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt,iterations:ITER},km,{name:"AES-GCM",length:256},false,["encrypt"]);
 const iv=crypto.getRandomValues(new Uint8Array(12));const ct=new Uint8Array(await subtle.encrypt({name:"AES-GCM",iv},k,enc.encode(pay)));
 out.v.push(b64(iv)+"."+b64(ct));}
console.log(JSON.stringify(out));
