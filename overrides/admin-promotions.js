const promoForm=byId('promo-form');
const promoList=byId('promo-list');
const promoStatus=byId('promo-status');
const promoFormStatus=byId('promo-form-status');
let editingPromo;
let printablePromotions=[];
const promoPrintSheet=byId('promo-print-sheet');
promoPrintSheet.addEventListener('click',()=>printVouchers(printablePromotions));
const promoDisplay=new Intl.DateTimeFormat('ro-RO',{dateStyle:'medium',timeStyle:'short',timeZone:'Europe/Bucharest'});
const promoInput=new Intl.DateTimeFormat('sv-SE',{
  timeZone:'Europe/Bucharest',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'
});
const promoDate=value=>promoInput.format(new Date(value)).replace(' ','T');

async function promotionApi(method='GET',body){
  const response=await fetch('/api/admin/reduceri',{
    method,headers:{'x-avator-admin-key':key,'content-type':'application/json'},
    body:body&&JSON.stringify(body)
  });
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'Operațiunea nu a reușit.');
  return result;
}

function editPromotion(item){
  editingPromo=item?.code;
  promoForm.reset();
  const fields=promoForm.elements;
  fields.code.readOnly=Boolean(item);
  fields.code.value=item?.code||'';
  fields.percent.value=item?.percent||'';
  fields.limit.value=item?.max_uses||'';
  fields.starts.value=promoDate(item?.starts_at||Date.now());
  fields.ends.value=promoDate(item?.ends_at||Date.now()+7*86400000);
  byId('promo-heading').textContent=item?'Editează '+item.code:'Cod nou';
  byId('promo-generate').hidden=Boolean(item);
  byId('promo-new').hidden=!item;
  promoFormStatus.textContent='';
}

function promotionCard(item){
  const card=el('article');
  const legacy=!item.starts_at;
  const now=new Date().toISOString();
  const label=item.cancelled?'Anulat':item.state==='paused'?'Oprit':legacy?'Activ':item.starts_at>now?'Programat':
    item.ends_at<=now?'Expirat':item.uses>=item.max_uses?'Limită atinsă':'Activ';
  card.append(el('strong',item.code+' · '+item.percent+'%'),el('p',label+
    (legacy?'':' · '+item.uses+' / '+item.max_uses+' utilizări')));
  if(!legacy)card.append(el('p',promoDisplay.format(new Date(item.starts_at))+' – '+promoDisplay.format(new Date(item.ends_at))));
  const actions=el('div');actions.className='actions';
  const action=(name,fn)=>fiscalButton(name,async event=>{
    const button=event.currentTarget;button.disabled=true;
    try{await fn();}catch(e){promoStatus.textContent=e.message;}
    finally{button.disabled=false;}
  });
  actions.append(action('Copiază codul',async()=>{
    await navigator.clipboard.writeText(item.code);promoStatus.textContent='Cod copiat: '+item.code;
  }));
  if(!item.cancelled)actions.append(
    action('Editează',()=>{editPromotion(item);promoForm.elements.percent.focus();}),
    action(item.state==='paused'?'Reactivează':'Oprește',async()=>{
      await promotionApi('PATCH',{code:item.code,state:item.state==='paused'?'active':'paused'});
      await loadPromotions();
    }),
    action('Anulează',async()=>{
      if(!confirm('Anulezi definitiv codul '+item.code+'?'))return;
      await promotionApi('PATCH',{code:item.code,state:'cancelled'});
      if(editingPromo===item.code)editPromotion();
      await loadPromotions();
    }),
    action('Tipărește eticheta',()=>printVouchers([item]))
  );
  actions.append(action('Șterge',async()=>{
    if(!confirm('Ștergi codul '+item.code+'? Comenzile care l-au folosit rămân înregistrate.'))return;
    await promotionApi('DELETE',{code:item.code});
    if(editingPromo===item.code)editPromotion();
    await loadPromotions();
  }));
  card.append(actions);return card;
}

async function loadPromotions(){
  const accessKey=key;
  promoStatus.textContent='Se încarcă…';
  try{
    const items=await promotionApi();
    if(workspace.hidden||accessKey!==key)return;
    printablePromotions=items.filter(item=>!item.cancelled);
    promoPrintSheet.disabled=!printablePromotions.length;
    promoList.replaceChildren(...items.map(promotionCard));
    promoStatus.textContent=items.length?'':'Nu ai coduri de reducere.';
  }catch(e){if(!workspace.hidden&&accessKey===key)promoStatus.textContent=e.message;}
}

byId('promo-generate').addEventListener('click',()=>{
  const values=crypto.getRandomValues(new Uint8Array(5));
  promoForm.elements.code.value='AVT-'+Array.from(values,v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
});
byId('promo-new').addEventListener('click',()=>editPromotion());
promoForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const button=event.submitter;button.disabled=true;
  const data=Object.fromEntries(new FormData(promoForm));
  data.percent=Number(data.percent);data.limit=Number(data.limit);
  try{
    await promotionApi(editingPromo?'PATCH':'POST',data);
    if(workspace.hidden)return;
    editPromotion();
    promoFormStatus.textContent='Cod salvat: '+data.code.toUpperCase()+'.';
    await loadPromotions();
  }catch(e){promoFormStatus.textContent=e.message;}
  finally{button.disabled=false;}
});
document.addEventListener('avator:admin-page',event=>{
  if(event.detail==='reduceri')loadPromotions();
});
document.addEventListener('avator:admin-logout',()=>{
  printablePromotions=[];promoPrintSheet.disabled=true;
  promoList.replaceChildren();promoStatus.textContent='';editPromotion();
});
editPromotion();
