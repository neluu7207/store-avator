const partnerRoot=byId('partner-admin');
const partnerInputFields=[
  ['address','Adresă / sediu','maxlength="170"'],['cif','Identificator fiscal','maxlength="25"'],
  ['registration','Nr. Registrul Comerțului (dacă se aplică)','maxlength="45"'],
  ['representative','Titular / reprezentant','maxlength="110"'],
  ['email','E-mail','type="email" maxlength="130"'],['iban','IBAN','maxlength="40"']
];
partnerRoot.innerHTML=`
 <style>
 #partner-tabs{display:flex;flex-wrap:wrap;gap:8px;padding:14px}
 #partner-tabs [aria-pressed=true]{background:#202b27;color:white}
 #partner-admin .pc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:16px;margin-top:16px}
 #partner-admin .pc-card,#partner-admin .fiscal-list article{background:#fff;border:1px solid #ded9cb;border-radius:16px;padding:18px;margin:8px 0;overflow-wrap:anywhere;min-width:0}
 #partner-admin .pc-card h3{margin:0;font:600 23px Georgia;color:#20312b}
 #partner-admin .pc-money{display:grid;grid-template-columns:repeat(auto-fit,minmax(115px,1fr));gap:8px;margin:12px 0}
 #partner-admin .pc-money div{padding:12px;background:#f4f1e9;border-radius:10px;font-size:13px}
 #partner-admin .pc-money strong{display:block;font-size:18px;margin-top:6px}
 #partner-admin .pc-money div:first-child{background:#1e3832;color:white}
 #partner-admin .pc-money div:first-child strong{color:white}
 #partner-admin .pc-bar{height:8px;background:#e6dfce;border-radius:6px;overflow:hidden}
 #partner-admin .pc-bar div{background:#32836b;height:100%}
 #partner-admin .pc-card .actions{margin-top:16px}
 #partner-admin details>summary{cursor:pointer;font-weight:650;padding:12px 0}
 </style>
 <div class="panel fiscal-toolbar" id="partner-tabs">
  <button type="button" class="outline" data-partner-tab="overview" aria-pressed="true">Situație generală</button>
  <button type="button" class="outline" data-partner-tab="comisioane" aria-pressed="false">Comisioane</button>
  <button type="button" class="outline" data-partner-tab="contracte" aria-pressed="false">Contracte</button>
  <button type="button" class="outline" data-partner-tab="arhiva" aria-pressed="false">Arhivă și cereri</button>
  <button type="button" class="outline" data-partner-tab="pfa" aria-pressed="false">Date PFA și antet</button>
 </div>
 <section data-partner-panel="overview" class="panel">
 <h2>Portofoliu promotori</h2>
 <div class="actions"><input id="pc-find" type="search" placeholder="Caută nume sau cod" aria-label="Caută nume sau cod"><button id="pc-new" class="gold" type="button">Promotor nou</button></div>
 <div id="pc-total" class="pc-money"></div><p id="pc-info" role="status"></p><div id="pc-cards" class="pc-grid"></div>
 </section>
 <div class="panel" id="partner-selection" hidden>
  <label>Promotor<select id="partner-picker"><option value="">Alege un promotor</option></select></label>
 </div>
 <section data-partner-panel="comisioane" hidden>
  <form class="panel" id="partner-form">
   <h2 id="partner-form-title">Promotor nou</h2>
   <div class="fields">
    ${fiscalInput('name','Nume / denumire','required maxlength="120"')}
    ${fiscalInput('code','Cod de promotor','required maxlength="32" autocomplete="off"')}
    ${fiscalInput('rate','Comision (%)','required type="number" min="1" max="100" step="1"')}
    ${partnerInputFields.map(fields=>fiscalInput(...fields)).join('')}
   </div>
   <label><input type="checkbox" name="active" checked> Promotor activ</label>
   <div class="actions">
    <button class="gold" type="submit">Salvează promotorul</button>
    <button class="outline" type="button" id="partner-generate">Generează cod</button>
    <button class="outline" type="button" id="partner-new">Promotor nou</button>
   </div>
   <div class="actions" id="partner-controls"></div>
   <p role="status" id="partner-status"></p>
  </form>
  <section class="panel">
   <h2>Vânzări atribuite</h2>
   <p class="muted">Comisionul se calculează din subtotalul produselor după reducere, fără transport și împachetarea adăugată la finalizare.</p>
   <div id="partner-summary" class="partner-summary"></div>
   <p id="partner-sales-status" role="status"></p><div id="partner-sales-list" class="fiscal-list"></div>
  </section>
 </section>
 <section data-partner-panel="contracte" hidden>
  <form class="panel" id="partner-contract-form">
   <h2>Contract de promovare</h2>
   <div class="fields">
    ${fiscalInput('date','Data contractului','type="date" required')}
    ${fiscalInput('start','Data începerii','type="date" required')}
    <label>Durată<select name="duration"><option value="quarter">3 luni</option><option value="year">1 an</option><option value="twoYears">2 ani</option><option value="indefinite">Pe termen nedeterminat</option><option value="custom">Dată personalizată</option></select></label>
    ${fiscalInput('end','Data expirării','type="date" readonly')}
    <label>Document asociat<select name="previous"><option value="">Contract inițial</option></select></label>
    ${fiscalInput('paymentDays','Termen de plată (zile)','type="number" min="1" max="180" required value="15"')}
    ${fiscalInput('manual','Număr manual (opțional)','type="number" min="1" max="99999999"')}
    ${fiscalInput('channels','Canale și campanii (opțional)','maxlength="350"')}
   </div>
   <label>Condiții suplimentare<textarea name="obligations" maxlength="1400" rows="4"></textarea></label>
   <label><input type="checkbox" name="stamp"> Inserează semnătura și ștampila PFA din PNG</label>
   <details id="partner-clause-preview"><summary>Vezi contractul înainte de semnare</summary><div id="partner-clause-text"></div></details>
   <h3>Semnătura promotorului</h3>
   <p class="muted">Promotorul poate semna aici, pe acest dispozitiv, sau pe documentul tipărit. Verificați clauzele înainte de semnare. Imaginea semnăturii nu constituie o semnătură electronică calificată.</p>
   <canvas id="partner-signature" width="720" height="180" aria-label="Zonă pentru semnătura promotorului"></canvas>
   <div class="actions">
    <button class="outline" type="button" id="partner-clear-signature">Șterge desenul</button>
    <label><input type="checkbox" name="signatureAccepted"> Am primit un exemplar și sunt de acord ca semnătura mea să apară atât la „Promotor”, cât și la „Am primit un exemplar” pe ambele exemplare.</label>
   </div>
   <div class="actions">
    <button class="gold" type="submit">Înregistrează și alocă numărul</button>
    <button class="outline" type="button" id="partner-draft-pdf">Ciornă PDF · 2 exemplare</button>
    <button class="outline" type="button" id="partner-draft-print">Printează ciorna</button>
   </div>
   <p role="status" id="partner-contract-status"></p>
  </form>
  <section class="panel"><h2>Contracte înregistrate</h2><p id="partner-contract-list-status" role="status"></p><div id="partner-contract-list" class="fiscal-list"></div></section>
 </section>
 <section data-partner-panel="arhiva" hidden><div class="panel">
  <h2>Cereri de încetare</h2><p><a href="/promotor.html" target="_blank" rel="noopener">Deschide portalul promotorilor</a></p>
  <p id="termination-admin-status" role="status"></p><div id="termination-admin-list" class="fiscal-list"></div>
  <h2>Istoric contractual</h2><div id="partner-history"></div>
 </div></section>
 <section data-partner-panel="pfa"  hidden>
  <form class="panel" id="partner-profile">
   <h2>Datele tale ca PFA</h2>
   <div class="fields">
    ${fiscalInput('name','Denumirea PFA','required maxlength="150"')}
    ${partnerInputFields.map(fields=>fiscalInput(...fields)).join('')}
    ${fiscalInput('series','Serie contracte','required maxlength="16"')}
    ${fiscalInput('next','Număr de pornire','required type="number" min="1" max="99999999"')}
   </div>
   <h3>Antet și semnătură</h3>
   <div class="fields">${[['header','Antetul firmei (doar prima pagină)'],['stamp','Semnătură și ștampilă (un singur PNG)']].map(([key,label])=>
     '<div><label>'+label+'<input type="file" accept="image/png" data-partner-asset="'+key+'"></label><p data-partner-asset-state="'+key+'"></p><button class="outline" type="button" data-partner-remove="'+key+'">Elimină imaginea</button></div>'
   ).join('')}</div>
   <p class="muted">PNG de maximum 2 MB. Datele și imaginile se păstrează pentru contractele viitoare.</p>
   <button class="gold" type="submit">Salvează datele PFA</button><p id="partner-profile-status" role="status"></p>
  </form>
 </section>`;
