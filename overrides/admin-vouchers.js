const giftForm=byId('gift-form');
const giftList=byId('gift-list');
const giftStatus=byId('gift-form-status');
const giftListStatus=byId('gift-list-status');
const giftPrintBatch=byId('gift-print-batch');
const giftStoreUrl='https://store-avator.avator-contact.workers.dev/';
let lastGiftBatch=[];
let editingGift=null;
const voucherCurrency=new Intl.NumberFormat('ro-RO',{style:'currency',currency:'RON',maximumFractionDigits:2});
const voucherValue=item=>item.amount_cents?voucherCurrency.format(item.amount_cents/100):item.percent+'% reducere';

const giftDateDisplay=new Intl.DateTimeFormat('ro-RO',{
  timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'
});
const giftDateInput=new Intl.DateTimeFormat('sv-SE',{
  timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'
});
const giftDate=date=>giftDateDisplay.format(new Date(date));
const giftValidity=item=>item.ends_at?'De la '+giftDate(item.starts_at)+' până la '+giftDate(item.ends_at):'Valabilitate fără termen';
const giftUsage=item=>item.max_uses===1?'O singură utilizare':'Maximum '+item.max_uses.toLocaleString('ro-RO')+' utilizări';

function giftScope(item,print=false){
  const products=JSON.parse(item.eligible_products||'[]');
  if(!products.length) return item.percent&&item.eligible_products?'Valabil la întreaga comandă':'Valabil pentru toate produsele';
  const names=products.map(({code,title})=>code+' · '+title).join(', ');
  const codes=products.map(product=>product.code).join(', ');
  return 'Produse eligibile: '+(!print||products.length===1||names.length<=120?names:codes);
}

function giftLetter(item){
  const letter=el('section');
  letter.className='gift-page gift-letter';

  const header=el('header');
  const emblem=el('img');
  emblem.src='/assets/shop/emblema.webp';
  emblem.alt='Emblema AVATOR';
  emblem.className='gift-emblem';
  const identity=el('div');
  identity.append(el('strong','AVATOR'),el('span','Personalizăm idei'));
  header.append(emblem,identity);

  const message=el('div');
  message.className='gift-letter-message';
  message.append(el('h1','Un dar de la AVATOR'),
    el('p',item.recipient?'Dragă '+item.recipient+',':'Dragă client AVATOR,'),
    el('p','Îți mulțumim pentru comanda ta și pentru încrederea acordată echipei AVATOR. Sperăm să te bucuri de produsele alese și să le folosești cu drag.'),
    el('p','Ca semn de mulțumire, ți-am pregătit un card cadou pentru o comandă viitoare. Găsești mai jos toate detaliile voucherului.'));

  const details=el('dl');
  details.className='gift-letter-details';
  const site=el('a',new URL(giftStoreUrl).host);
  site.href=giftStoreUrl;
  for(const [label,value] of [
    ['Valoare',voucherValue(item)],['Cod',item.code],['Valabilitate',giftValidity(item)],
    ['Utilizări',giftUsage(item)],['Se aplică',giftScope(item,true)],['Magazin online',site]
  ]){
    const row=el('div');
    const description=el('dd',typeof value==='string'?value:undefined);
    if(typeof value!=='string')description.append(value);
    row.append(el('dt',label),description);
    details.append(row);
  }
  message.append(details,el('p','La finalizarea comenzii, introdu codul în câmpul „Cod de reducere”.'));

  const closing=el('div');
  closing.className='gift-letter-closing';
  const line=el('div');
  line.className='gift-signature-line';
  closing.append(el('p','Îți mulțumim din suflet,'),el('strong','Echipa AVATOR'),
    el('p','Reprezentată de domnul administrator, BULIGĂ Nelu-Remus'),
    line,el('small','Semnătură și ștampilă'));

  const mount=el('div');
  mount.className='gift-letter-mount';
  const frame=el('div');
  frame.className='gift-mount-frame';
  frame.append(el('span','Poziționează aici cardul cadou'));
  for(const corner of ['top-left','top-right','bottom-left','bottom-right']){
    const slit=el('i');
    slit.className='gift-mount-slit '+corner;
    frame.append(slit);
  }
  mount.append(frame,el('small','Taie cele patru linii oblice și prinde colțurile cardului.'));

  letter.append(header,message,closing,mount);
  return letter;
}

