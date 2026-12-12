const giftForm=byId('gift-form');
const giftPicker=byId('gift-picker'),giftOrders=byId('gift-orders'),giftCopy=byId('gift-copy'),giftFeedback=byId('gift-feedback');
let giftVersion=0,giftOffset=0,giftQuery='';
function closeGiftPicker(){
  giftVersion++;giftPicker.hidden=true;giftOrders.replaceChildren();giftCopy.disabled=true;
  byId('gift-query').value='';giftFeedback.textContent='';
}
async function searchGiftOrders(append=false){
  const version=++giftVersion;
  if(!append){
    giftOffset=0;giftQuery=byId('gift-query').value.trim();
    giftOrders.replaceChildren(new Option('Alege comanda',''));
  }
  giftCopy.disabled=true;byId('gift-more').hidden=true;giftFeedback.textContent='Se caută…';
  try{
    const {orders,more}=await fiscalData('/comenzi?'+new URLSearchParams({q:giftQuery,offset:giftOffset}));
    if(version!==giftVersion||workspace.hidden)return;
    for(const row of orders){
      if(!row.demo)giftOrders.add(new Option([row.reference||row.id.slice(0,8),row.name,row.created_at.slice(0,10)].join(' · '),row.id));
    }
    giftOffset+=orders.length;byId('gift-more').hidden=!more;
    giftFeedback.textContent=giftOrders.length>1?'':'Nu sunt comenzi disponibile în această listă.';
    giftCopy.disabled=!giftOrders.value;
  }catch(e){if(version===giftVersion)giftFeedback.textContent=e.message;}
}
byId('gift-open').onclick=()=>{
  if(!giftPicker.hidden)return closeGiftPicker();
  giftPicker.hidden=false;byId('gift-query').focus();searchGiftOrders();
};
byId('gift-query').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();searchGiftOrders();}};
byId('gift-search').onclick=()=>searchGiftOrders();
byId('gift-more').onclick=()=>searchGiftOrders(true);
giftOrders.onchange=()=>{giftCopy.disabled=!giftOrders.value;};
giftCopy.onclick=async()=>{
  const id=giftOrders.value,version=++giftVersion;
  giftCopy.disabled=true;
  try{
    const {data}=await fiscalData('/comanda/'+encodeURIComponent(id));
    if(version!==giftVersion||workspace.hidden||id!==giftOrders.value)return;
    if(data.demo||!data.contact)throw Error('Comanda nu este disponibilă.');
    giftForm.elements.recipient.value=data.contact.name||'';
    giftForm.elements.recipientEmail.value=data.contact.email||'';
    giftFeedback.textContent=data.contact.email?'Date preluate. Le poți modifica înainte de salvare.':'Comanda nu are e-mail. Îl poți completa mai jos.';
  }catch(e){if(version===giftVersion)giftFeedback.textContent=e.message;}
  finally{if(version===giftVersion)giftCopy.disabled=!giftOrders.value;}
};
const giftList=byId('gift-list');
const giftStatus=byId('gift-form-status');
const giftListStatus=byId('gift-list-status');
const giftPrintBatch=byId('gift-print-batch');
const giftPdfBatch=byId('gift-pdf-batch');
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

const giftLetterTitle='Un dar din partea echipei AVATOR';
const giftLetterIntro=[
  'Îți mulțumim pentru comandă și pentru încrederea acordată echipei AVATOR.',
  'Sperăm ca produsele alese să răspundă așteptărilor tale.',
  'În semn de apreciere, îți oferim un card cadou pentru o comandă viitoare.'
];
const giftClosing='Cu deosebită considerație,';
const giftRepresentative='Reprezentată de domnul administrator,';
const giftInstructions='La finalizarea comenzii, introdu codul în câmpul „Cod de reducere”.';
const giftGreeting=item=>item.recipient?'Dragă '+item.recipient+',':'Dragă client AVATOR,';
const giftFacts=item=>[
  ['Valoare',voucherValue(item)],['Cod',item.code],['Valabilitate',giftValidity(item)],
  ['Utilizări',giftUsage(item)],['Se aplică',giftScope(item,true)],['Magazin online',new URL(giftStoreUrl).host]
];

function giftSignatureName(){
  const name=el('strong');
  name.className='gift-signature-name';
  name.append(el('span','Buligă'),el('span','Nelu-Remus'));
  return name;
}

function giftSiteQr(){
  const qr=el('img');
  qr.src='/store-avator-qr.svg';
  qr.alt='Cod QR către magazinul online AVATOR';
  qr.className='gift-store-qr';
  const link=el('a');
  link.href=giftStoreUrl;
  link.className='gift-qr-link';
  link.append(qr);
  return link;
}

