import {friendshipModels,friendshipProducts} from './friendship.mjs';
import {mkdir,readFile,writeFile,cp} from 'node:fs/promises';
const published='https://avator.jammycheetah8.chatgpt.site';
const manifest=JSON.parse(await readFile('public-assets.json','utf8'));
const aliases=new Set(['/index.html','/produse.html','/solicitare.html','/finalizare.html','/plata.html','/evenimente.html']);
const entries=Object.entries(manifest).filter(([path])=>!['/administrare.html','/admin-requests.js','/admin-promotions.js'].includes(path));
function giftCheckout(source) {
  const changes=[
    ['let discountPercent=0,', 'let discountPercent=0, discountAmount=0, discountProducts=[], discountWholeOrder=false,'],
    ['const reduction=Math.round(subtotal*discountPercent/100);', `const eligibleSubtotal=discountProducts.length
   ? lines.filter(line=>discountProducts.includes(line.item.code)).reduce((sum,line)=>sum+(line.subtotal??0),0)
   : subtotal;
 const percentageBase=discountWholeOrder ? subtotal+packaging.fee+(shipping??0) : eligibleSubtotal;
 const reduction=discountAmount ? Math.min(eligibleSubtotal,discountAmount) : Math.round(percentageBase*discountPercent/100);`],
    ['  discountPercent=0;', '  discountPercent=0;\n  discountAmount=0;\n  discountProducts=[];\n  discountWholeOrder=false;'],
    [" const discount=form.elements.discount.value, promoter=form.elements.promoter.value;", " const discount=form.elements.discount.value, promoter=form.elements.promoter.value, email=form.elements.email.value.trim();"],
    ["  :'AVATOR îți va comunica detaliile pentru achitare.';", "  :result.total===0?'Totalul comenzii este 0 lei. Nu este necesară plata.':'AVATOR îți va comunica detaliile pentru achitare.';"],
    ['const {percent}=await api', 'const {percent,amountCents=0,gift=false,productCodes=[],wholeOrder=!gift}=await api'],
    ['email:form.elements.email.value.trim()', 'email'],
    ['promoter!==form.elements.promoter.value)return;', 'promoter!==form.elements.promoter.value || email!==form.elements.email.value.trim())return;'],
    ['  discountPercent=percent;', '  discountPercent=percent;\n  attempt=null;\n  discountAmount=amountCents;\n  discountProducts=productCodes;\n  discountWholeOrder=wholeOrder;'],
    ["percent?'Reducere aplicată: '+percent+'%.'", "productCodes.length?'Cardul cadou se aplică produselor eligibile din coș.':amountCents?'Card cadou aplicat: '+money(amountCents)+'.':percent?(gift?'Card cadou aplicat: ':'Reducere aplicată: ')+percent+'%.'"],
    [" }catch(error){$('code-status').textContent=error.message;}", " }catch(error){\n  if(discount!==form.elements.discount.value || promoter!==form.elements.promoter.value || email!==form.elements.email.value.trim())return;\n  discountPercent=0;discountAmount=0;discountProducts=[];discountWholeOrder=false;\n  $('code-status').textContent=error.message;\n  renderSummary();\n }"]
  ];
  for(const [before,after] of changes){
    if(!source.includes(before))throw Error('Magazinul folosește un flux de coduri nou: '+before);
    source=source.replace(before,after);
  }
  return source;
}

async function copy([path,type]){
  if(!/^\/[A-Za-z0-9._/-]+$/.test(path)||path.split('/').includes('..'))throw Error('Cale nevalidă: '+path);
  const target='public'+path;
  const response=await fetch(published+(aliases.has(path)?'/magazin.html':path),{redirect:'error',signal:AbortSignal.timeout(35000)});
  if(!response.ok||response.headers.get('content-type')?.split(';')[0]!==type.split(';')[0])throw Error('Resursă indisponibilă: '+path+' ('+response.status+')');
  const bytes=new Uint8Array(await response.arrayBuffer());
  await mkdir(target.slice(0,target.lastIndexOf('/')),{recursive:true});
  if(path==='/order-templates.json'){
    const catalogue=JSON.parse(new TextDecoder().decode(bytes));
    for(const code of Object.keys(friendshipModels))if(Object.hasOwn(catalogue.models,code))throw Error('Cod de șablon existent: '+code);
    Object.assign(catalogue.models,friendshipModels);
    await writeFile(target,JSON.stringify(catalogue));
  } else if(path==='/shop-catalog.json'){
    const catalogue=JSON.parse(new TextDecoder().decode(bytes));
    await writeFile(target,JSON.stringify([...catalogue,...friendshipProducts]));
  } else if (path === '/magazin.js' || path.endsWith('.html')) {
    const source = new TextDecoder().decode(bytes);
    const updated = source
      .replace('După confirmarea consultantului, achită prin transfer folosind datele de mai jos.', 'Achită prin transfer folosind datele de mai jos, apoi încarcă dovada plății. După achitare, un consultant AVATOR va lua legătura cu tine.')
      .replace('Dovada a fost trimisă și așteaptă verificarea AVATOR.', 'Am primit dovada plății. Un consultant AVATOR va lua legătura cu tine după verificare.')
      .replace('<p>Un consultant va intra în legătură cu dvs. pentru confirmarea comenzii.</p>', '')
      .replace('Documentele comenzii · PDF</a>', 'Deschide datele de plată</a>')
      .replace(/magazin\.js\?v=[^"]+/g, 'magazin.js?v=gestiune-vouchere');
    const withPrintPreviews=path==='/magazin.js'?giftCheckout(updated).replace(
      "img.loading='lazy';art.append(img);",
      "img.loading='lazy';art.append(img);if(item.collage) observePrintPreview(img,item.code);"
    ).replace(/^/,`
let printPreviewModule;
const previewCodes=new WeakMap();
const previewObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    previewObserver.unobserve(entry.target);
    updatePrintPreview(entry.target,previewCodes.get(entry.target));
  }
},{rootMargin:'160px'}):null;
function observePrintPreview(img,code){
  previewCodes.set(img,code);
  if(previewObserver)previewObserver.observe(img);
  else updatePrintPreview(img,code);
}
async function updatePrintPreview(img,code){
  try{
    printPreviewModule??=import('/order-print.js?v=avator-603');
    const renderer=await printPreviewModule;
    const model=(await renderer.printModels())[code];
    if(model&&img.isConnected){img.src=renderer.printPreview(model);img.alt=model.title;}
  }catch{ /* Keep the catalogue thumbnail if the print preview cannot load. */ }
}
`):updated;
    await writeFile(target,path==='/magazin.js'?withPrintPreviews:withPrintPreviews.replace('Cod de reducere <small>','Cod de reducere sau card cadou <small>'));
  } else {
    await writeFile(target, bytes);
  }
}
for(let offset=0;offset<entries.length;offset+=12)await Promise.all(entries.slice(offset,offset+12).map(copy));
await cp('overrides','public',{recursive:true});
console.log('Resurse publice preluate: '+entries.length);

await import("./overlay-catalog.mjs");