const partnerPicker=byId('partner-picker'), partnerForm=byId('partner-form'), partnerStatus=byId('partner-status');
const partnerProfileForm=byId('partner-profile'), partnerProfileStatus=byId('partner-profile-status');
const partnerContractForm=byId('partner-contract-form'), partnerContractStatus=byId('partner-contract-status');
const partnerSalesStatus=byId('partner-sales-status'), partnerContractListStatus=byId('partner-contract-list-status');
let partners=[], selectedPartner, savedPartnerProfile, partnerTab='overview', contractId;

async function partnerApi(route='',method='GET',body){
  const response=await fetch('/api/admin/promotori'+route,{
    method,headers:{'x-avator-admin-key':key,'content-type':'application/json'},
    body:body===undefined?undefined:JSON.stringify(body)
  });
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'Operațiunea nu a reușit.');
  return result;
}
async function partnerUpload(file){
  return (await fiscalData('/imagine','POST',file)).id;
}
function fillPartnerForm(item,legacy=''){
  partnerForm.reset();
  byId('partner-form-title').textContent=item?'Editează promotorul':legacy?'Înregistrează codul existent':'Promotor nou';
  partnerForm.elements.code.readOnly=Boolean(item||legacy);
  setFiscalForm(partnerForm,item?{...item.details,...item}:{code:legacy});
  partnerForm.elements.active.checked=item?Boolean(item.active):true;
  byId('partner-generate').hidden=Boolean(item||legacy);
  partnerForm.querySelector('button[type="submit"]').disabled=Boolean(item?.archived_at);
  const controls=byId('partner-controls');controls.replaceChildren();
  if(item){
    controls.append(partnerNode('p',item.archived_at?'Promotor arhivat':'Cod '+({active:'activ',suspended:'suspendat',cancelled:'anulat'}[item.code_state]||'activ')));
    if(item.archived_at)controls.append(partnerAction('Șterge promotorul',async()=>{
      if(!confirm('Elimini promotorul '+item.code+' din listă? Contractele, comenzile și comisioanele rămân în evidență.'))return;
      try{await partnerApi('/stare/'+item.code,'DELETE');await loadPartners('');partnerStatus.textContent='Promotorul a fost eliminat din listă.';}
      catch(error){partnerStatus.textContent=error.message;}
    }));
    if(!item.archived_at){
      const actions=[item.active?['Suspendă promotorul','suspend']:['Reactivează promotorul','reactivate']];
      if(item.code_state!=='cancelled')actions.push(item.code_state==='suspended'?['Reactivează codul','reactivateCode']:['Suspendă codul','suspendCode'],['Anulează codul','cancelCode']);
      actions.push(['Arhivează promotorul','archive']);
      for(const [label,action] of actions)controls.append(partnerAction(label,async()=>{
        if(['archive','cancelCode'].includes(action)&&!confirm(label+'? Istoricul va rămâne disponibil.'))return;
        try{await partnerApi('/stare/'+item.code,'PATCH',{action});await loadPartners(item.code);}
        catch(error){partnerStatus.textContent=error.message;}
      }));
    }
  }
}
async function loadPartners(preferred=partnerPicker.value){
  try{
    const result=await partnerApi();
    if(workspace.hidden)return;
    partners=result.partners;
    partnerPicker.replaceChildren(new Option('Alege un promotor',''),
      ...partners.map(item=>new Option(item.name+' · '+item.code+(item.archived_at?' · Arhivat':item.active?'':' · Suspendat'),item.code)),
      ...result.legacy.map(code=>new Option(code+' · cod existent','legacy:'+code)));
    partnerPicker.value=preferred;
    choosePartner();
  }catch(error){partnerStatus.textContent=error.message;}
}
function choosePartner(){
  selectedPartner=partners.find(item=>item.code===partnerPicker.value);
  const legacy=partnerPicker.value.startsWith('legacy:')?partnerPicker.value.slice(7):'';
  fillPartnerForm(selectedPartner,legacy);
  if(partnerForm.parentElement.tagName==='DETAILS')partnerForm.parentElement.open=!selectedPartner;
  if(legacy)partnerStatus.textContent='Completează datele pentru a gestiona codul existent aici.';
  else partnerStatus.textContent='';
  resetPartnerContract();
  if(partnerTab==='overview')partnerOverview();
  if(partnerTab==='comisioane')loadPartnerSales();
  if(partnerTab==='contracte')loadPartnerContracts();
  if(partnerTab==='arhiva')loadPartnerArchive();
}
partnerPicker.addEventListener('change',choosePartner);
byId('partner-new').addEventListener('click',()=>{partnerPicker.value='';choosePartner();partnerForm.elements.name.focus();});
byId('partner-generate').addEventListener('click',()=>{
  partnerForm.elements.code.value='PROMO-'+Array.from(crypto.getRandomValues(new Uint8Array(4)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase();
});
partnerForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const data=Object.fromEntries(new FormData(partnerForm)), button=event.submitter;
  data.rate=Number(data.rate);data.active=partnerForm.elements.active.checked;
  button.disabled=true;
  try{
    const {code}=await partnerApi('',selectedPartner?'PUT':'POST',data);
    await loadPartners(code);partnerStatus.textContent='Promotor salvat: '+code+'.';
  }catch(error){partnerStatus.textContent=error.message;}
  finally{button.disabled=false;}
});

