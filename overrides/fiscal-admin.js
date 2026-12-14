const fiscalLabels={invoice:'Facturi',receipt:'Chitanțe'};
let orderInvoice;

async function fiscalRequest(path='',method='GET',body) {
  const raw=body instanceof Blob;
  const response=await fetch('/api/admin/documente'+path,{
    method,headers:{'x-avator-admin-key':key,'content-type':raw?'image/png':'application/json'},
    body:body===undefined?undefined:raw?body:JSON.stringify(body)
  });
  if(!response.ok) throw Error((await response.json()).error || 'Operațiunea nu a reușit.');
  return response;
}
const fiscalData=async (...args)=>(await fiscalRequest(...args)).json();
const todayFiscal=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Bucharest'}).format(new Date());
const fiscalInput=(name,label,options='')=>'<label>'+label+'<input name="'+name+'" '+options+'></label>';

const fiscalFieldsHtml = [
  ['name','Denumire / nume','required maxlength="150"'],['cif','CIF / cod fiscal','maxlength="20"'],
  ['registration','Nr. Registrul Comerțului','maxlength="40"'],['address','Adresă','maxlength="180"'],
  ['city','Localitate','maxlength="80"'],['county','Județ sau cod (ex. RO-MH)','maxlength="60"'],
  ['postcode','Cod poștal','maxlength="12"'],['country','Cod țară','maxlength="2" value="RO"']
].map(fields=>fiscalInput(...fields)).join('');

function fiscalButton(label,action,style='outline') {
  const button=el('button',label);
  button.type='button';button.className=style;
  button.addEventListener('click',action);
  return button;
}

function setFiscalForm(form,data) {
  for(const [name,value] of Object.entries(data)) {
    if(form.elements[name])form.elements[name].value=value??'';
  }
}

