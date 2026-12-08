const giftForm=byId('gift-form');
const giftList=byId('gift-list');
const giftStatus=byId('gift-form-status');
const giftListStatus=byId('gift-list-status');
const voucherCurrency=new Intl.NumberFormat('ro-RO',{style:'currency',currency:'RON',maximumFractionDigits:2});
const voucherValue=item=>item.amount_cents?voucherCurrency.format(item.amount_cents/100):item.percent+'% reducere';

function printVouchers(items,gift=false){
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
    card.append(brand);
    if(gift){
      card.append(el('div','Personalizăm idei'),el('h1','Card cadou'),el('p','Pentru '+item.recipient));
    }
    card.append(value,code);
    if(gift)card.append(el('small','Introdu codul la „Cod de reducere” când finalizezi comanda. O singură utilizare.'));
    card.className='voucher-print-item';
    sheet.append(card);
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
  const code=el('p',item.code+' · '+voucherValue(item)+' · '+(item.redeemed_at?'Folosit':'Disponibil'));
  const actions=el('div');
  actions.className='actions';
  actions.append(fiscalButton('Tipărește cardul 10 × 15 cm',()=>printVouchers([item],true)));
  card.append(el('strong',item.recipient),code,actions);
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
giftForm.elements.kind.addEventListener('change',updateGiftValue);
giftForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const accessKey=key;
  const button=event.submitter;
  button.disabled=true;
  const {recipient,kind,value}=Object.fromEntries(new FormData(giftForm));
  try{
    const card=await giftApi('POST',{recipient,kind,value:kind==='amount'?Math.round(Number(value)*100):Number(value)});
    if(workspace.hidden||key!==accessKey)return;
    giftForm.reset();
    updateGiftValue();
    giftList.prepend(giftCard(card));
    giftStatus.textContent='Card generat. Codul este '+card.code+'.';
    await loadGiftCards();
  }catch(error){
    if(!workspace.hidden&&key===accessKey)giftStatus.textContent=error.message;
  }finally{button.disabled=false;}
});
document.addEventListener('avator:admin-page',event=>{
  if(event.detail==='carduri-cadou')loadGiftCards();
});
document.addEventListener('avator:admin-logout',()=>{
  giftForm.reset();
  updateGiftValue();
  giftList.replaceChildren();
  giftListStatus.textContent='';
  giftStatus.textContent='';
});