function partnerShownBase(row){
  return row.base??(row.total===null?null:row.order_base??(row.subtotal===null?null:Math.max(0,row.subtotal-(row.discount||0))));
}
async function loadPartnerSales(){
  const item=selectedPartner, list=byId('partner-sales-list'), stats=byId('partner-summary');
  list.replaceChildren();stats.replaceChildren();
  if(!item){partnerSalesStatus.textContent='Alege un promotor pentru a vedea vânzările.';return;}
  partnerSalesStatus.textContent='Se încarcă…';
  try {
    const {rows}=await partnerApi('/vanzari/'+item.code);
    if(selectedPartner!==item||workspace.hidden)return;
    const amounts={pending:0,confirmed:0,paid:0};
    for(const row of rows){
      const base=partnerShownBase(row),rate=row.order_rate??row.rate??item.rate;
      const amount=row.commission??(base===null?null:Math.round(base*rate/100));
      if(row.state in amounts)amounts[row.state]+=amount??0;
      const card=el('article');
      const labels={pending:'Încasare neconfirmată',confirmed:'De plătit',paid:'Plătit',excluded:'Exclus'};
      const date=new Intl.DateTimeFormat('ro-RO',{dateStyle:'short',timeZone:'Europe/Bucharest'}).format(new Date(row.created_at));
      card.append(el('strong',row.reference+' · '+labels[row.state]),el('p',date+' · Bază: '+
        (base===null?'de completat':fiscalMoney(base))+' · Comision '+rate+'%: '+(amount===null?'—':fiscalMoney(amount))));
      if(row.order_rate===null&&row.rate===null)card.append(el('p','Cod vechi: se folosește procentul curent până la confirmare.'));
      const actions=el('div');actions.className='actions';
      const action=(label,state)=>fiscalButton(label,async event=>{
        const button=event.currentTarget;
        const data={id:row.id,state};
        if(state==='confirmed'){
          const response=prompt('Baza efectiv încasată pentru comision, în lei (fără livrare și împachetare):',base===null?'':(base/100).toFixed(2));
          if(response===null)return;
          if(!/^\d+(?:[.,]\d{1,2})?$/.test(response.trim())){partnerSalesStatus.textContent='Introdu o sumă validă în lei.';return;}
          data.base=Math.round(Number(response.replace(',','.'))*100);
        }
        if(state==='paid'&&!confirm('Ai plătit comisionul de '+fiscalMoney(amount)+' către promotor?'))return;
        if(state==='excluded'&&!confirm('Excluzi această comandă din comision?'))return;
        button.disabled=true;
        try{await partnerApi('/vanzari/'+item.code,'PATCH',data);await loadPartnerSales();}
        catch(e){partnerSalesStatus.textContent=e.message;}
        finally{button.disabled=false;}
      });
      if(row.state!=='paid')actions.append(action(row.state==='confirmed'?'Actualizează baza':'Confirmă încasarea','confirmed'));
      if(row.state==='confirmed')actions.append(action('Marchează comision plătit','paid'));
      if(row.state!=='excluded'&&row.state!=='paid')actions.append(action('Exclude comanda','excluded'));
      card.append(actions);list.append(card);
    }
    for(const [label,value] of [['Estimat, neconfirmat',amounts.pending],['De plătit',amounts.confirmed],['Plătit',amounts.paid]]){
      const stat=el('div');stat.append(el('span',label),el('strong',fiscalMoney(value)));stats.append(stat);
    }
    partnerSalesStatus.textContent=rows.length?rows.length+' comenzi atribuite.':'Nu sunt încă vânzări atribuite.';
  }catch(error){if(selectedPartner===item)partnerSalesStatus.textContent=error.message;}
}