function fiscalPage(kind,root,registry) {
  const invoice=kind==='invoice';
  const single=invoice?'Factură':'Chitanță';
  root.innerHTML=`
    <div class="panel fiscal-toolbar fiscal-start">
      <button type="button" class="outline" data-new><strong>${single} nouă, manual</strong><span>Completează datele documentului</span></button>
      <button type="button" class="gold" data-order><strong>Preia dintr-o comandă</strong><span>Alege comanda și verifică datele preluate</span></button>
      ${invoice?'<a class="outline" href="https://www.anaf.ro/CompletareFactura/faces/factura/informatiigenerale.xhtml" target="_blank" rel="noopener">Instrumente ANAF ↗</a>':''}
    </div>
    <section class="panel" data-order-picker hidden>
      <h2>Selectează o comandă</h2>
      <form class="fiscal-range" data-order-search>
        ${fiscalInput('q','Caută după codul comenzii sau numele clientului','type="search" maxlength="100"')}
        <button type="submit" class="outline">Caută</button>
      </form>
      <label>Comandă<select data-order-select></select></label>
      <div class="actions">
        <button type="button" class="gold" data-order-apply disabled>Preia datele comenzii</button>
        <button type="button" class="outline" data-order-more hidden>Următoarele comenzi</button>
        <button type="button" class="outline" data-order-close>Închide</button>
      </div>
      <p data-order-status role="status"></p>
    </section>
    <p data-editor-status role="status"></p>
    <form class="panel fiscal-form" hidden>
      <h2 data-editor>${single} nouă</h2>
      <div class="fields">
        ${fiscalInput('date','Data','type="date" required')}
        ${invoice?fiscalInput('due','Scadență','type="date"'):''}
      </div>
      <h3>Client</h3><div class="fields">${fiscalFieldsHtml}</div>
      ${invoice?`<h3>Produse și servicii</h3>
        <div data-lines></div><button class="outline" type="button" data-add-line>Adaugă poziție</button>
        <div class="fields">
          ${fiscalInput('discountCode','Cod de reducere','maxlength="32" autocomplete="off"')}
        </div>
        <p data-discount-status role="status"></p>
        <p data-estimate role="status"></p><label>Mențiuni<textarea name="notes" maxlength="500" rows="2"></textarea></label>`
        :`<div class="fields">${fiscalInput('amount','Suma încasată (lei)','type="number" step=".01" min=".01" max="1000000" required')}
        ${fiscalInput('words','Suma în litere','maxlength="180"')}</div>
        ${fiscalInput('reason','Reprezentând','required maxlength="240"')}`}
      <div class="actions"><button type="submit" class="gold">Salvează ciorna</button><button type="button" class="outline" data-close>Închide</button></div>
    </form>`;
  registry.innerHTML=`
    <section class="panel">
      <h2>${fiscalLabels[kind]} pe perioadă</h2>
      <form class="fiscal-range">
        ${fiscalInput('from','De la','type="date"')}${fiscalInput('to','Până la','type="date"')}
        ${invoice?`<label>Starea facturilor<select name="invoiceStatus">
          <option value="current">Emise și ciorne</option>
          <option value="issued">Doar emise</option>
          <option value="void">Doar anulate</option>
          <option value="all">Toate, inclusiv anulate</option>
        </select></label>`:''}
        <button class="outline" type="submit">Aplică perioada</button>
        <button class="outline" type="button" data-export>Descarcă raport CSV</button>
        <button class="outline" type="button" data-export-pdf>Descarcă raport PDF</button>
      </form>
      <p data-status role="status"></p>
      <div class="fiscal-list" data-list></div>
    </section>`;
  const form=root.querySelector('.fiscal-form'), list=registry.querySelector('[data-list]');
  const state=registry.querySelector('[data-status]'), range=registry.querySelector('.fiscal-range');
  const editorStatus=root.querySelector('[data-editor-status]');
  const picker=root.querySelector('[data-order-picker]');
  const orderSearch=picker.querySelector('[data-order-search]');
  const orderSelect=picker.querySelector('[data-order-select]');
  const orderApply=picker.querySelector('[data-order-apply]');
  const orderMore=picker.querySelector('[data-order-more]');
  const orderStatus=picker.querySelector('[data-order-status]');
  let orderOffset=0, orderQuery='', searchVersion=0, dirty=false;

  async function findOrders(append=false){
    const sequence=++searchVersion;
    if(!append){orderOffset=0;orderQuery=orderSearch.elements.q.value.trim();}
    orderApply.disabled=true;orderMore.disabled=true;
    orderStatus.textContent='Se caută comenzile…';
    try {
      const filters=new URLSearchParams({q:orderQuery,offset:orderOffset});
      const {orders,more}=await fiscalData('/comenzi?'+filters);
      if(sequence!==searchVersion || workspace.hidden)return;
      if(!append)orderSelect.replaceChildren(new Option('Alege comanda',''));
      for(const row of orders){
        const reference=row.reference||'AVT-C-'+row.id.slice(0,8).toUpperCase();
        const option=new Option(reference+' · '+row.name+' · '+row.created_at.slice(0,10)+' · '+
          (row.total===null?'Total de confirmat':fiscalMoney(row.total))+(row.demo?' · Simulare':''),row.id);
        option.disabled=Boolean(row.demo);orderSelect.append(option);
      }
      orderOffset+=orders.length;orderMore.hidden=!more;
      orderStatus.textContent=orders.length?'':'Nu au fost găsite comenzi.';
    }catch(error){if(sequence===searchVersion)orderStatus.textContent=error.message;}
    finally {
      if(sequence===searchVersion){orderMore.disabled=false;orderApply.disabled=!orderSelect.value;}
    }
  }
  root.querySelector('[data-order]').addEventListener('click',()=>{
    picker.hidden=false;
    orderSearch.elements.q.focus();
    findOrders();
  });
  picker.querySelector('[data-order-close]').addEventListener('click',()=>{picker.hidden=true;});
  orderSearch.addEventListener('submit',event=>{event.preventDefault();findOrders();});
  orderMore.addEventListener('click',()=>findOrders(true));
  orderSelect.addEventListener('change',()=>{orderApply.disabled=!orderSelect.value;});
  orderApply.addEventListener('click',async ()=>{
    if(dirty && !form.hidden && !confirm('Înlocuiești datele nesalvate cu cele din comandă?'))return;
    const selection=orderSelect.value, sequence=++searchVersion;
    orderApply.disabled=true;
    try{
      const order=await fiscalData('/comanda/'+encodeURIComponent(selection));
      if(sequence!==searchVersion || workspace.hidden)return;
      if(order.data.demo)throw Error('Comanda este de simulare.');
      open(documentFromOrder(order,kind),order);
      picker.hidden=true;
    } catch(error){if(sequence===searchVersion)orderStatus.textContent=error.message;}
    finally{if(sequence===searchVersion)orderApply.disabled=!orderSelect.value;}
  });
  const lineList=form.querySelector('[data-lines]');
  let editing, orderId, noteId, invoiceDiscountEmail, orderDiscount, quoteVersion=0, quoteTimer;
  const estimate=()=>{
    if(!invoice)return;
    const total=fiscalSum(fiscalLines(readLines()),'gross');
    const output=form.querySelector('[data-estimate]');
    const status=form.querySelector('[data-discount-status]');
    const code=form.elements.discountCode.value.trim();
    const version=++quoteVersion;
    clearTimeout(quoteTimer);
    const show=(amount=0)=>{output.textContent='Total estimat: '+fiscalMoney(total-amount);};
    status.textContent='';
    if(orderId){
      if(orderDiscount?.code)status.textContent='Reducere din comandă: '+fiscalMoney(orderDiscount.amount);
      show(orderDiscount?.amount);
      return;
    }
    show();
    if(!code)return;
    status.textContent='Se verifică reducerea…';
    quoteTimer=setTimeout(async()=>{
      try{
        const {discount}=await fiscalData('/reducere','POST',{code,email:invoiceDiscountEmail,lines:readLines()});
        if(version!==quoteVersion||form.hidden||!discount)return;
        status.textContent='Reducere '+discount.code+': '+fiscalMoney(discount.amount);
        show(discount.amount);
      }catch(error){if(version===quoteVersion&&!form.hidden)status.textContent=error.message;}
    },250);
  };
  function readLines(){
    return [...lineList.children].map(row=>{
      const input=name=>row.querySelector('[data-field='+name+']').value;
      return {title:input('title'),code:input('code'),unit:input('unit'),quantity:Number(input('quantity')),price:Math.round(Number(input('price'))*100),rate:Number(input('rate'))};
    });
  }
  let catalogRequest;
  function addCatalogPicker(product){
    const search=el('input');
    search.type='search';
    search.placeholder='Denumire sau cod';
    const searchLabel=el('label','Caută în catalog');
    searchLabel.append(search);
    const select=el('select');
    const selectLabel=el('label','Alege produsul din catalog');
    selectLabel.append(select);
    product.prepend(searchLabel,selectLabel);

    const title=product.querySelector('[data-field=title]');
    const code=product.querySelector('[data-field=code]');
    const manual=product.querySelector('[data-manual-description]');
    const normalize=value=>value.toLocaleLowerCase('ro').normalize('NFD').replace(/\p{Diacritic}/gu,'');
    let items;
    function render(){
      const query=normalize(search.value.trim());
      const selected=code.value.trim().toUpperCase();
      const matches=items.filter(item=>item.code===selected||normalize(item.title+' '+item.code).includes(query));
      select.replaceChildren(new Option('Introducere manuală',''),
        ...matches.map(item=>new Option(item.title+' · '+item.code,item.code)));
      select.value=matches.some(item=>item.code===selected)?selected:'';
      select.disabled=false;
      manual.hidden=Boolean(select.value);
    }
    const load=()=>{
      if(items)return;
      select.disabled=true;
      select.replaceChildren(new Option('Se încarcă produsele…',''));
      catalogRequest??=productsApi().then(products=>products.filter(item=>!item.archived)).catch(error=>{
        catalogRequest=null;
        throw error;
      });
      catalogRequest.then(products=>{items=products;render();}).catch(()=>{
        select.replaceChildren(new Option('Catalog indisponibil. Revino în câmpul de căutare pentru a reîncerca.',''));
      });
    };
    search.addEventListener('focus',load);
    search.addEventListener('input',()=>{if(items)render();});
    title.addEventListener('input',()=>{code.value='';});
    select.addEventListener('change',()=>{
      const item=items.find(entry=>entry.code===select.value);
      if(item)title.value=item.title;
      code.value=item?.code||'';
      render();
      if(!item)title.focus();
      dirty=true;
      estimate();
    });
    load();
  }
  function addLine(line={title:'',unit:'buc',quantity:1,price:0,rate:0}){
    if(lineList.children.length>=32)return;
    const box=el('div');box.className='fiscal-line';
    const product=el('div');
    const manual=el('div');
    manual.dataset.manualDescription='';
    const code=el('input');
    code.type='hidden';
    code.dataset.field='code';
    code.value=line.code??'';
    product.append(manual,code);
    for(const [field,label,opts] of [
      ['title','Denumire pe factură','required maxlength="180"'],['unit','UM','required maxlength="12"'],
      ['quantity','Cantitate','required type="number" min=".001" max="100000" step=".001"'],
      ['price','Preț fără TVA (lei)','required type="number" min="-1000000" max="1000000" step=".01"'],
      ['rate','TVA %','required type="number" min="0" max="100" step=".01"']
    ]) {
      const fieldLabel=el('label',label);
      const input=el('input');input.dataset.field=field;
      const parsed=new DOMParser().parseFromString('<input '+opts+'>','text/html').querySelector('input');
      for(const attr of parsed.attributes)input.setAttribute(attr.name,attr.value);
      input.value=field==='price'?(line.price===null?'':line.price/100):(line[field]??'');
      fieldLabel.append(input);
      if(field==='title')manual.append(fieldLabel);
      else box.append(fieldLabel);
    }
    const remove=fiscalButton('Scoate',()=>{box.remove();estimate();});
    addCatalogPicker(product);
    box.prepend(product);box.append(remove);lineList.append(box);estimate();
  }
  function open(doc,order){
    form.reset();form.hidden=false;dirty=false;editorStatus.textContent='';
    editing=doc?.id || crypto.randomUUID();orderId=order?.id??doc?.order_id??null;noteId=doc?.noteId??doc?.value?.noteId??null;
    const value=doc?.value;
    invoiceDiscountEmail=value?.discount?.email||'';
    setFiscalForm(form,{date:doc?.date||todayFiscal(),...value?.buyer,due:value?.due,notes:value?.notes,reason:value?.reason,
      words:value?.words,amount:value?.amount===undefined?'':value.amount/100});
    if(invoice) {
      orderDiscount=orderId?value?.discount:null;
      setFiscalForm(form,{discountCode:value?.discount?.code});
      form.elements.discountCode.readOnly=Boolean(orderId);
      lineList.replaceChildren();
      const saved=value?.lines??[];
      const base=value?.discount?.lineCount?saved.slice(0,-value.discount.lineCount):saved;
      for(const line of base.length?base:[undefined])addLine(line);
      estimate();
    }
    form.querySelector('[data-editor]').textContent=orderId?single+' pentru comanda '+(order?.reference||'AVT-C-'+orderId.slice(0,8).toUpperCase()):
      doc?.id?'Editează ciorna':single+' nouă';
    form.elements.date.focus();
  }
  let registerVersion=0;
  async function load(){
    const filters=new URLSearchParams(new FormData(range));filters.set('kind',kind);
    const selection=invoice?range.elements.invoiceStatus:null;
    const invoiceStatus=selection?.value;
    const statusLabel=selection?.selectedOptions[0]?.textContent;
    filters.delete('invoiceStatus');
    const accessKey=key;
    const version=++registerVersion;
    state.textContent='Se încarcă registrul…';
    try {
      const result=await fiscalData('?'+filters);
      if(accessKey!==key||workspace.hidden||registerVersion!==version)return;
      const rows=!invoice||invoiceStatus==='all'?result:result.filter(doc=>
        invoiceStatus==='current'?doc.status!=='void':doc.status===invoiceStatus);
      list.replaceChildren(...rows.map(documentCard));
      state.textContent=rows.length?rows.length+' documente pentru filtrele selectate.':'Nu există documente pentru filtrele selectate.';
      return {from:filters.get('from'),to:filters.get('to'),rows,statusLabel,invoiceStatus};
    } catch(e){if(registerVersion===version)state.textContent=e.message;return false;}
  }
  function documentCard(doc){
    const card=el('article');
    const label={draft:'Ciornă',issued:'Emis',void:'Anulat'}[doc.status]+(doc.value.testInvoice?' · Simulare':'');
    card.append(el('strong',fiscalNumber(doc)+' · '+doc.value.buyer.name),el('p',doc.date+' · '+label+' · '+fiscalMoney(doc.value.amount)));
    if(doc.value.noteReference)card.append(el('p','Din nota de comandă '+doc.value.noteReference));
    if(invoice&&doc.value.discount?.code){
      card.append(el('p','Cod de reducere '+doc.value.discount.code+' · '+fiscalMoney(doc.value.discount.amount)));
    }
    const buttons=el('div');buttons.className='actions';
    const action=(label,fn)=>fiscalButton(label,async event=>{
      const button=event.currentTarget;button.disabled=true;
      try{await fn();}catch(e){state.textContent=e.message;}
      finally{button.disabled=false;}
    });
    buttons.append(action('Descarcă PDF',()=>fiscalPdf(doc)));
    if(invoice&&doc.status==='issued') {
      if(!doc.value.testInvoice)buttons.append(action('Descarcă XML RO e-Factura',()=>fiscalXml(doc)));
      buttons.append(action('Pregătește chitanță',()=>{
        receiptPage.open({order_id:doc.order_id,value:{buyer:doc.value.buyer,amount:doc.value.amount,reason:'Contravaloare factură '+fiscalNumber(doc)+' din '+doc.date}});
        location.hash='chitante';
      }));
    }
    if(doc.status==='draft'){
      buttons.append(action('Editează',()=>{
        open(doc);
        location.hash=invoice?'facturi':'chitante';
      }));
      buttons.append(action('Emite și alocă numărul',async()=>{
        await fiscalData('','POST',{id:doc.id,action:'issue'});await load();
        if(editing===doc.id)form.hidden=true;
      }));
      buttons.append(action('Șterge ciorna',async()=>{
        if(!confirm(invoice?'Ștergi definitiv această ciornă fără număr?':'Ștergi această ciornă?'))return;
        await fiscalData('','DELETE',{id:doc.id});if(editing===doc.id)form.hidden=true;await load();
      }));
    }
    if(invoice&&doc.status==='void'&&doc.series&&doc.number){
      buttons.append(action('Șterge definitiv',async()=>{
        if(!confirm('Confirmi că factura anulată '+fiscalNumber(doc)+' este exclusiv de test și vrei să o ștergi definitiv? Numărul va fi reutilizat în aceeași serie. Acțiunea este ireversibilă.'))return;
        await fiscalData('/stergere-test','DELETE',{id:doc.id,series:doc.series,number:doc.number,confirm:'CONFIRM-FACTURA-DE-TEST'});
        if(await load())state.textContent='Factura de test '+fiscalNumber(doc)+' a fost ștearsă definitiv. Numărul este disponibil în aceeași serie.';
      }));
    }
    if(doc.status==='issued'){
      buttons.append(action('Marchează anulat',async()=>{
        if(!confirm(invoice?'Anulezi factura? Numărul rămâne în evidență. Confirmă doar dacă factura nu a fost transmisă.':'Marchezi documentul anulat în registrul intern? Confirmă doar dacă nu a fost transmis.'))return;
        await fiscalData('','POST',{id:doc.id,action:'void'});await load();
      }));
    }
    card.append(buttons);return card;
  }
  function exportRows({rows,invoiceStatus}){
    const quote=value=>{
      const str=String(value??'');
      return '"'+(/^[=+@\-\t\r]/.test(str)?"'":'')+str.replaceAll('"','""')+'"';
    };
    const lines=[['Serie','Număr','Dată','Stare','Client','CIF',...(invoice?['Cod reducere','Reducere RON']:[]),'Total RON'],
      ...rows.map(doc=>[doc.series,doc.number,doc.date,{draft:'Ciornă',issued:'Emis',void:'Anulat'}[doc.status],doc.value.buyer.name,doc.value.buyer.cif,...(invoice?[doc.value.discount?.code||'',((doc.value.discount?.amount||0)/100).toFixed(2).replace('.',',')]:[]),(doc.value.amount/100).toFixed(2).replace('.',',')])];
    fiscalDownload('\ufeff'+lines.map(line=>line.map(quote).join(';')).join('\r\n'),'text/csv;charset=utf-8','Raport-'+kind+(invoiceStatus?'-'+invoiceStatus:'')+'-'+todayFiscal()+'.csv');
  }
  root.querySelector('[data-new]').addEventListener('click',()=>{picker.hidden=true;open();});
  form.addEventListener('input',()=>{dirty=true;});
  root.querySelector('[data-close]').addEventListener('click',()=>{form.hidden=true;});
  range.addEventListener('submit',event=>{event.preventDefault();load();});
  if(invoice)range.elements.invoiceStatus.addEventListener('change',load);
  registry.querySelector('[data-export]').addEventListener('click',async ()=>{
    const report=await load();
    if(report)exportRows(report);
  });
  registry.querySelector('[data-export-pdf]').addEventListener('click',async event=>{
    const button=event.currentTarget;
    button.disabled=true;
    try {
      const report=await load();
      if(report)await fiscalReportPdf(kind,report);
    } catch(error){state.textContent=error.message;}
    finally{button.disabled=false;}
  });
  if(invoice){
    form.querySelector('[data-add-line]').addEventListener('click',()=>addLine());
    lineList.addEventListener('input',estimate);
    form.elements.discountCode.addEventListener('input',estimate);
  }
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    const data=Object.fromEntries(new FormData(form)), button=event.submitter;
    button.disabled=true;
    const buyer=Object.fromEntries(['name','cif','registration','address','city','county','postcode','country'].map(field=>[field,data[field]]));
    buyer.country=buyer.country.trim().toUpperCase();
    try{
      await fiscalData('','PUT',{kind,id:editing,date:data.date,due:data.due,notes:data.notes,orderId,noteId,buyer,
        discountCode:data.discountCode,discountEmail:invoiceDiscountEmail,lines:invoice?readLines():[],amount:invoice?undefined:Math.round(Number(data.amount)*100),reason:data.reason,words:data.words});
      form.hidden=true;dirty=false;
      editorStatus.replaceChildren(document.createTextNode('Ciorna a fost salvată. '),
        fiscalButton('Deschide registrul pentru emitere',()=>jumpToRegistry(kind)));
    }catch(e){editorStatus.textContent=e.message;}
    finally{button.disabled=false;}
  });
  return {open,load,clear(){registerVersion++;range.reset();catalogRequest=null;searchVersion++;quoteVersion++;clearTimeout(quoteTimer);form.reset();form.hidden=true;picker.hidden=true;orderSearch.reset();orderSelect.replaceChildren();orderStatus.textContent='';
    list.replaceChildren();state.textContent='';editorStatus.textContent='';}};
}

