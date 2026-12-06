import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import worker from './worker.mjs';
const url='https://store-avator.avator-contact.workers.dev';
const env={
 DB:{prepare(sql){assert.match(sql,/SELECT/);return {all:async()=>({results:[]}),first:async()=>null};}},
 ASSETS:{async fetch(req){try{return new Response(await readFile('public'+new URL(req.url).pathname));}catch{return new Response(null,{status:404});}}}
};
const response=await worker.fetch(new Request(url+'/api/shop/produse'),env);
assert.equal(response.status,200);
const list=await response.json();
assert.equal(list.filter(r=>r.code.startsWith('AVR-')).length,279);
assert.equal(list.filter(r=>r.code.startsWith('AVN-')).length,300);
assert.ok(!list.some(r=>r.code==='AVT-217'));
assert.ok(list.some(r=>r.code==='AVT-164')&&list.some(r=>r.code==='AVT-207'));
const t=(await (await worker.fetch(new Request(url+'/order-templates.json'),env)).json()).models;
assert.ok(t['AVT-217']&&t['AVN-300']);
const api=JSON.parse(await readFile('public/shop-catalog.json'));
for(const p of list.filter(x=>/^AV[RN]-/.test(x.code))){
 const m=t[p.code];
 assert.equal(api.find(x=>x.code===p.code).price,p.price);
 for(const pathname of [m.artwork,m.preview]){
  const r=await worker.fetch(new Request(url+pathname),env);
  assert.equal(r.status,200,pathname);
  assert.equal(r.headers.get('content-type'),'image/webp');
 }
}
console.log(list.length+' produse; toate cele 579 de tarife și 1158 resurse validate.');
