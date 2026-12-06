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
  const catalogControls=/<section class="shell catalog" id="catalog"><h2>([^<]+)<\/h2>\s*(<div class="catalog-tools">[\s\S]*?<\/div>)(?=<p id="catalog-status")/;
  const controls=source.match(catalogControls);
  if(!controls)throw Error('Căutarea și filtrul magazinului lipsesc: '+path);
  const toolbar=`<section class="store-top" id="store-top" aria-labelledby="store-title">
  <div class="shell store-top-inner">
    <h2 id="store-title">${controls[1]}</h2>
    <div class="store-top-controls">
      ${controls[2]}
      <a class="gold store-invitations" href="/evenimente.html">Invitații digitale</a>
    </div>
  </div>
</section>`;
  const html=source.replace(catalogControls,section+'<section class="shell catalog" id="catalog" aria-labelledby="store-title">')
    .replace(/<section class="hero" id="start">[\s\S]*?<\/section>/,hero.trim()+'\n'+toolbar)
    .replace(/magazin\.css\?v=[^"]+/,'magazin.css?v=colectii-avator')
    .replace(/magazin\.js\?v=[^"]+/,'magazin.js?v=colectii-avator')
    .replace('Caută un produs sau cod AVT','Caută un produs sau cod');
  if(!html.includes('id="premium-products"')||!html.includes('premium-hero-inner'))throw Error('Pagina de start nu a fost actualizată: '+path);
  await writeFile(path,html);
}
await writeFile('public/magazin.css',(await readFile('public/magazin.css','utf8'))+'\n'+styles);
const js=await readFile('public/magazin.js','utf8');
const updated=js.replace('function renderCatalog(){',featured+'\nfunction renderCatalog(){')
  .replace("$('start').hidden = !shop;","$('store-top').hidden = !shop;\n $('nav-invitations').hidden = shop;\n syncStorePromos();")
  .replace("function renderCatalog(){","function renderCatalog(){\n syncStorePromos();")
  .replace("const shop = !invitations &&", "const detail = path === '/produs.html';\n const shop = !detail && !invitations &&")
  .replace("$('catalog').hidden = !shop;","$('catalog').hidden = !shop;\n $('product-page').hidden = !detail;\n if (detail) renderProductPage();")
  .replace("art=node('div','','art');","art=node('a','','art');\n art.href=productPath(item.code);art.tabIndex=-1;art.setAttribute('aria-label',item.title);")
  .replace("body.append(node('span',item.code+' · '+item.category,'badge'),node('h3',item.title),node('p',item.tariff,'price'));","const heading=node('h3'), productLink=node('a',item.title);\n productLink.href=productPath(item.code);heading.append(productLink);\n body.append(node('span',item.code+' · '+item.category,'badge'),heading,node('p',item.tariff,'price'));")
  .replace("}catch{$('catalog-status').textContent='Catalogul nu s-a putut încărca. Reîncarcă pagina.';}","}catch{const message='Catalogul nu s-a putut încărca. Reîncarcă pagina.';$('catalog-status').textContent=message;if(page()==='/produs.html')$('product-name').textContent=message;}")
  .replace('catalog=items;catalog.forEach(item=>byCode.set(item.code,item));','catalog=items;catalog.forEach(item=>byCode.set(item.code,item));\n renderPremium();\n initializeHomeFeatures();');
if(!updated.includes('renderPremium();')||!updated.includes('if (detail) renderProductPage();')||!updated.includes('productLink.href=productPath(item.code)'))throw Error('Integrarea selecției Premium lipsește.');
await writeFile('public/magazin.js',updated);