const invoicePage=fiscalPage('invoice',byId('invoice-page'),byId('invoice-registry'));
const receiptPage=fiscalPage('receipt',byId('receipt-page'),byId('receipt-registry'));
let registryKind='invoice';
function showRegistry(){
  byId('invoice-registry').hidden=registryKind!=='invoice';
  byId('receipt-registry').hidden=registryKind!=='receipt';
  for(const button of byId('fiscal-registry-tabs').querySelectorAll('button')){
    button.setAttribute('aria-pressed',String(button.dataset.kind===registryKind));
  }
  (registryKind==='invoice'?invoicePage:receiptPage).load();
}
function jumpToRegistry(kind){
  registryKind=kind;
  if(activePage==='registre')showRegistry();
  else location.hash='registre';
}
for(const button of byId('fiscal-registry-tabs').querySelectorAll('button')){
  button.addEventListener('click',()=>jumpToRegistry(button.dataset.kind));
}

const profileRoot=byId('fiscal-profile');
profileRoot.innerHTML=`<form class="panel">
 <h2>Datele firmei</h2><div class="fields">${fiscalFieldsHtml}
 ${[['iban','IBAN'],['bank','Bancă'],['email','E-mail'],['phone','Telefon'],['cashier','Nume casier']].map(fields=>fiscalInput(...fields)).join('')}</div>
 <h2>Numerotare</h2><div class="fields">
 ${fiscalInput('invoiceSeries','Serie facturi','required maxlength="16"')}
 ${fiscalInput('invoiceNext','Număr de pornire facturi','required type="number" min="1" max="99999999"')}
 ${fiscalInput('receiptSeries','Serie chitanțe','required maxlength="16"')}
 ${fiscalInput('receiptNext','Număr de pornire chitanțe','required type="number" min="1" max="99999999"')}</div>
 <label><input name="invoiceTestMode" type="checkbox"> Mod simulare facturi</label>
 <button class="outline" type="button" data-clean-test hidden>Șterge definitiv facturile de test existente</button>
 <p class="muted">Dacă seria este deja folosită, numerotarea continuă după ultimul număr rezervat.</p>
 <h2>Logo, semnătură și ștampilă</h2>
 <div class="fields">${[['logo','Logo firmă'],['signature','Semnătură'],['stamp','Ștampilă']].map(([key,label])=>
   `<div><label>Încarcă ${label.toLocaleLowerCase('ro')} (PNG)<input type="file" data-brand="${key}" accept="image/png"></label>
   <img data-brand-preview="${key}" alt="${label}" width="130" hidden><p data-brand-state="${key}"></p>
   <button class="outline" type="button" data-remove="${key}">Elimină imaginea</button>
   ${key==='logo'?'':`<label><input name="${key}Enabled" type="checkbox" checked> Afișează pe factură, chitanță și nota de comandă</label>
   <label>Lățime (puncte)<input name="${key}Width" type="number" min="40" max="150" value="140" required></label>
`}</div>`
 ).join('')}</div>
 <p class="muted">Fișiere PNG de maximum 2 MB. Semnătura se suprapune automat peste ștampilă. Pe factură și pe nota de comandă apar în stânga jos, iar pe ambele exemplare ale chitanței apar la rubrica „Casier”.</p>
 <button class="gold" type="submit">Salvează datele de facturare</button><p role="status" id="fiscal-profile-status"></p></form>`;