function printedGift(card,item,brand,value,code){
  const header=el('header');
  const slogan=el('div','Personalizăm idei');
  slogan.className='gift-slogan';
  const emblem=el('img');
  emblem.src='/assets/shop/emblema.webp';
  emblem.alt='Emblema AVATOR';
  emblem.className='gift-emblem';
  const identity=el('div');
  identity.append(brand,slogan);
  header.append(emblem,identity);

  const main=el('div');
  main.className='gift-print-main';
  const headline=el('div');
  headline.className='gift-card-headline';
  headline.append(el('h1','Card cadou'),value);
  main.append(headline);
  if(item.recipient){
    const recipient=el('p','Pentru '+item.recipient);
    recipient.className='gift-print-recipient';
    main.append(recipient);
  }
  const scope=el('p',giftScope(item,true));
  scope.className='gift-printed-scope';
  main.append(code,scope);

  const signature=el('div');
  signature.className='gift-signature';
  signature.append(el('small','Administrator AVATOR'),el('strong','BULIGĂ Nelu-Remus'));
  const line=el('div');
  line.className='gift-signature-line';
  signature.append(line,el('small','Semnătură și ștampilă'));

  const terms=el('div');
  terms.className='gift-print-terms';
  terms.append(el('strong','Valabilitate'),el('span',giftValidity(item)),el('strong',giftUsage(item)),
    el('small','Aplică la „Cod de reducere”.'));

  const site=el('a',new URL(giftStoreUrl).host);
  site.href=giftStoreUrl;
  site.className='gift-store-link';
  terms.append(el('strong','Magazinul online AVATOR'),site);

  const qr=el('img');
  qr.src='/store-avator-qr.svg';
  qr.alt='Cod QR către magazinul online AVATOR';
  qr.className='gift-store-qr';
  const qrLink=el('a');
  qrLink.href=giftStoreUrl;
  qrLink.className='gift-qr-link';
  qrLink.append(qr);

  const footer=el('footer');
  footer.className='gift-print-footer';
  footer.append(signature,terms,qrLink);
  card.append(header,main,footer);
}

async function printVouchers(items,gift=false){
  if(!items.length)return;
  const sheet=el('div');
  sheet.id='voucher-print-sheet';
  sheet.className=gift?'voucher-gifts':'voucher-labels';
  for(const item of items){
    const card=el('article');
    const brand=el('div',gift?'AVATOR':'AVATOR · COD DE REDUCERE');
    brand.className='voucher-brand';
    const value=el('strong',voucherValue(item));
    value.className='voucher-value';
    const code=el('div',item.code);
    code.className='voucher-code';
    if(gift)printedGift(card,item,brand,value,code);
    else card.append(brand,value,code);
    card.className='voucher-print-item';
    if(gift){
      const page=el('section');
      page.className='gift-page gift-card-page';
      page.append(card);
      sheet.append(page,giftLetter(item));
    }else sheet.append(card);
  }
  if(gift){
    try{
      await Promise.all([...sheet.querySelectorAll('img')].map(img=>img.decode()));
    }catch{
      giftStatus.textContent='Emblema sau codul QR nu s-a putut încărca. Încearcă din nou.';
      return;
    }
  }
  byId(sheet.id)?.remove();
  document.body.append(sheet);
  window.addEventListener('afterprint',()=>sheet.remove(),{once:true});
  window.print();
}

async function giftApi(method='GET',data){
  const response=await fetch('/api/admin/carduri-cadou',{
    method,headers:{'x-avator-admin-key':key,'content-type':'application/json'},
    body:data&&JSON.stringify(data)
  });
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'Operațiunea nu a reușit.');
  return result;
}

function giftCard(item){
  const card=el('article');
  const now=new Date().toISOString();
  const status=item.state==='cancelled'?'Anulat':item.state==='paused'?'Oprit':item.uses>=item.max_uses?'Limită atinsă':item.starts_at>now?'Programat':
    item.ends_at && item.ends_at<=now?'Expirat':'Disponibil';
  const code=el('p',item.code+' · '+voucherValue(item)+' · '+status);
  const validity=el('p',giftValidity(item)+' · '+item.uses+' / '+item.max_uses+' utilizări');
  const actions=el('div');
  actions.className='actions';
  actions.append(
    fiscalButton('Copiază codul',async()=>{
      try{
        await navigator.clipboard.writeText(item.code);
        giftListStatus.textContent='Cod copiat: '+item.code;
      }catch{
        giftListStatus.textContent='Selectează codul din listă pentru a-l copia.';
      }
    })
  );
  if(item.state!=='cancelled'){
    actions.append(
      fiscalButton('Tipărește cardul și scrisoarea',()=>printVouchers([item],true)),
      fiscalButton('Editează',()=>editGift(item)),
      giftAction(item,item.state==='paused'?'Reactivează':'Oprește','PATCH',item.state==='paused'?'active':'paused'),
      giftAction(item,'Anulează','PATCH','cancelled','Anulezi definitiv acest card cadou?')
    );
  }
  actions.append(giftAction(item,'Șterge','DELETE',undefined,'Ștergi cardul din listă? Codul va deveni inutilizabil.'));
  card.append(el('strong',item.recipient||'Card fără nume'),code,el('p',giftScope(item)),validity,actions);
  return card;
}