const signaturePad=byId('partner-signature'), pen=signaturePad.getContext('2d');
let drawing=false, hasSignature=false;
function clearPartnerSignature(){
  pen.clearRect(0,0,signaturePad.width,signaturePad.height);
  hasSignature=false;drawing=false;partnerContractForm.elements.signatureAccepted.checked=false;
}
function signaturePoint(event){
  const box=signaturePad.getBoundingClientRect();
  return [(event.clientX-box.left)*signaturePad.width/box.width,(event.clientY-box.top)*signaturePad.height/box.height];
}
signaturePad.addEventListener('pointerdown',event=>{
  if(event.button!==0)return;
  signaturePad.setPointerCapture(event.pointerId);
  pen.beginPath();pen.moveTo(...signaturePoint(event));pen.strokeStyle='#1341a8';pen.lineCap='round';pen.lineJoin='round';pen.lineWidth=3.5;
  drawing=true;partnerContractForm.elements.signatureAccepted.checked=false;
});
signaturePad.addEventListener('pointermove',event=>{
  if(!drawing)return;
  pen.lineTo(...signaturePoint(event));pen.stroke();hasSignature=true;
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])signaturePad.addEventListener(event,()=>{drawing=false;});
byId('partner-clear-signature').addEventListener('click',clearPartnerSignature);

const partnerClausePreview=byId('partner-clause-preview'), partnerClauseText=byId('partner-clause-text');
let clauseVersion=0;
partnerClausePreview.addEventListener('toggle',async ()=>{
  if(!partnerClausePreview.open)return;
  const sequence=++clauseVersion;
  if(!selectedPartner){partnerClauseText.textContent='Alege mai întâi un promotor.';return;}
  try{
    const pfa=await getPartnerProfile();
    if(sequence!==clauseVersion||!partnerClausePreview.open)return;
    const fields=Object.fromEntries(new FormData(partnerContractForm));
    const clauses=partnerClauses(editingPC?editValues(fields):{...fields,pfa,partner:{...selectedPartner,...selectedPartner.details}});
    partnerClauseText.replaceChildren(...clauses.map(([title,text])=>{
      const section=el('section');section.append(el('h3',title),el('p',text));return section;
    }));
  }catch(error){if(sequence===clauseVersion)partnerClauseText.textContent=error.message;}
});
partnerContractForm.addEventListener('input',event=>{
  if(event.target.name==='signatureAccepted')return;
  if(hasSignature)clearPartnerSignature();
  if(partnerClausePreview.open)partnerClausePreview.open=false;
});
let editingPC=null;
const pcEditor=el('fieldset'),pcSubmit=partnerContractForm.querySelector('button[type=submit]');
pcEditor.hidden=true;pcEditor.disabled=true;
pcEditor.innerHTML='<legend>Editare contract</legend><p>Modificările se aplică acestui contract. Codul rămâne legat de același promotor. Comisionul din magazin se schimbă separat în profil. Semnătura anterioară nu se transferă.</p>';
const editFields=[['name','Nume / denumire','maxlength="120" required'],...partnerInputFields];
pcEditor.insertAdjacentHTML('beforeend',fiscalInput('editSeries','Serie','required maxlength="16"')+
  ['pfa','partner'].map(group=>'<h3>'+(group==='pfa'?'Beneficiar':'Promotor')+'</h3><div class="fields">'+editFields.map(([k,label,attr])=>fiscalInput(group+'_'+k,label,attr)).join('')+'</div>').join('')+
  fiscalInput('editRate','Comision contractual (%)','type="number" min="1" max="100" required'));