const profileForm=profileRoot.querySelector('form');
const profileStatus=byId('fiscal-profile-status');
const cleanTest=profileForm.querySelector('[data-clean-test]');
function syncInvoiceTestProfile(){
  profileForm.elements.invoiceTestMode.checked=Boolean(savedProfile.invoiceTestMode);
  cleanTest.hidden=!savedProfile.invoiceTestMode||Boolean(savedProfile.invoiceTestCleanup);
}
cleanTest.addEventListener('click',async()=>{
  if(!confirm('Ștergi definitiv toate facturile existente? Continuă doar dacă toate sunt exclusiv de test.'))return;
  cleanTest.disabled=true;
  try{
    const result=await fiscalData('/curatare-test','DELETE',{confirm:'TOATE-SUNT-DE-TEST'});
    await loadFiscalProfile();
    profileStatus.textContent='Facturi de test șterse definitiv: '+result.deleted+'.';
  }catch(e){profileStatus.textContent=e.message;}
  finally{cleanTest.disabled=false;}
});
let savedProfile;
const brandFields=['logo','stamp','signature'];
const brandPreviewURLs=new Map();
async function previewBrand(field,file){
  const image=profileRoot.querySelector('[data-brand-preview='+field+']');
  URL.revokeObjectURL(brandPreviewURLs.get(field)||'');
  brandPreviewURLs.delete(field);
  image.hidden=true;
  const id=savedProfile?.[field];
  try{
    if(!file&&!id)return;
    const blob=file||await (await fiscalRequest('/imagine/'+id)).blob();
    if(workspace.hidden||(!file&&savedProfile?.[field]!==id)||
        (file&&profileRoot.querySelector('[data-brand='+field+']').files[0]!==file))return;
    const url=URL.createObjectURL(blob);
    URL.revokeObjectURL(brandPreviewURLs.get(field)||'');
    brandPreviewURLs.set(field,url);image.src=url;image.hidden=false;
  }catch{image.hidden=true;}
}
function brandStatus(){
  for(const field of brandFields){
    profileRoot.querySelector('[data-brand-state='+field+']').textContent=savedProfile?.[field]?'Imagine configurată':'Fără imagine';
    previewBrand(field);
  }
  for(const field of ['stamp','signature']){
    const style=savedProfile?.[field+'Style'];
    profileForm.elements[field+'Enabled'].checked=style?.enabled??true;
    profileForm.elements[field+'Width'].value=style?.width??140;
  }
}
for(const input of profileRoot.querySelectorAll('[data-brand]'))input.addEventListener('change',()=>previewBrand(input.dataset.brand,input.files[0]));
async function loadFiscalProfile(){
  profileStatus.textContent='Se încarcă…';
  try {
    const current=await fiscalData('/profil');
    if(workspace.hidden)return;
    savedProfile=current;
    setFiscalForm(profileForm,savedProfile);syncInvoiceTestProfile();brandStatus();profileStatus.textContent='';
  } catch(e){profileStatus.textContent=e.message;}
}
for(const button of profileRoot.querySelectorAll('[data-remove]'))button.addEventListener('click',()=>{
  if(!savedProfile)return;
  savedProfile[button.dataset.remove]='';
  profileRoot.querySelector('[data-brand='+button.dataset.remove+']').value='';
  previewBrand(button.dataset.remove);
  profileRoot.querySelector('[data-brand-state='+button.dataset.remove+']').textContent='Imaginea va fi eliminată la salvare.';
});
profileForm.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!savedProfile)return;
  const button=event.submitter;button.disabled=true;
  const data={...savedProfile,...Object.fromEntries(new FormData(profileForm))};
  data.country=data.country.trim().toUpperCase();
  data.invoiceTestMode=profileForm.elements.invoiceTestMode.checked;
  for(const field of ['signature','stamp']){
    data[field+'Style']={enabled:profileForm.elements[field+'Enabled'].checked,width:Number(data[field+'Width']),position:'left'};
  }
  for(const key of ['invoiceNext','receiptNext'])data[key]=Number(data[key]);
  try{
    for(const field of brandFields) {
      const file=profileRoot.querySelector('[data-brand='+field+']').files[0];
      if(file) data[field]=(await fiscalData('/imagine','POST',file)).id;
    }
    savedProfile=await fiscalData('/profil','PUT',data);
    profileForm.reset();
    setFiscalForm(profileForm,savedProfile);syncInvoiceTestProfile();brandStatus();profileStatus.textContent='Datele de facturare au fost salvate.';
  }catch(e){profileStatus.textContent=e.message;}
  finally{button.disabled=false;}
});

