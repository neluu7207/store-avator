import {cp,readFile,writeFile} from 'node:fs/promises';
const update=JSON.parse(await readFile('catalog-assets/catalog-update.json','utf8'));
const legacy=new Set(update.products.map(item=>item.legacyCode));
const templates=JSON.parse(await readFile('public/order-templates.json','utf8'));
const original=JSON.parse(await readFile('public/shop-catalog.json','utf8'));
Object.assign(templates.models,update.models);
const catalogue=[...original.filter(item=>!legacy.has(item.code)),...update.products];
await cp('catalog-assets/assets','public/assets',{recursive:true});
await writeFile('public/order-templates.json',JSON.stringify(templates));
await writeFile('public/shop-catalog.json',JSON.stringify(catalogue));
const frontend=await readFile('public/magazin.js','utf8');
await writeFile('public/magazin.js',frontend.replace(
  'if(model&&img.isConnected){img.src=renderer.printPreview(model);img.alt=model.title;}',
  'if(model&&img.isConnected){img.src=model.preview||renderer.printPreview(model);img.alt=model.title;}'
).replace("+' '+item.code+' '","+' '+item.code+' '+(item.legacyCode||'')+' '"));
