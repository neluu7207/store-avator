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

const [hero,section,styles,featured]=await Promise.all(
  ['home-hero.html','home-premium.html','home-premium.css','home-premium.js'].map(file=>readFile(file,'utf8'))
);
{
  const path='public/magazin.html';
  const source=await readFile(path,'utf8');
  const html=source.replace(/<section class="hero" id="start">[\s\S]*?<\/section>/,hero.trim())
    .replace('<section class="shell catalog" id="catalog">',section+'<section class="shell catalog" id="catalog">')
    .replace(/magazin\.css\?v=[^"]+/,'magazin.css?v=premium-home')
    .replace(/magazin\.js\?v=[^"]+/,'magazin.js?v=premium-home')
    .replace('Caută un produs sau cod AVT','Caută un produs sau cod');
  if(!html.includes('id="premium-products"')||!html.includes('premium-hero-inner'))throw Error('Pagina de start nu a fost actualizată: '+path);
  await writeFile(path,html);
}
await writeFile('public/magazin.css',(await readFile('public/magazin.css','utf8'))+'\n'+styles);
const js=await readFile('public/magazin.js','utf8');
const updated=js.replace('function renderCatalog(){',featured+'\nfunction renderCatalog(){')
  .replace("$('start').hidden = !shop;","$('start').hidden = !shop;\n $('premium').hidden = !shop || !$('premium-products').childElementCount;")
  .replace('catalog=items;catalog.forEach(item=>byCode.set(item.code,item));','catalog=items;catalog.forEach(item=>byCode.set(item.code,item));\n renderPremium();');
if(!updated.includes('renderPremium();'))throw Error('Integrarea selecției Premium lipsește.');
await writeFile('public/magazin.js',updated);
