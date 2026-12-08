const giftForm=byId('gift-form');
const giftList=byId('gift-list');
const giftStatus=byId('gift-form-status');
const giftListStatus=byId('gift-list-status');
const giftPrintBatch=byId('gift-print-batch');
const giftStoreUrl='https://store-avator.avator-contact.workers.dev/';
let lastGiftBatch=[];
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

function printedGift(card,item,brand,value,code){
  const header=el('header');
  const slogan=el('div','Personalizăm idei');
  slogan.className='gift-slogan';
  header.append(brand,slogan);

  const main=el('div');
  main.className='gift-print-main';
  main.append(el('h1','Card cadou'));
  if(item.recipient){
    const recipient=el('p',item.recipient);
    recipient.className='gift-print-recipient';
    main.append(el('small','Dăruit pentru'),recipient);
  }
  main.append(value,code);

  const signature=el('div');
  signature.className='gift-signature';
  signature.append(el('small','Administrator AVATOR'),el('strong','BULIGĂ Nelu-Remus'));
  const line=el('div');
  line.className='gift-signature-line';
  signature.append(line,el('small','Semnătură și ștampilă'));

  const terms=el('div');
  terms.className='gift-print-terms';
  terms.append(el('strong','Valabilitate'),el('span',giftValidity(item)),el('strong',giftUsage(item)),
    el('small','Folosește codul la finalizarea comenzii, în câmpul „Cod de reducere”.'));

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
    sheet.append(card);
  }
  if(gift){
    try{
      await Promise.all([...sheet.querySelectorAll('img')].map(img=>img.decode()));
    }catch{
      giftStatus.textContent='Codul QR nu s-a putut încărca. Încearcă din nou.';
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
  const status=item.uses>=item.max_uses?'Limită atinsă':item.starts_at>now?'Programat':
    item.ends_at && item.ends_at<=now?'Expirat':'Disponibil';
  const code=el('p',item.code+' · '+voucherValue(item)+' · '+status);
  const validity=el('p',giftValidity(item)+' · '+item.uses+' / '+item.max_uses+' utilizări');
  const actions=el('div');
  actions.className='actions';
  actions.append(
    fiscalButton('Tipărește cardul 10 × 15 cm',()=>printVouchers([item],true)),
    fiscalButton('Copiază codul',async()=>{
      try{
        await navigator.clipboard.writeText(item.code);
        giftListStatus.textContent='Cod copiat: '+item.code;
      }catch{
        giftListStatus.textContent='Selectează codul din listă pentru a-l copia.';
      }
    })
  );
  card.append(el('strong',item.recipient||'Card fără nume'),code,validity,actions);
  return card;
}

async function loadGiftCards(){
  const accessKey=key;
  giftListStatus.textContent='Se încarcă…';
  try{
    const cards=await giftApi();
    if(workspace.hidden||key!==accessKey)return;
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
  const batch=fields.mode.value==='batch';
  byId('gift-recipient-field').hidden=batch;
  fields.recipient.disabled=batch;
  byId('gift-quantity-field').hidden=!batch;
  fields.quantity.disabled=!batch;
  byId('gift-batch-note').hidden=!batch;
  byId('gift-usage-field').hidden=batch;
  fields.usage.disabled=batch;
  const multiple=!batch&&fields.usage.value==='multiple';
  byId('gift-limit-field').hidden=!multiple;
  giftForm.elements.limit.disabled=!multiple;
}

function resetGiftForm(){
  giftForm.reset();
  const now=Date.now();
  giftForm.elements.starts.value=giftDateInput.format(new Date(now)).replace(' ','T');
  giftForm.elements.ends.value=giftDateInput.format(new Date(now+30*86400000)).replace(' ','T');
  updateGiftValue();
  updateGiftLimit();
}

giftPrintBatch.addEventListener('click',()=>printVouchers(lastGiftBatch,true));
giftForm.elements.mode.addEventListener('change',updateGiftLimit);
giftForm.elements.usage.addEventListener('change',updateGiftLimit);
giftForm.elements.kind.addEventListener('change',updateGiftValue);
giftForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const accessKey=key;
  const button=event.submitter;
  button.disabled=true;
  const {mode,recipient,quantity,kind,value,starts,ends,usage,limit}=Object.fromEntries(new FormData(giftForm));
  try{
    const batch=mode==='batch';
    const result=await giftApi('POST',{
      mode,recipient,kind,value:kind==='amount'?Math.round(Number(value)*100):Number(value),
      starts,ends,quantity:batch?Number(quantity):1,limit:batch||usage==='single'?1:Number(limit)
    });
    if(workspace.hidden||key!==accessKey)return;
    resetGiftForm();
    const cards=batch?result:[result];
    if(batch){
      lastGiftBatch=cards;
      giftPrintBatch.hidden=false;
    }
    giftStatus.textContent=batch?'Lot generat: '+cards.length+' carduri cu coduri individuale.':'Card generat. Codul este '+result.code+'.';
    await loadGiftCards();
  }catch(error){
    if(!workspace.hidden&&key===accessKey)giftStatus.textContent=error.message;
  }finally{button.disabled=false;}
});
document.addEventListener('avator:admin-page',event=>{
  if(event.detail==='carduri-cadou')loadGiftCards();
});
document.addEventListener('avator:admin-logout',()=>{
  resetGiftForm();
  lastGiftBatch=[];
  giftPrintBatch.hidden=true;
  giftList.replaceChildren();
  giftListStatus.textContent='';
  giftStatus.textContent='';
});
resetGiftForm();