function documentFromOrder(order,kind){
  const contact=order.data.contact;
  const buyer={name:contact.name,address:contact.address,city:contact.city,county:contact.county,postcode:contact.postcode,country:'RO'};
  const ref=order.reference||'AVT-C-'+order.id.slice(0,8).toUpperCase();
  const notes=[order.data.demo?'Comandă de simulare':'',contact.email,contact.phone,contact.notes].filter(Boolean).join(' · ');
  if(kind==='receipt'){
    const invoice=order.invoice;
    return {value:{buyer,amount:invoice?.amount??order.total??undefined,
      reason:invoice?'Contravaloare factură '+fiscalNumber(invoice)+' din '+invoice.date:'Contravaloare comandă '+ref}};
  }
  return {kind:'order',reference:ref,date:kind==='note'?order.created_at.slice(0,10):todayFiscal(),
    value:{buyer,profile:order.profile,lines:orderDocumentLines(order,!order.data.discountCode),notes,amount:order.total,
      discount:order.data.discountCode?{code:order.data.discountCode,amount:order.data.discount||0}:null}};
}

async function openFiscalOrder(id,action){
  if(action==='note'){
    const order=await orderAdminApi('/nota/'+id,'POST');
    return fiscalPdf(orderNoteDocument(order),order);
  }
  const order=await fiscalData('/comanda/'+encodeURIComponent(id));
  const doc=documentFromOrder(order,action);
  if(order.data.demo)throw Error('Comanda este de simulare. Nu emite o factură pentru aceasta.');
  orderInvoice=()=>invoicePage.open(doc,order);
  if(activePage==='facturi'){orderInvoice();orderInvoice=undefined;}
  else location.hash='facturi';
}

document.addEventListener('avator:admin-page',event=>{
  if(event.detail==='facturi' && orderInvoice){orderInvoice();orderInvoice=undefined;}
  if(event.detail==='registre')showRegistry();
  if(event.detail==='firma')loadFiscalProfile();
});
document.addEventListener('avator:admin-logout',()=>{
  orderInvoice=undefined;invoicePage.clear();receiptPage.clear();profileForm.reset();savedProfile=undefined;brandStatus();profileStatus.textContent='';
});

const orderNotesRoot=byId('order-notes');
orderNotesRoot.innerHTML=`
<section class="panel">
  <div class="actions"><button type="button" class="gold" data-new>Notă nouă</button><a class="outline" href="#istoric-note">Istoric note de comandă</a>
    <a class="outline" href="#firma">Siglă, semnătură și ștampilă PNG</a></div>
  <h2>Serie și număr</h2>
  <form data-number class="fields">
    ${fiscalInput('series','Serie','required maxlength="16"')}
    ${fiscalInput('start','Număr de pornire','required type="number" min="1" max="99999999"')}
    <div class="actions"><button class="outline">Salvează numerotarea</button>
      <button type="button" class="outline" data-reset>Resetează pornirea la 1</button></div>
  </form>
  <p data-issued role="status"></p><p data-number-status role="status"></p>
</section>
<form class="panel fiscal-form" data-editor hidden>
  <h2>Ciornă notă de comandă</h2>
  <div class="fields">${fiscalInput('date','Data notei','required type="date"')}</div>
  <h3>Client</h3><div class="fields">${fiscalFieldsHtml}</div>
  <h3>Produse și servicii</h3><div data-lines></div>
  <button type="button" class="outline" data-line>Adaugă poziție</button>
  <div class="fields">
    ${fiscalInput('discountCode','Cod de reducere','maxlength="32" autocomplete="off"')}
    ${fiscalInput('discountEmail','E-mail pentru verificarea codului (opțional)','type="email" maxlength="150"')}
  </div>
  <button type="button" class="outline" data-quote>Aplică reducerea</button>
  <p data-discount role="status"></p>
  <label>Mențiuni<textarea name="notes" rows="3" maxlength="500"></textarea></label>
  <div class="actions">
    <button class="outline" value="save">Salvează ciorna</button>
    <button class="gold" value="preview">Previzualizează</button>
    <button type="button" class="outline" data-close-editor>Închide</button>
  </div>
  <p data-editor-status role="status"></p>
</form>
<section class="panel">
  <a class="outline" href="#note-comanda">Înapoi la nota de comandă</a>
  <form class="fiscal-range" style="display:flex;flex-wrap:wrap;gap:12px" data-range>
    ${fiscalInput('from','De la','type="date"')}${fiscalInput('to','Până la','type="date"')}
    <button class="outline">Aplică perioada</button>
  </form>
  <div class="fiscal-list" data-history></div>
  <div class="actions"><button type="button" class="outline" data-prev disabled>Înapoi</button><button type="button" class="outline" data-next disabled>Înainte</button></div>
  <p data-status role="status"></p>
</section>
<dialog data-preview aria-label="Previzualizare notă de comandă" style="width:min(920px,95vw)">
  <div class="drawer"><div class="actions">
    <button type="button" class="gold" data-issue>Emite și alocă numărul</button>
    <button type="button" class="outline" data-close-preview>Închide previzualizarea</button>
  </div><p data-preview-status role="status"></p>
  <iframe title="Previzualizare PDF" style="width:100%;height:68vh;border:0"></iframe></div>
</dialog>`;

const historyPage=byId('notes-history-page');
historyPage.append(orderNotesRoot.querySelector('[data-range]').closest('section'));
const noteGet=name=>historyPage.querySelector('[data-'+name+']')||orderNotesRoot.querySelector('[data-'+name+']');
const noteForm=noteGet('editor'), noteLineList=noteGet('lines'), noteRange=noteGet('range'), notePreview=noteGet('preview');
const noteNumberForm=noteGet('number'), noteStatus=noteGet('status');
let noteEdit, noteReady, notePreviewUrl, noteOffset=0, noteLoadVersion=0;