const articleBox=el('div'),formFields=partnerContractForm.elements;
function editValues(fields){
  for(const name of ['pfa','partner'])fields[name]=Object.fromEntries(editFields.map(([k])=>[k,formFields[name+'_'+k].value.trim()]));
  fields.partner.rate=Number(formFields.editRate.value);fields.partner.code=editingPC.code||editingPC.value.partner.code;
  fields.series=formFields.editSeries.value;fields.revision=editingPC.value.revision||0;
  fields.version=editingPC.value.version||2;
  if(articleBox.children.length)fields.articles=[...articleBox.children].map(box=>[box.querySelector('input').value,box.querySelector('textarea').value]);
  return fields;
}
function editArticles(rows){
  articleBox.replaceChildren();
  for(const [title,body] of rows){
    const div=el('div'),a=el('label','Titlu articol'),b=el('label','Conținut'),input=el('input'),area=el('textarea');
    input.value=title;area.value=body;area.rows=6;input.required=area.required=true;area.maxLength=4000;
    a.append(input);b.append(area);div.append(a,b);articleBox.append(div);
  }
  clearPartnerSignature();partnerClausePreview.open=false;
}
pcEditor.append(fiscalButton('Personalizează articolele',()=>{
  if(articleBox.children.length&&!confirm('Înlocuiești textele personalizate cu cele generate din datele formularului?'))return;
  const data=editValues(Object.fromEntries(new FormData(partnerContractForm)));
  delete data.articles;editArticles(partnerClauses(data));
}),el('p','După personalizare, articolele rămân fixe. Dacă modifici alte câmpuri, regenerează sau actualizează și textul.'),articleBox,
 fiscalButton('Revino la articole automate',()=>editArticles([])),fiscalButton('Renunță la editare',()=>resetPartnerContract()));
partnerContractForm.querySelector('h2').after(pcEditor);
function beginEditPC(doc){
  resetPartnerContract();
  editingPC=doc;
  pcEditor.disabled=pcEditor.hidden=false;
  partnerContractForm.parentElement.open=true;
  const v=doc.value;
  for(const name of ['date','start','duration','end','previous','paymentDays','channels','obligations'])formFields[name].value=v[name]??(name==='duration'?'custom':'');
  formFields.manual.value=doc.number;formFields.manual.required=true;formFields.editSeries.value=doc.series;
  formFields.stamp.checked=!!v.stamp;formFields.editRate.value=v.partner.rate;
  for(const group of ['pfa','partner'])for(const [k] of editFields)formFields[group+'_'+k].value=v[group][k]||'';
  editArticles(v.articles||[]);updateContractExpiry();
  pcSubmit.textContent='Salvează modificările';
  partnerContractForm.querySelector('h2').textContent='Editează '+partnerReference(doc);
  partnerContractForm.scrollIntoView({block:'start'});
}
function resetPartnerContract(){
  editingPC=null;pcEditor.disabled=pcEditor.hidden=true;articleBox.replaceChildren();
  formFields.manual.required=false;pcSubmit.textContent='Înregistrează și alocă numărul';
  partnerContractForm.querySelector('h2').textContent='Contract de promovare';
  partnerContractForm.reset();
  partnerClausePreview.open=false;partnerClauseText.replaceChildren();clauseVersion++;
  contractId=undefined;
  const today=todayFiscal();
  setFiscalForm(partnerContractForm,{date:today,start:today});
  updateContractExpiry();
  clearPartnerSignature();
  partnerContractStatus.textContent='';
}
async function getPartnerProfile(){
  savedPartnerProfile=await partnerApi('/profil');
  return savedPartnerProfile;
}
function partnerProfileImages(){
  for(const field of ['header','stamp'])partnerProfileForm.querySelector('[data-partner-asset-state='+field+']').textContent=
    savedPartnerProfile?.[field]?'Imagine configurată':'Fără imagine';
}
async function loadPartnerProfile(){
  try{
    setFiscalForm(partnerProfileForm,await getPartnerProfile());
    partnerProfileImages();partnerProfileStatus.textContent='';
  }catch(error){partnerProfileStatus.textContent=error.message;}
}
for(const button of partnerProfileForm.querySelectorAll('[data-partner-remove]'))button.addEventListener('click',()=>{
  if(!savedPartnerProfile)return;
  savedPartnerProfile[button.dataset.partnerRemove]='';
  partnerProfileForm.querySelector('[data-partner-asset='+button.dataset.partnerRemove+']').value='';
  partnerProfileImages();
});
partnerProfileForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const data={...savedPartnerProfile,...Object.fromEntries(new FormData(partnerProfileForm))}, button=event.submitter;
  data.next=Number(data.next);button.disabled=true;
  try{
    for(const field of ['header','stamp']){
      const file=partnerProfileForm.querySelector('[data-partner-asset='+field+']').files[0];
      if(file)data[field]=await partnerUpload(file);
    }
    await partnerApi('/profil','PUT',data);
    partnerProfileForm.reset();clearPartnerSignature();partnerClausePreview.open=false;
    await loadPartnerProfile();partnerProfileStatus.textContent='Datele PFA au fost salvate.';
  }catch(error){partnerProfileStatus.textContent=error.message;}
  finally{button.disabled=false;}
});