function giftAction(item,label,method,state,prompt){
  return fiscalButton(label,async event=>{
    if(prompt&&!confirm(prompt))return;
    const button=event.currentTarget;
    button.disabled=true;
    try{
      await giftApi(method,{code:item.code,state});
      if(editingGift?.code===item.code&&(method==='DELETE'||state==='cancelled'))resetGiftForm();
      await loadGiftCards();
    }catch(error){
      giftListStatus.textContent=error.message;
    }finally{
      button.disabled=false;
    }
  });
}

async function loadGiftCards(){
  const accessKey=key;
  giftListStatus.textContent='Se încarcă…';
  try{
    const cards=await giftApi();
    if(workspace.hidden||key!==accessKey)return;
    if(lastGiftBatch.length){
      const batchCodes=new Set(lastGiftBatch.map(item=>item.code));
      lastGiftBatch=cards.filter(item=>batchCodes.has(item.code)&&item.state!=='cancelled');
      giftPrintBatch.hidden=!lastGiftBatch.length;
    }
    giftList.replaceChildren(...cards.map(giftCard));
    giftListStatus.textContent=cards.length?'':'Nu ai generat încă niciun card cadou.';
  }catch(error){
    if(!workspace.hidden&&key===accessKey)giftListStatus.textContent=error.message;
  }
}

function updateGiftValue(){
  const fixed=giftForm.elements.kind.value==='amount';
  const input=giftForm.elements.value;
  byId('gift-value-label').textContent=fixed?'Valoare (lei)':'Reducere (%)';
  input.min=fixed?'0.01':'1';
  input.max=fixed?'100000':'100';
  input.step=fixed?'0.01':'1';
}
function updateGiftLimit(){
  const fields=giftForm.elements;
  const batch=!editingGift&&fields.mode.value==='batch';
  const anonymous=batch||(editingGift&&!editingGift.recipient);
  byId('gift-mode-field').hidden=Boolean(editingGift);
  fields.mode.disabled=Boolean(editingGift);
  byId('gift-recipient-field').hidden=Boolean(anonymous);
  fields.recipient.disabled=Boolean(anonymous);
  byId('gift-quantity-field').hidden=!batch;
  fields.quantity.disabled=!batch;
  byId('gift-batch-note').hidden=!batch;
  byId('gift-usage-field').hidden=Boolean(anonymous);
  fields.usage.disabled=Boolean(anonymous);
  const multiple=!anonymous&&fields.usage.value==='multiple';
  byId('gift-limit-field').hidden=!multiple;
  giftForm.elements.limit.disabled=!multiple;
}

const giftProductsField=byId('gift-product-fields');
const giftProductSearch=byId('gift-product-search');
const giftProductPicker=byId('gift-product-picker');
const giftProductSelection=byId('gift-product-selection');
const giftProductStatus=byId('gift-product-status');
let voucherProducts=null;
let selectedGiftProducts=[];

function renderGiftProducts(){
  const query=giftProductSearch.value.trim().toLocaleLowerCase('ro');
  const matches=(voucherProducts??[]).filter(item=>
    !selectedGiftProducts.some(selected=>selected.code===item.code)&&[item.title,item.code,item.category].join(' ').toLocaleLowerCase('ro').includes(query));
  giftProductPicker.replaceChildren(...matches.map(item=>new Option(item.code+' · '+item.title,item.code)));
  byId('gift-product-add').disabled=!matches.length||selectedGiftProducts.length>=24;
  giftProductSelection.replaceChildren(...selectedGiftProducts.map(item=>
    fiscalButton('Elimină '+item.code+' · '+item.title,()=>{
      selectedGiftProducts=selectedGiftProducts.filter(selected=>selected!==item);
      renderGiftProducts();
    })));
}

async function changeGiftProductScope(){
  const scope=giftForm.elements.productScope.value;
  giftProductsField.hidden=scope==='all';
  if(scope==='all')selectedGiftProducts=[];
  else if(scope==='one')selectedGiftProducts=selectedGiftProducts.slice(0,1);
  renderGiftProducts();
  if(scope==='all'||voucherProducts)return;
  const accessKey=key;
  giftProductStatus.textContent='Se încarcă produsele…';
  try{
    const products=await productsApi();
    if(workspace.hidden||key!==accessKey)return;
    voucherProducts=products.filter(item=>!item.archived);
    giftProductStatus.textContent='';
    renderGiftProducts();
  }catch(error){
    if(!workspace.hidden&&key===accessKey)giftProductStatus.textContent=error.message;
  }
}
giftForm.elements.productScope.addEventListener('change',changeGiftProductScope);
giftProductSearch.addEventListener('input',renderGiftProducts);
byId('gift-product-add').addEventListener('click',()=>{
  const item=voucherProducts?.find(product=>product.code===giftProductPicker.value);
  if(!item||selectedGiftProducts.length>=24)return;
  if(giftForm.elements.productScope.value==='one') selectedGiftProducts=[item];
  else selectedGiftProducts.push(item);
  renderGiftProducts();
});