function noteAddLine(line){
  const row=el('div');row.className='fields';
  row.innerHTML=fiscalInput('title','Produs / serviciu','required maxlength="180"')+
    fiscalInput('quantity','Cantitate','required type="number" min=".01" max="100000" step=".01"')+
    fiscalInput('unit','Unitate','required maxlength="12"')+
    fiscalInput('price','Preț unitar (lei)','required type="number" min="-1000000" max="1000000" step=".01"')+
    fiscalInput('rate','TVA (%)','required type="number" min="0" max="100" step=".01"')+
    fiscalInput('code','Cod produs din catalog (opțional)','maxlength="32"');
  const controls=row.querySelectorAll('input');
  [line?.title||'',line?.quantity??1,line?.unit||'buc',line?.price==null?'':line.price/100,line?.rate??0,line?.code||'']
    .forEach((value,i)=>{controls[i].value=value;});
  row.append(fiscalButton('Scoate poziția',()=>{row.remove();resetNoteQuote();if(!noteLineList.children.length)noteAddLine();}));
  noteLineList.append(row);
}
function openOrderNote(row){
  resetNoteQuote();
  noteReady=null;
  noteEdit={id:row?.id||crypto.randomUUID(),revision:row?.revision||0};
  noteForm.reset();noteForm.hidden=false;noteGet('editor-status').textContent='';
  const value=row?.value, discount=value?.discount;
  setFiscalForm(noteForm,{date:row?.date||todayFiscal(),...value?.buyer,notes:value?.notes,discountCode:discount?.code,discountEmail:discount?.email});
  noteLineList.replaceChildren();
  const lines=discount?.lineCount?value.lines.slice(0,-discount.lineCount):value?.lines;
  for(const line of lines?.length?lines:[undefined])noteAddLine(line);
  noteGet('discount').textContent=discount?noteReductionText(value):'';
  noteForm.elements.date.focus();
}
function notePdfInput(row){
  if(row.legacy)return orderNoteDocument(row.order);
  return {kind:'order-note',status:row.issued_at?'issued':'draft',
    reference:row.number?row.series+'-'+String(row.number).padStart(4,'0'):'Ciornă fără număr',
    date:row.date,value:row.value};
}
async function numberNoteData(method='GET',body){
  const response=await fetch('/api/admin/numerotare?kind=note',{
    method,headers:{'x-avator-admin-key':key,'content-type':'application/json'},
    body:body&&JSON.stringify(body)
  });
  const result=await response.json();
  if(!response.ok)throw Error(result.error);
  return result;
}
async function loadNoteNumber(){
  const {configured}=await numberNoteData();
  const note=configured.find(item=>item.kind==='note');
  setFiscalForm(noteNumberForm,note);
  noteGet('number-status').textContent='Următorul număr disponibil: '+note.series+'-'+String(note.next).padStart(4,'0')+'.';
}
async function saveNoteNumber(action){
  if(!noteNumberForm.reportValidity())return;
  const series=noteNumberForm.elements.series.value,start=Number(noteNumberForm.elements.start.value);
  try{
    await numberNoteData('PUT',{kind:'note',action,series,start});
    await loadNoteNumber();
  }catch(error){noteGet('number-status').textContent=error.message;}
}
noteNumberForm.onsubmit=event=>{event.preventDefault();saveNoteNumber('save');};
noteGet('reset').onclick=()=>saveNoteNumber('reset');

function transferOrderNote(row,kind){
  const source=notePdfInput(row);
  const {buyer,lines,amount,notes,discount}=source.value;
  if((kind==='receipt'&&!(amount>0))||(kind==='invoice'&&lines.some(line=>line.unknown||line.price==null))){
    throw Error('Completează și confirmă prețurile notei înainte de preluare.');
  }
  const doc={noteId:row.id,value:{buyer,amount,lines,notes,discount,reason:'Contravaloare notă de comandă '+source.reference}};
  const page=kind==='invoice'?'facturi':'chitante';
  const open=()=> (kind==='invoice'?invoicePage:receiptPage).open(doc);
  if(activePage===page)open();
  else{
    document.addEventListener('avator:admin-page',function ready(event){
      if(event.detail===page){document.removeEventListener('avator:admin-page',ready);open();}
    });
    location.hash=page;
  }
}
function noteHistoryCard(row){
  const card=el('article');
  const reference=row.number?row.series+'-'+String(row.number).padStart(4,'0'):'Ciornă fără număr';
  const buyer=row.value?.buyer?.name||row.buyer_name;
  card.append(el('strong',reference+(buyer?' · '+buyer:'')),
    el('p',[row.date,row.legacy===2?'Comandă arhivată':row.legacy?'Din magazin':row.issued_at?'Emisă':'Ciornă',
    row.value?fiscalMoney(row.value.amount):''].filter(Boolean).join(' · ')));
  const actions=el('div');actions.className='actions';
  const action=(label,fn)=>fiscalButton(label,async event=>{
    const button=event.currentTarget;button.disabled=true;
    try{await fn(row.legacy?await fiscalData('/note/'+row.id):row);}
    catch(error){noteStatus.textContent=error.message;}
    finally{button.disabled=false;}
  });
  if(row.value?.discount)card.append(el('p',noteReductionText(row.value)));
  if(row.promoter_code&&row.commission!=null){
    const status={confirmed:'Confirmat',paid:'Plătit',excluded:'Exclus',pending:'În așteptare'}[row.commission_state];
    card.append(el('p',['Comision promotor '+fiscalMoney(row.commission),row.promoter_name,row.promoter_code,status].filter(Boolean).join(' · ')));
  }
  if(!row.issued_at)actions.append(action('Editează și previzualizează',doc=>{location.hash='note-comanda';openOrderNote(doc);}));
  else if(row.legacy!==2)actions.append(
    action('Descarcă PDF',doc=>fiscalPdf(notePdfInput(doc))),
    action('Printare prin mini imprimantă',doc=>miniNote.open(doc)),
    action('Preia în factură',doc=>transferOrderNote(doc,'invoice')),
    action('Preia în chitanță',doc=>transferOrderNote(doc,'receipt')));
  if(row.issued_at&&row.number)actions.append(fiscalButton('Șterge definitiv',async event=>{
    if(!confirm('Ștergi definitiv nota '+reference+(buyer?' pentru '+buyer:'')+'? Numărul va putea fi refolosit în aceeași serie. Comanda, facturile și chitanțele rămân intacte. Acțiunea este ireversibilă.'))return;
    const button=event.currentTarget;
    button.disabled=true;
    try{
      await fiscalData('/note/'+row.id,'DELETE',{confirm:'DELETE-NOTE',shop:Boolean(row.legacy),
        series:row.series,number:row.number,issuedAt:row.issued_at});
      card.remove();
      if(noteOffset&&!noteGet('history').childElementCount)noteOffset=Math.max(0,noteOffset-50);
      await loadOrderNotes();
    }catch(error){noteStatus.textContent=error.message;button.disabled=false;}
  }));
  card.append(actions);return card;
}
async function loadOrderNotes(){
  const version=++noteLoadVersion;
  const params=new URLSearchParams(new FormData(noteRange));params.set('offset',noteOffset);
  try{
    const {rows,more}=await fiscalData('/note?'+params);
    if(noteLoadVersion!==version||workspace.hidden)return;
    noteGet('history').replaceChildren(...rows.map(noteHistoryCard));
    noteGet('prev').disabled=noteOffset===0;
    noteGet('next').disabled=!more;
    noteStatus.textContent=rows.length?'':'Nu există note în perioada aleasă.';
  }catch(error){if(noteLoadVersion===version)noteStatus.textContent=error.message;}
}
noteRange.onsubmit=event=>{event.preventDefault();noteOffset=0;loadOrderNotes();};
noteGet('prev').onclick=()=>{noteOffset=Math.max(0,noteOffset-50);loadOrderNotes();};
noteGet('next').onclick=()=>{noteOffset+=50;loadOrderNotes();};
noteGet('new').onclick=()=>openOrderNote();
noteGet('line').onclick=()=>{resetNoteQuote();noteAddLine();};
noteGet('close-editor').onclick=()=>{noteForm.hidden=true;noteEdit=null;};
noteGet('close-preview').onclick=()=>notePreview.close();
notePreview.addEventListener('close',()=>{
  URL.revokeObjectURL(notePreviewUrl);
  notePreviewUrl=null;noteReady=null;
  notePreview.querySelector('iframe').removeAttribute('src');
});

function readNoteLines(){
  return [...noteLineList.children].map(row=>{
    const [title,quantity,unit,price,rate,code]=[...row.querySelectorAll('input')].map(input=>input.value);
    return {title,quantity:Number(quantity),unit,price:Math.round(Number(price)*100),rate:Number(rate),code};
  });
}
function noteReductionText({amount,discount}){
  return (discount?'Reducere '+discount.code+': '+fiscalMoney(discount.amount)+' · ':'')+'Total: '+fiscalMoney(amount);
}
let noteQuoteVersion=0;
function resetNoteQuote(){noteQuoteVersion++;noteGet('discount').textContent='';}
noteForm.addEventListener('input',resetNoteQuote);
noteGet('quote').onclick=async event=>{
  const code=noteForm.elements.discountCode.value.trim();
  if(!code){noteGet('discount').textContent='Introdu codul de reducere.';return;}
  if(!noteForm.reportValidity())return;
  const version=++noteQuoteVersion, button=event.currentTarget;
  const lines=readNoteLines(), email=noteForm.elements.discountEmail.value;
  button.disabled=true;
  try{
    const priced=await fiscalData('/reducere','POST',{code,email,lines});
    if(version===noteQuoteVersion&&!noteForm.hidden)noteGet('discount').textContent=noteReductionText({
      amount:fiscalSum(fiscalLines(priced.lines),'gross'),discount:priced.discount});
  }catch(error){if(version===noteQuoteVersion)noteGet('discount').textContent=error.message;}
  finally{button.disabled=false;}
};