function updateContractExpiry(){
  const {start,duration,end}=partnerContractForm.elements;
  end.readOnly=duration.value!=='custom';
  if(!end.readOnly)return;
  const months={quarter:3,year:12,twoYears:24}[duration.value];
  if(!start.value||!months){end.value='';return;}
  const [year,month,day]=start.value.split('-').map(Number);
  const date=new Date(Date.UTC(year,month-1+months,1));
  date.setUTCDate(Math.min(day,new Date(Date.UTC(date.getUTCFullYear(),date.getUTCMonth()+1,0)).getUTCDate()));
  end.value=date.toISOString().slice(0,10);
}
for(const field of ['start','duration'])partnerContractForm.elements[field].addEventListener('change',updateContractExpiry);
async function currentContract(){
  if(!selectedPartner)throw Error('Alege un promotor înregistrat.');
  if(!partnerContractForm.reportValidity())return;
  const pfa=await getPartnerProfile();
  if(!editingPC&&(!pfa.name||!pfa.cif||!pfa.address||!selectedPartner.details.address))throw Error('Completează denumirea, CIF-ul și adresa PFA, plus adresa promotorului.');
  const fields=Object.fromEntries(new FormData(partnerContractForm));
  if(fields.end&&fields.end<fields.start)throw Error('Data încheierii trebuie să fie după data începerii.');
  fields.paymentDays=Number(fields.paymentDays);
  fields.manual=fields.manual===''?null:Number(fields.manual);
  fields.stamp=partnerContractForm.elements.stamp.checked;
  if(fields.stamp&&!pfa.stamp)throw Error('Încarcă semnătura și ștampila din „Date PFA și antet”.');
  if(hasSignature&&!partnerContractForm.elements.signatureAccepted.checked)throw Error('Promotorul trebuie să confirme primirea exemplarului și aplicarea semnăturii în ambele locuri.');
  fields.receiptAccepted=hasSignature&&partnerContractForm.elements.signatureAccepted.checked;
  fields.signature=hasSignature?await partnerUpload(await new Promise(resolve=>signaturePad.toBlob(resolve,'image/png'))):'';
  if(editingPC){
    editValues(fields);
    return {fields,pfa:{...pfa,...fields.pfa},partner:fields.partner};
  }
  return {fields,pfa,partner:selectedPartner};
}
partnerContractForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const button=event.submitter;button.disabled=true;
  try{
    const prepared=await currentContract();
    if(!prepared)return;
    if(editingPC){
      const updated=await partnerApi('/contracte/'+prepared.partner.code,'PUT',{...prepared.fields,id:editingPC.id});
      resetPartnerContract();partnerContractStatus.textContent='Contract actualizat: '+partnerReference(updated);
      await loadPartnerContracts();return;
    }
    contractId??=crypto.randomUUID();
    const doc=await partnerApi('/contracte/'+prepared.partner.code,'POST',{...prepared.fields,id:contractId});
    resetPartnerContract();
    partnerContractStatus.textContent='Contract înregistrat: '+partnerReference(doc)+'.';
    await loadPartnerContracts();
  }catch(error){partnerContractStatus.textContent=error.message;}
  finally{button.disabled=false;}
});
for(const [id,print] of [['partner-draft-pdf',false],['partner-draft-print',true]]){
  byId(id).addEventListener('click',async event=>{
    const button=event.currentTarget, popup=print?window.open('','_blank'):null;
    if(print&&!popup){partnerContractStatus.textContent='Permite fereastra de imprimare sau descarcă PDF-ul.';return;}
    button.disabled=true;
    try{
      const data=await currentContract();
      if(!data){popup?.close();return;}
      await exportPartnerContract({series:data.fields.series,number:editingPC?data.fields.manual:null,value:{...data.fields,pfa:data.pfa,partner:{...data.partner,...data.partner.details}}},popup);
    }catch(error){popup?.close();partnerContractStatus.textContent=error.message;}
    finally{button.disabled=false;}
  });
}
async function loadPartnerContracts(){
  const item=selectedPartner, list=byId('partner-contract-list');
  list.replaceChildren();
  if(!item){partnerContractListStatus.textContent='Alege un promotor pentru a vedea contractele.';return;}
  partnerContractListStatus.textContent='Se încarcă…';
  try{
    const {rows}=await partnerApi('/contracte/'+item.code);
    if(selectedPartner!==item||workspace.hidden)return;
    partnerContractForm.elements.previous.replaceChildren(new Option('Contract inițial',''),
      ...rows.map(doc=>new Option('Act adițional la '+partnerReference(doc),doc.id)));
    partnerContractListStatus.textContent=rows.length?'':'Nu sunt contracte înregistrate.';
    for(const doc of rows){
      const card=el('article');
      card.append(el('strong',partnerReference(doc)+' · '+partnerDate(doc.value.date)),el('p',doc.value.partner.name+' · '+doc.value.partner.rate+'% comision'));
      card.append(el('p',contractLabels[doc.status]+' · '+partnerDate(doc.value.start)+' – '+(doc.value.end?partnerDate(doc.value.end):'nedeterminat')));
      const actions=el('div');actions.className='actions';
      if(!['cancelled','ending','terminated'].includes(doc.status)){
        if(!item.archived_at)actions.append(fiscalButton('Editează contractul',()=>beginEditPC(doc)));
        const controls=doc.status==='suspended'||doc.status==='pending'?[['Activează','active']]:[['Suspendă','suspended'],['În așteptare','pending']];
        for(const [label,state] of [...controls,['Anulează contractul','cancelled']])actions.append(partnerAction(label,async()=>{
          if(state==='cancelled'&&!confirm('Anulezi contractul '+partnerReference(doc)+'?'))return;
          try{await partnerApi('/contracte/'+item.code,'PATCH',{id:doc.id,state});await loadPartnerContracts();}
          catch(error){partnerContractListStatus.textContent=error.message;}
        }));
      }
      const receipt=el('input');
      if(doc.value.signature && doc.value.receiptAccepted!==true){
        receipt.type='checkbox';
        const label=el('label');
        label.append(receipt, ' Eu, '+doc.value.partner.name+', confirm că am primit un exemplar și accept aplicarea semnăturii mele și la „Am primit un exemplar” pentru acest export.');
        card.append(el('p','Lipsește confirmarea de primire. Bifa de mai jos se completează de către promotor.'),label);
      }
      for(const [label,print] of [['PDF · 2 exemplare + 10 carduri',false],['Printează 2 exemplare + 10 carduri',true]]){
        actions.append(fiscalButton(label,async event=>{
          const button=event.currentTarget,popup=print?window.open('','_blank'):null;
          if(print&&!popup){partnerContractListStatus.textContent='Permite fereastra de imprimare sau descarcă PDF-ul.';return;}
          button.disabled=true;
          try{
            const copy=receipt.checked?{...doc,value:{...doc.value,receiptAccepted:true}}:doc;
            receipt.checked=false;
            await exportPartnerContract(copy,popup);
          }
          catch(error){popup?.close();partnerContractListStatus.textContent=error.message;}
          finally{button.disabled=false;}
        }));
      }
      card.append(actions);list.append(card);
    }
  }catch(error){if(selectedPartner===item)partnerContractListStatus.textContent=error.message;}
}
function showPartnerTab(tab){
  partnerTab=tab;
  for(const section of partnerRoot.querySelectorAll('[data-partner-panel]'))section.hidden=section.dataset.partnerPanel!==tab;
  for(const button of partnerRoot.querySelectorAll('[data-partner-tab]'))button.setAttribute('aria-pressed',String(button.dataset.partnerTab===tab));
  byId('partner-selection').hidden=tab==='pfa'||tab==='overview';
  if(tab==='overview')partnerOverview();
  if(tab==='pfa')loadPartnerProfile();
  if(tab==='comisioane')loadPartnerSales();
  if(tab==='contracte')loadPartnerContracts();
  if(tab==='arhiva')loadPartnerArchive();
}
for(const button of partnerRoot.querySelectorAll('[data-partner-tab]'))button.addEventListener('click',()=>showPartnerTab(button.dataset.partnerTab));
document.addEventListener('avator:admin-page',event=>{if(event.detail==='promotori')loadPartners();});
document.addEventListener('avator:admin-logout',()=>{
  partners=[];selectedPartner=undefined;savedPartnerProfile=undefined;
  partnerPicker.replaceChildren(new Option('Alege un promotor',''));
  fillPartnerForm();resetPartnerContract();partnerProfileForm.reset();
  for(const id of ['partner-sales-list','partner-summary','partner-contract-list'])byId(id).replaceChildren();
});
resetPartnerContract();