function resetGiftForm(){
  editingGift=null;
  giftForm.reset();
  byId('gift-heading').textContent='Generează card cadou';
  byId('gift-submit').textContent='Generează cardul';
  byId('gift-edit-cancel').hidden=true;
  const now=Date.now();
  giftForm.elements.starts.value=giftDateInput.format(new Date(now)).replace(' ','T');
  giftForm.elements.ends.value=giftDateInput.format(new Date(now+30*86400000)).replace(' ','T');
  updateGiftValue();
  updateGiftLimit();
  giftProductSearch.value='';
  changeGiftProductScope();
}

function editGift(item){
  resetGiftForm();
  editingGift=item;
  const fields=giftForm.elements;
  fields.recipient.value=item.recipient;
  fields.kind.value=item.amount_cents?'amount':'percent';
  fields.value.value=item.amount_cents?item.amount_cents/100:item.percent;
  if(item.starts_at) fields.starts.value=giftDateInput.format(new Date(item.starts_at)).replace(' ','T');
  if(item.ends_at) fields.ends.value=giftDateInput.format(new Date(item.ends_at)).replace(' ','T');
  fields.usage.value=item.max_uses===1?'single':'multiple';
  fields.limit.value=Math.max(2,item.max_uses);
  selectedGiftProducts=JSON.parse(item.eligible_products||'[]');
  fields.productScope.value=selectedGiftProducts.length>1?'selected':selectedGiftProducts.length===1?'one':'all';
  updateGiftValue();
  updateGiftLimit();
  changeGiftProductScope();
  byId('gift-heading').textContent='Editează '+item.code;
  byId('gift-submit').textContent='Salvează modificările';
  byId('gift-edit-cancel').hidden=false;
  giftStatus.textContent='';
  fields.value.focus();
}
byId('gift-edit-cancel').addEventListener('click',()=>{
  resetGiftForm();
  giftStatus.textContent='';
});
giftPrintBatch.addEventListener('click',()=>printVouchers(lastGiftBatch,true));
giftForm.elements.mode.addEventListener('change',updateGiftLimit);
giftForm.elements.usage.addEventListener('change',updateGiftLimit);
giftForm.elements.kind.addEventListener('change',updateGiftValue);
giftForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const accessKey=key;
  const button=event.submitter;
  const {mode,recipient,quantity,kind,value,starts,ends,usage,limit,productScope}=Object.fromEntries(new FormData(giftForm));
  const productCodes=selectedGiftProducts.map(item=>item.code);
  if((productScope==='one'&&productCodes.length!==1)||(productScope==='selected'&&productCodes.length<2)){
    giftStatus.textContent=productScope==='one'?'Adaugă un produs.':'Adaugă cel puțin două produse.';
    return;
  }
  button.disabled=true;
  try{
    const batch=mode==='batch';
    const current=editingGift;
    const result=await giftApi(current?'PATCH':'POST',{
      code:current?.code,revision:current?.revision,
      mode,recipient,kind,productCodes,value:kind==='amount'?Math.round(Number(value)*100):Number(value),
      starts,ends,quantity:batch?Number(quantity):1,limit:batch||usage==='single'?1:Number(limit)
    });
    if(workspace.hidden||key!==accessKey)return;
    resetGiftForm();
    const cards=batch?result:[result];
    if(batch){
      lastGiftBatch=cards;
      giftPrintBatch.hidden=false;
    }
    giftStatus.textContent=current?'Card actualizat: '+result.code+'.':batch?'Lot generat: '+cards.length+' carduri cu coduri individuale.':'Card generat. Codul este '+result.code+'.';
    await loadGiftCards();
  }catch(error){
    if(!workspace.hidden&&key===accessKey)giftStatus.textContent=error.message;
  }finally{button.disabled=false;}
});
document.addEventListener('avator:admin-page',event=>{
  if(event.detail==='carduri-cadou')loadGiftCards();
});
document.addEventListener('avator:admin-logout',()=>{
  voucherProducts=null;
  giftProductStatus.textContent='';
  resetGiftForm();
  lastGiftBatch=[];
  giftPrintBatch.hidden=true;
  giftList.replaceChildren();
  giftListStatus.textContent='';
  giftStatus.textContent='';
});
resetGiftForm();
