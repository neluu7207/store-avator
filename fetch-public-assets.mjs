import {mkdir,readFile,writeFile,cp} from 'node:fs/promises';
const published='https://avator.jammycheetah8.chatgpt.site';
const manifest=JSON.parse(await readFile('public-assets.json','utf8'));
const aliases=new Set(['/index.html','/produse.html','/solicitare.html','/finalizare.html','/plata.html','/evenimente.html']);
const entries=Object.entries(manifest).filter(([path])=>!['/administrare.html','/admin-requests.js'].includes(path));
async function copy([path,type]){
  if(!/^\/[A-Za-z0-9._/-]+$/.test(path)||path.split('/').includes('..'))throw Error('Cale nevalidă: '+path);
  const target='public'+path;
  const response=await fetch(published+(aliases.has(path)?'/magazin.html':path),{redirect:'error',signal:AbortSignal.timeout(35000)});
  if(!response.ok||response.headers.get('content-type')?.split(';')[0]!==type.split(';')[0])throw Error('Resursă indisponibilă: '+path+' ('+response.status+')');
  const bytes=new Uint8Array(await response.arrayBuffer());
  await mkdir(target.slice(0,target.lastIndexOf('/')),{recursive:true});
  await writeFile(target,bytes);
}
for(let offset=0;offset<entries.length;offset+=12)await Promise.all(entries.slice(offset,offset+12).map(copy));
await cp('overrides','public',{recursive:true});
console.log('Resurse publice preluate: '+entries.length);