let selectedTermination;
async function loadPartnerArchive(){
  const list=byId('termination-admin-list'), log=byId('partner-history'), status=byId('termination-admin-status');
  const code=selectedPartner?.code;
  const report=error=>{status.textContent=error.message;};
  status.textContent='Se încarcă…';
  try{
    const response=await fetch('/api/admin/incetari'+(code?'/'+encodeURIComponent(code):''),{headers:{'x-avator-admin-key':key}});
    const data=await response.json();
    if(!response.ok)throw Error(data.error);
    if(workspace.hidden||selectedPartner?.code!==code)return;
    list.replaceChildren(...data.requests.map(row=>{
      const choices={submitted:[['Începe analiza','review'],['Respinge','rejected']],review:[['Aprobă','approved'],['Respinge','rejected']],approved:[['Semnează și finalizează','complete'],['Respinge','rejected']]};
      const actions=(choices[row.state]||[]).map(([label,state])=>partnerAction(label,async()=>{
        if(['rejected','complete'].includes(state)&&!confirm(state==='complete'?'Confirmi că ai citit cererea și semnezi electronic prin contul tău personal?':'Respingi această cerere?'))return;
        try{
          const reply=await fetch('/api/admin/incetari',{method:'PATCH',headers:{'x-avator-admin-key':key,'content-type':'application/json'},
            body:JSON.stringify({id:row.id,state,hash:row.document_hash,accepted:state==='complete'})});
          if(!reply.ok)throw Error((await reply.json()).error);
          await loadPartnerArchive();
        }catch(error){report(error);}
      }));
      return terminationCard(row,actions,report);
    }));
    status.textContent=data.requests.length?'':'Nu sunt cereri transmise.';
    if(selectedTermination){
      document.getElementById('termination-'+selectedTermination)?.scrollIntoView();
      selectedTermination=undefined;
    }
    const labels={suspend:'Promotor suspendat',reactivate:'Promotor reactivat',archive:'Promotor arhivat',suspendCode:'Cod suspendat',reactivateCode:'Cod reactivat',cancelCode:'Cod anulat',edited:'Contract editat',created:'Contract înregistrat'};
    const rows=code?(await partnerApi('/istoric/'+code)).rows:[];
    if(selectedPartner?.code===code&&!workspace.hidden)log.replaceChildren(...rows.map(row=>partnerNode('p',partnerTime.format(new Date(row.created_at))+' · '+(labels[row.action]||contractLabels[row.action]||terminationLabels[row.action]||row.action))));
  }catch(error){report(error);}
}
async function openTerminationNotification(event){
  selectedTermination=event.request_id;
  if(location.hash!=='#promotori')location.hash='promotori';
  await loadPartners(event.reference);
  showPartnerTab('arhiva');
}