noteForm.onsubmit=async event=>{
  event.preventDefault();
  const button=event.submitter, current=noteEdit;
  button.disabled=true;
  const fields=Object.fromEntries(new FormData(noteForm));
  const buyer=Object.fromEntries(['name','cif','registration','address','city','county','postcode','country'].map(field=>[field,fields[field]]));
  try{
    const saved=await fiscalData('/note/'+current.id,'PUT',{revision:current.revision,date:fields.date,buyer,
      notes:fields.notes,lines:readNoteLines(),discountCode:fields.discountCode,discountEmail:fields.discountEmail});
    if(noteEdit!==current||workspace.hidden)return;
    current.revision=saved.revision;
    noteGet('editor-status').textContent='Ciorna a fost salvată.';
    noteGet('discount').textContent=noteReductionText(saved);
    if(button.value!=='preview')return;
    const row=await fiscalData('/note/'+current.id,'POST',{action:'preview',revision:current.revision});
    const {bytes}=await fiscalPdf(notePdfInput(row),null,true);
    if(noteEdit!==current||workspace.hidden)return;
    noteReady={id:row.id,revision:row.revision};
    notePreviewUrl=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
    notePreview.querySelector('iframe').src=notePreviewUrl;
    noteGet('preview-status').textContent='Verifică nota înainte de emitere.';
    notePreview.showModal();
  }catch(error){noteGet('editor-status').textContent=error.message;}
  finally{button.disabled=false;}
};
noteGet('issue').onclick=async event=>{
  const button=event.currentTarget;
  if(!noteReady||!confirm('Emiți nota previzualizată și îi aloci numărul din registru?'))return;
  button.disabled=true;
  try{
    const row=await fiscalData('/note/'+noteReady.id,'POST',{action:'issue',revision:noteReady.revision});
    notePreview.close();noteForm.hidden=true;noteEdit=null;noteOffset=0;
    loadNoteNumber().catch(error=>{noteGet('number-status').textContent=error.message;});
    noteGet('issued').textContent='Notă emisă: '+notePdfInput(row).reference+'.';
    miniNote.issued(row);
  }catch(error){noteGet('preview-status').textContent=error.message;}
  finally{button.disabled=false;}
};
document.addEventListener('avator:admin-page',event=>{
  if(event.detail==='istoric-note')return loadOrderNotes();
  if(event.detail!=='note-comanda')return;
  loadNoteNumber().catch(error=>{noteGet('number-status').textContent=error.message;});
});
document.addEventListener('avator:admin-logout',()=>{
  noteLoadVersion++;noteOffset=0;noteEdit=null;noteForm.reset();noteForm.hidden=true;
  noteRange.reset();noteNumberForm.reset();noteGet('history').replaceChildren();
  if(notePreview.open)notePreview.close();
});