async function downloadGiftPdfs(items,status,button){
  if(!items.length)return;
  button.disabled=true;
  status.textContent='Se pregătește PDF-ul…';
  try{
    await giftPdfDocument(items);
    status.textContent='PDF-ul este gata.';
  }catch(error){
    status.textContent=error.message;
  }finally{
    button.disabled=false;
  }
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
  message.append(el('h1',giftLetterTitle),el('p',giftGreeting(item)),
    ...giftLetterIntro.map(text=>el('p',text)));

  const details=el('dl');
  details.className='gift-letter-details';
  for(const [label,value] of giftFacts(item)){
    const row=el('div');
    const description=el('dd');
    if(label==='Magazin online'){
      const site=el('a',value);
      site.href=giftStoreUrl;
      description.append(site);
    }else description.textContent=value;
    row.append(el('dt',label),description);
    details.append(row);
  }
  const instructions=el('div');
  instructions.className='gift-letter-instructions';
  instructions.append(el('p',giftInstructions),giftSiteQr());
  message.append(details,instructions);

  const closing=el('div');
  closing.className='gift-letter-closing';
  const line=el('div');
  line.className='gift-signature-line';
  closing.append(el('p',giftClosing),el('strong','Echipa AVATOR'),
    el('p',giftRepresentative),giftSignatureName(),line,el('small','Semnătură și ștampilă'));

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
  mount.append(frame);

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
  signature.append(el('small','Administrator AVATOR'),giftSignatureName());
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

  const footer=el('footer');
  footer.className='gift-print-footer';
  footer.append(signature,terms,giftSiteQr());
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
      fiscalButton('Descarcă PDF',event=>downloadGiftPdfs([item],giftListStatus,event.currentTarget)),
      fiscalButton('Editează',()=>editGift(item)),
      giftAction(item,item.state==='paused'?'Reactivează':'Oprește','PATCH',item.state==='paused'?'active':'paused'),
      giftAction(item,'Anulează','PATCH','cancelled','Anulezi definitiv acest card cadou?')
    );
  }
  actions.append(giftAction(item,'Șterge','DELETE',undefined,'Ștergi cardul din listă? Codul va deveni inutilizabil.'));
  card.append(el('strong',item.recipient||'Card fără nume'),code,el('p',giftScope(item)),validity,actions);
  if(item.recipient_email)card.append(el('p',item.recipient_email));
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
      giftPrintBatch.hidden=giftPdfBatch.hidden=!lastGiftBatch.length;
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
  byId('gift-code-field').hidden=batch||Boolean(editingGift);
  fields.customCode.disabled=batch||Boolean(editingGift);
  byId('gift-recipient-field').hidden=Boolean(anonymous);
  fields.recipient.disabled=Boolean(anonymous);
  fields.recipientEmail.disabled=byId('gift-email-field').hidden=byId('gift-import').hidden=Boolean(anonymous);if(anonymous)closeGiftPicker();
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
  closeGiftPicker();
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
  fields.recipientEmail.value=item.recipient_email||'';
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
giftPdfBatch.addEventListener('click',event=>downloadGiftPdfs(lastGiftBatch,giftStatus,event.currentTarget));
giftPrintBatch.addEventListener('click',()=>printVouchers(lastGiftBatch,true));
giftForm.elements.mode.addEventListener('change',updateGiftLimit);
giftForm.elements.usage.addEventListener('change',updateGiftLimit);
giftForm.elements.kind.addEventListener('change',updateGiftValue);
giftForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const accessKey=key;
  const button=event.submitter;
  const {mode,recipient,recipientEmail,quantity,kind,value,starts,ends,usage,limit,productScope,customCode}=Object.fromEntries(new FormData(giftForm));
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
      code:current?.code,revision:current?.revision,customCode,
      mode,recipient,recipientEmail,kind,productCodes,value:kind==='amount'?Math.round(Number(value)*100):Number(value),
      starts,ends,quantity:batch?Number(quantity):1,limit:batch||usage==='single'?1:Number(limit)
    });
    if(workspace.hidden||key!==accessKey)return;
    resetGiftForm();
    const cards=batch?result:[result];
    if(batch){
      lastGiftBatch=cards;
      giftPrintBatch.hidden=giftPdfBatch.hidden=false;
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
  giftPrintBatch.hidden=giftPdfBatch.hidden=true;
  giftList.replaceChildren();
  giftListStatus.textContent='';
  giftStatus.textContent='';
});
resetGiftForm();