const pcCards=byId('pc-cards'),pcTotal=byId('pc-total'),pcInfo=byId('pc-info'),pcFind=byId('pc-find');
let pcVersion=0;
function pcFilter(){
  const q=pcFind.value.toLocaleLowerCase('ro').trim();
  for(const card of pcCards.children)card.hidden=!card.dataset.search.includes(q);
}
pcFind.oninput=pcFilter;
function pcSelect(code,tab){
  partnerPicker.value=code;
  partnerTab=tab;choosePartner();
  partnerForm.parentElement.open=!selectedPartner;
  partnerContractForm.parentElement.open=false;
  for(const section of partnerRoot.querySelectorAll('[data-partner-panel]'))section.hidden=section.dataset.partnerPanel!==tab;
  for(const btn of partnerRoot.querySelectorAll('[data-partner-tab]'))btn.setAttribute('aria-pressed',String(btn.dataset.partnerTab===tab));
  byId('partner-selection').hidden=false;
  partnerRoot.scrollIntoView({block:'start'});
}
byId('pc-new').onclick=()=>{pcSelect('','comisioane');partnerForm.elements.name.focus();};
function pcAmounts(root,a){
  root.replaceChildren();
  for(const [label,k] of [['De plătit','confirmed'],['Plătit','paid'],['Estimat','pending']]){
    const cell=el('div',label);cell.append(el('strong',fiscalMoney(a[k])));root.append(cell);
  }
}
async function partnerOverview(){
  const version=++pcVersion;
  pcCards.replaceChildren();pcTotal.replaceChildren();
  pcInfo.textContent='Se încarcă situația promotorilor…';
  let failed=0,count=0;
  const total={paid:0,confirmed:0,pending:0};
  const queue=partners.map(item=>{
    const card=el('article');card.className='pc-card';card.dataset.search=(item.name+' '+item.code).toLocaleLowerCase('ro');
    const info=el('div','Se încarcă…'),buttons=el('div');buttons.className='actions';
    buttons.append(fiscalButton('Comisioane',()=>pcSelect(item.code,'comisioane')),fiscalButton('Contracte',()=>pcSelect(item.code,'contracte')));
    card.append(el('h3',item.name),el('p',item.code+' · '+item.rate+'% · '+(item.archived_at?'Arhivat':item.active?'Activ':'Suspendat')),info,buttons);
    pcCards.append(card);return {item,info};
  });
  pcFilter();
  async function worker(){
    while(queue.length&&version===pcVersion&&!workspace.hidden&&partnerTab==='overview'){
      const {item,info}=queue.shift();
      try{
        const [sales,contracts]=await Promise.all(['/vanzari/','/contracte/'].map(path=>partnerApi(path+item.code)));
        if(version!==pcVersion||workspace.hidden)return;
        const a={pending:0,confirmed:0,paid:0};let unknown=0;
        for(const row of sales.rows){
          if(!Object.hasOwn(a,row.state))continue;
          const base=partnerShownBase(row);
          const amount=row.commission??(base===null?null:Math.round(base*(row.order_rate??row.rate??item.rate)/100));
          if(amount===null){unknown++;continue;}
          a[row.state]+=amount;
        }
        for(const k of Object.keys(a))total[k]+=a[k];
        const stats=el('div');stats.className='pc-money';pcAmounts(stats,a);
        const bar=el('div'),fill=el('div');bar.className='pc-bar';
        const pct=Math.round(a.paid*100/(a.paid+a.confirmed||1));fill.style.width=pct+'%';bar.append(fill);
        info.replaceChildren(stats,bar,el('p',pct+'% din comisioanele confirmate sunt plătite'));
        if(unknown)info.append(el('p','Fără bază de calcul: '+unknown));
        const active=contracts.rows.filter(c=>c.status==='active');
        info.append(el('strong',sales.rows.length+' comenzi · '+contracts.rows.length+' contracte · '+active.length+' active'));
        for(const doc of active)info.append(el('p',partnerReference(doc)+' · '+(doc.value.end?'până la '+partnerDate(doc.value.end):'durată nedeterminată')));
        count++;
      }catch{failed++;info.textContent='Date indisponibile. Redeschide situația generală.';}
    }
  }
  await Promise.all([worker(),worker(),worker()]);
  if(version!==pcVersion||workspace.hidden||partnerTab!=='overview')return;
  pcAmounts(pcTotal,total);
  pcInfo.textContent='Totaluri pentru '+count+' promotori · inclusiv arhivați. Estimările exclud comenzile fără bază.'+(failed?' Date lipsă pentru '+failed+' promotori.':'');
}
for(const form of [partnerForm,partnerContractForm]){
  const panel=form.parentElement,details=document.createElement('details');
  details.append(el('summary',form===partnerForm?'Date și administrare promotor':'Contract nou și semnare'));
  panel.append(details);details.append(form);
  if(form===partnerForm){
    details.open=!selectedPartner;
    partnerPicker.addEventListener('change',()=>details.open=!selectedPartner);
    byId('pc-new').addEventListener('click',()=>{details.open=true;partnerForm.elements.name.focus();});
  }
}
document.addEventListener('avator:admin-logout',()=>{
  pcVersion++;pcCards.replaceChildren();pcTotal.replaceChildren();pcInfo.textContent='';pcFind.value='';
});