// iPrint 51 78, 384 dots. Keep Bluetooth access in the authenticated admin page.
const miniNote=(()=>{
  const dialog=el('dialog'),preview=el('div'),panels=[],wait=ms=>new Promise(r=>setTimeout(r,ms));
  dialog.style.cssText='max-width:95vw;width:430px;max-height:90vh;border:none;border-radius:16px;padding:16px;overflow:auto';
  const actions=el('div');actions.className='actions';
  dialog.append(actions,preview);document.body.append(dialog);
  let device,writer,busy=false,connecting=false,paused=false,paper=false,version=0,canvas,ref;
  const say=text=>panels.forEach(p=>p.status.textContent=text);
  function refresh(){
    for(const p of panels){
      p.connect.textContent=writer?'Deconectează '+(device.name||'imprimanta'):'Conectare la mini imprimantă';
      p.connect.disabled=busy||connecting;
      p.test.disabled=!writer||busy;
    }
    send.disabled=!canvas||!writer||busy;
    save.disabled=!canvas||busy;
  }
  function disconnect(){
    const old=device;device=writer=null;paused=paper=false;
    old?.gatt?.disconnect();refresh();say('Imprimantă deconectată.');
  }
  function notify(e){
    const v=e.target.value;
    if(v.byteLength<9||v.getUint8(0)!==81||v.getUint8(1)!==120)return;
    const op=v.getUint8(2),flag=v.getUint8(6);
    if(op===0xae)paused=flag===16;
    if(op===0xa3)paper=!!(flag&4);
  }
  async function connect(){
    if(writer)return disconnect();
    if(!navigator.bluetooth?.requestDevice)return say('Bluetooth indisponibil. Încearcă Chrome pe Android sau Chrome / Edge pe PC. Poți salva bonul pentru iPrint.');
    const generation=version;
    connecting=true;refresh();
    const ids=[0xae30,0xae00,0xff00,0xab00];
    try{
      const picked=await navigator.bluetooth.requestDevice({acceptAllDevices:true,optionalServices:ids});
      if(workspace.hidden||generation!==version)return;
      device=picked;
      picked.addEventListener('gattserverdisconnected',()=>{if(device===picked)disconnect();},{once:true});
      say('Se conectează…');
      const server=await picked.gatt.connect();
      const chars=[];
      for(const service of await server.getPrimaryServices()){
        if(ids.some(id=>BluetoothUUID.getService(id)===service.uuid))chars.push(...await service.getCharacteristics());
      }
      const target=[0xae01,0xae3b,0xae10,0xff02,0xff01,0xab01].map(id=>chars.find(c=>c.uuid===BluetoothUUID.getCharacteristic(id)&&(c.properties.writeWithoutResponse||c.properties.write))).find(Boolean);
      if(!target)throw Error('Nu am găsit conexiunea iPrint compatibilă. Salvează bonul PNG și deschide-l în iPrint.');
      for(const c of chars.filter(c=>c.properties.notify||c.properties.indicate)){
        c.addEventListener('characteristicvaluechanged',notify);
        await c.startNotifications();
      }
      if(workspace.hidden||device!==picked){picked.gatt.disconnect();return;}
      writer=target;say('Conectat la '+(device.name||'mini imprimantă')+'. Tipărește întâi o probă.');
    }catch(e){disconnect();say(e.name==='NotFoundError'?'Selectare anulată.':e.name==='Error'?e.message:'Conectare nereușită. Închide iPrint și reconectează imprimanta.');}
    finally{connecting=false;refresh();}
  }
  function packet(op,data){
    let crc=0;
    for(const b of data){
      crc^=b;
      for(let j=0;j<8;j++)crc=((crc<<1)^((crc&128)?7:0))&255;
    }
    return Uint8Array.of(81,120,op,0,data.length,0,...data,crc,255);
  }
  function rowBits(data,reverse){
    const bytes=new Uint8Array(48);
    for(let i=0;i<384;i++)if(data[i*4]<128)bytes[i>>3]|=reverse?1<<(i%8):128>>(i%8);
    return bytes;
  }
  async function print(image){
    if(!writer||busy||!image)return;
    const port=writer,reverse=/^(GB|MX|YT)/i.test(device.name||'');
    busy=true;refresh();say('Se trimite…');
    const write=async(op,data)=>{
      const bytes=packet(op,data);
      for(let i=0;i<bytes.length;i+=20){
        const start=Date.now();
        while(paused&&Date.now()-start<10000)await wait(100);
        if(writer!==port||paused||paper)throw Error('Verifică hârtia și conexiunea.');
        const part=bytes.slice(i,i+20);
        if(port.properties.writeWithoutResponse)await port.writeValueWithoutResponse(part);
        else await port.writeValueWithResponse(part);
        await wait(8);
      }
    };
    try{
      paper=false;await write(163,[0]);await wait(250);await write(164,[51]);await write(175,[112,68]);await write(190,[0]);await write(189,[35]);
      const ctx=image.getContext('2d');
      for(let y=0;y<image.height;y++){
        await write(162,rowBits(ctx.getImageData(0,y,384,1).data,reverse));
        if(y%72===71){say('Trimis '+Math.floor(100*(y+1)/image.height)+'%');await wait(550);}
      }
      await write(161,[96,0]);await write(161,[64,0]);say('Date trimise. Verifică bonul la imprimantă.');
    }catch(e){say('Tipărire întreruptă. Verifică hârtia și reconectează imprimanta înainte de a reîncerca.');}
    finally{busy=false;refresh();}
  }
  function panel(root){
    const box=el('section'),buttons=el('div'),status=el('p','iPrint · rolă 58 mm · 384 puncte');
    box.className='panel';buttons.className='actions';status.setAttribute('role','status');
    const connectBtn=fiscalButton('Conectare la mini imprimantă',connect);
    const test=fiscalButton('Bon de probă',async()=>print(await draw(null)));
    buttons.append(connectBtn,test);box.append(buttons,status);root.prepend(box);
    panels.push({connect:connectBtn,test,status});
  }
  async function draw(doc){
    const c=document.createElement('canvas'),d=c.getContext('2d',{willReadFrequently:true});
    c.width=384;
    let y=10;
    const ops=[];
    function line(value,size=21,bold=false,center=false){
      if(value==null||value==='')return;
      const font=(bold?'bold ':'')+size+'px Arial';
      d.font=font;
      let part='';
      const emit=()=>{
        const t=part.trim(),top=y;part='';
        if(!t)return;
        ops.push(()=>{d.font=font;d.textAlign=center?'center':'left';d.fillText(t,center?192:10,top,364);});
        y+=size+6;
      };
      for(const word of String(value).split(/\s+/)){
        if(d.measureText(part+word).width>364)emit();
        for(const ch of word){if(d.measureText(part+ch).width>364)emit();part+=ch;}
        part+=' ';
      }
      emit();
    }
    function rule(){const top=y+6;ops.push(()=>d.fillRect(10,top,364,2));y+=16;}
    const v=doc?.value,p={...v?.profile};
    if(doc&&(!p.stamp||!p.signature||!p.logo)){
      const current=await fiscalData('/profil');
      for(const field of ['stamp','signature','logo'])if(!p[field]&&current[field+'Style']?.enabled!==false)p[field]=current[field];
    }
    const pictures=[];
    function picture(img,cy,w,h){
      const k=Math.min(w/img.width,h/img.height);
      pictures.push(img);ops.push(()=>d.drawImage(img,192-img.width*k/2,cy-img.height*k/2,img.width*k,img.height*k));
    }
    if(!doc){
      line('AVATOR',32,true,true);rule();line('Probă • ă â î ș ț • 12345',23,true,true);
    }else{
      const logo=p.logo?await fiscalPicture(p.logo):await createImageBitmap(await(await fetch('/assets/shop/emblema.webp')).blob());
      picture(logo,y+60,250,120);y+=130;
      line('NOTĂ DE COMANDĂ',29,true,true);line(doc.reference+' · '+documentDate(doc.date),23,true,true);
      for(const [title,party] of [['FURNIZOR',p],['CLIENT',v.buyer]]){
        rule();line(title,19,true);line(party.name,25,true);
        for(const [field,label] of Object.entries({cif:'CIF',registration:'Reg. com.',iban:'IBAN',bank:'Banca',email:'E-mail',phone:'Tel.'}))
          if(party[field])line(label+' '+party[field]);
        line(partyAddress(party));
      }
      const lines=fiscalLines(v.lines);
      lines.forEach((l,i)=>{
        rule();line((i+1)+'. '+l.title,22,true);
        line(l.quantity+' '+l.unit+' × '+(l.unknown?'De confirmat':fiscalMoney(l.price)));
        if(!l.unknown)line('TVA '+l.rate+'% '+fiscalMoney(l.vat)+' · '+fiscalMoney(l.gross),20);
      });
      rule();
      if(v.discount)line('Reducere '+v.discount.code+' · '+fiscalMoney(v.discount.amount));
      line('Bază '+fiscalMoney(fiscalSum(lines,'net')));line('TVA '+fiscalMoney(fiscalSum(lines,'vat')));
      line('TOTAL '+(v.amount==null?'De confirmat':fiscalMoney(v.amount)),30,true);
      if(v.notes){rule();line('MENȚIUNI',19,true);line(v.notes);}
      rule();line('Emisă de administrator',21,false,true);line('Buligă Nelu-Remus',25,true,true);
      const stamp=p.stampStyle?.enabled!==false&&await fiscalPicture(p.stamp);
      const sign=p.signatureStyle?.enabled!==false&&await fiscalPicture(p.signature);
      if(stamp||sign){
        if(stamp)picture(stamp,y+102,205,195);
        if(sign)picture(sign,y+102,300,145);
        y+=210;
      }
    }
    if(y>16000)throw Error('Nota este prea lungă pentru bon. Folosește PDF-ul.');
    c.height=y+20;d.fillStyle='white';d.fillRect(0,0,384,c.height);d.fillStyle='black';d.textBaseline='top';d.globalCompositeOperation='multiply';
    ops.forEach(fn=>fn());pictures.forEach(img=>img.close());
    const pixels=d.getImageData(0,0,384,c.height),a=pixels.data;
    for(let i=0;i<a.length;i+=4)a[i]=a[i+1]=a[i+2]=a[i]*.3+a[i+1]*.59+a[i+2]*.11<180?0:255;
    d.putImageData(pixels,0,0);c.style.cssText='width:100%;height:auto;max-width:384px';return c;
  }
  const send=fiscalButton('Tipărește bonul',()=>print(canvas),'gold');
  const save=fiscalButton('Salvează PNG pentru iPrint',()=>canvas.toBlob(blob=>fiscalDownload(blob,'image/png',ref+'.png')));
  actions.append(send,save,fiscalButton('Închide',()=>dialog.close()));
  panel(orderNotesRoot);panel(historyPage);panel(dialog);refresh();
  const label='Printare prin mini imprimantă';
  async function open(row){
    if(workspace.hidden||busy||!row.legacy&&!row.issued_at)return;
    const id=++version;
    dialog.showModal();preview.textContent='Se pregătește bonul…';canvas=null;refresh();
    try{
      const doc=notePdfInput(row);
      const image=await draw(doc);
      if(id!==version||!dialog.open||workspace.hidden)return;
      ref=doc.reference;canvas=image;preview.replaceChildren(image);refresh();
    }catch(e){preview.textContent='Bon indisponibil. '+e.message;}
  }
  dialog.onclose=()=>{version++;canvas=null;preview.replaceChildren();};
  document.addEventListener('avator:admin-logout',()=>{version++;dialog.close();disconnect();noteGet('issued').replaceChildren();});
  return {open,issued(row){
    noteGet('issued').append(' ',fiscalButton(label,async()=>{
      try{await open(await fiscalData('/note/'+row.id));}catch(e){noteGet('issued').textContent=e.message;}
    }));
  }};
})();
