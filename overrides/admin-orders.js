async function orderAdminApi(route,method='GET',body){
  const response=await fetch('/api/admin/comenzi'+route,{
    method,headers:{'x-avator-admin-key':key,'content-type':'application/json'},
    body:body===undefined?undefined:JSON.stringify(body)
  });
  const result=await response.json();
  if(!response.ok)throw Error(result.error||'Operațiunea nu a reușit.');
  return result;
}

function appendOrderActions(actions,row,message){
  const action=(label,run)=>fiscalButton(label,async event=>{
    const button=event.currentTarget;
    button.disabled=true;message.textContent='';
    try{await run();}
    catch(error){message.textContent=error.message;}
    finally{button.disabled=false;}
  });
  actions.append(action('Trimite documente pe e-mail',()=>openOrderEmail(row)));
  if (['shop','archive'].includes(byId('admin-inbox-filter').value) && !selectedRequest) {
    const label=el('label','Selectează comanda');
    label.className='order-bulk-choice';
    const checkbox=el('input');checkbox.type='checkbox';checkbox.dataset.orderId=row.id;
    checkbox.dataset.orderLabel=row.item;
    checkbox.checked=bulkOrderIds.has(row.id);
    checkbox.addEventListener('change',()=>{
      if(checkbox.checked)bulkOrderIds.add(row.id);
      else bulkOrderIds.delete(row.id);
      updateOrderBulk();
    });
    label.prepend(checkbox);
    actions.prepend(label);
  }
  if(!row.purge_started_at)actions.append(action(row.archived_at?'Restaurează comanda':'Arhivează comanda',async ()=>{
    await orderAdminApi('/arhiva/'+row.id,'PATCH',{archive:!row.archived_at});
    resetAdminInbox();
  }));
  if(row.archived_at)actions.append(action('Descarcă ZIP',()=>downloadArchivedOrder(row.id)));
  if(row.archived_at)actions.append(action('Șterge definitiv',async ()=>{
    if(!confirm('Ștergi definitiv comanda și atașamentele ei? Facturile și chitanțele emise rămân în registrul fiscal.'))return;
    await orderAdminApi('/arhiva/'+row.id,'DELETE',{confirm:'DELETE'});
    resetAdminInbox();
  }));
}

async function addPrintActions(files,row,entries,message){
  const groups=new Map();
  for(const entry of entries){
    if(entry.kind!=='photo'||!entry.line_code)continue;
    if(!groups.has(entry.line_code))groups.set(entry.line_code,[]);
    groups.get(entry.line_code).push(entry);
  }
  if(!groups.size){
    files.replaceChildren(el('p','Nu sunt fotografii asociate unui șablon.'));
    return;
  }
  try{
    const print=await import('/order-print.js?v=clean-frames-1');
    const models=await print.printModels();
    files.replaceChildren();
    for(const [code,group] of groups){
      const model=models[code];
      if(!model){
        files.append(el('p',code+' · Șablonul automat nu este disponibil pentru acest produs.'));
        continue;
      }
      const actions=el('div');actions.className='actions order-documents';
      for(const [format,label,type] of [
        ['png','Descarcă PNG fără pierderi','image/png'],
        ['jpg','Descarcă colajul JPG','image/jpeg'],
        ['pdf','Descarcă colajul PDF pentru tipar','application/pdf']
      ]){
        const button=fiscalButton(label+' · '+code,async ()=>{
          for(const control of actions.querySelectorAll('button'))control.disabled=true;
          message.textContent='Se așază fotografiile în șablon…';
          try{
            const source=[];
            for(const entry of group.slice(0,model.slots.length)){
              source.push(await(await settingsApi('GET',null,'/files/'+row.id+'/'+entry.file_id)).blob());
            }
            const result=await print.renderPrint(model,source,format);
            const reference=row.item.replace(/[^\p{L}\p{N}-]+/gu,'-');
            fiscalDownload(result.bytes,type,reference+'-'+code+'-colaj.'+format);
            message.textContent='Colaj generat · '+model.size.map(mm=>mm/10).join(' × ')+' cm · '+
              result.used+' fotografii în '+result.slots+' cadre.'+
              (group.length>result.used?' Celelalte fotografii sunt disponibile la originale.':'')+
              (result.lowResolution.length?' Rezoluție originală sub 300 DPI: '+result.lowResolution.map(photo=>'foto '+photo.number+' ('+photo.dpi+' DPI)').join(', ')+'.':'');
          }catch(error){message.textContent=error.message;}
          finally{for(const control of actions.querySelectorAll('button'))control.disabled=false;}
        },format==='png'?'gold':'outline');
        actions.append(button);
      }
      files.append(actions);
    }
  }catch(error){files.replaceChildren(el('p',error.message));}
}

const reportRoot=byId('order-report');
reportRoot.innerHTML=`
 <form class="panel" id="order-numbering">
  <h2>Serii și numerotare</h2>
  <div class="fields">
   <label>Serie comenzi<input name="order_series" maxlength="16" required></label>
   <label>Număr de pornire comenzi<input name="order_next" type="number" min="1" max="99999999" required></label>
   <label>Serie note de comandă<input name="note_series" maxlength="16" required></label>
   <label>Număr de pornire note<input name="note_next" type="number" min="1" max="99999999" required></label>
  </div>
  <p class="muted">Comenzile și notele au numerotări separate. Pentru o serie deja folosită, numerotarea continuă după ultimul număr alocat.</p>
  <button class="gold">Salvează numerotarea</button><p id="order-numbering-status" role="status"></p>
 </form>
 <section class="panel">
  <h2>Registru și rapoarte</h2>
  <form class="fiscal-range" id="order-report-filter">
   <label>Tip raport<select name="kind"><option value="order">Comenzi</option><option value="note">Note de comandă</option></select></label>
   <label>De la<input type="date" name="from"></label>
   <label>Până la<input type="date" name="to"></label>
   <button class="outline" type="submit">Aplică perioada</button>
   <button class="outline" type="button" id="order-report-csv">Descarcă CSV</button>
   <button class="gold" type="button" id="order-report-pdf">Descarcă PDF</button>
  </form>
  <p role="status" id="order-report-status"></p><div class="fiscal-list" id="order-report-list"></div>
 </section>`;
const numberingForm=byId('order-numbering'), numberingStatus=byId('order-numbering-status');
const reportFilter=byId('order-report-filter'), reportStatus=byId('order-report-status'), reportList=byId('order-report-list');
const orderStateNames={new:'Nouă',in_review:'În lucru',scheduled:'Programată',closed:'Închisă'};
const deliveryNames={pickup:'Ridicare',local:'Livrare locală',courier:'Curier',digital:'Digital'};
const reportDate=value=>value?new Intl.DateTimeFormat('ro-RO',{dateStyle:'short',timeZone:'Europe/Bucharest'}).format(new Date(value)):'—';
const stateOf=row=>row.purged_at?'Ștearsă':row.archived_at?'Arhivată':orderStateNames[row.state]||row.state;
const sumOrders=rows=>rows.reduce((sum,row)=>sum+(row.total??0),0);

async function loadNumbering(){
  try{
    const values=await orderAdminApi('/numere');
    if(workspace.hidden)return;
    for(const name of ['order_series','order_next','note_series','note_next'])numberingForm.elements[name].value=values[name];
  }catch(error){numberingStatus.textContent=error.message;}
}
numberingForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const data=Object.fromEntries(new FormData(numberingForm));
  data.order_next=Number(data.order_next);data.note_next=Number(data.note_next);
  const button=event.submitter;button.disabled=true;
  try{await orderAdminApi('/numere','PUT',data);numberingStatus.textContent='Numerotarea a fost salvată.';}
  catch(error){numberingStatus.textContent=error.message;}
  finally{button.disabled=false;}
});

function describeReport(state){
  return state.rows.length+' înregistrări · Total cunoscut: '+fiscalMoney(sumOrders(state.rows));
}
async function loadOrderReport(){
  const filter=Object.fromEntries(new FormData(reportFilter));
  reportStatus.textContent='Se încarcă raportul…';
  try{
    const {rows}=await orderAdminApi('/raport?'+new URLSearchParams(filter));
    if(workspace.hidden)return;
    const state={...filter,rows};
    reportStatus.textContent=describeReport(state);
    reportList.replaceChildren(...rows.slice(0,100).map(row=>{
      const card=el('article');
      const reference=filter.kind==='note'?row.noteReference:row.reference;
      card.append(el('strong',reference+' · '+(row.name||'')),el('p',[
        reportDate(filter.kind==='note'?row.note_issued_at:row.created_at),stateOf(row),deliveryNames[row.delivery]||row.delivery,
        row.total===null?'Total de confirmat':fiscalMoney(row.total)
      ].filter(Boolean).join(' · ')));
      return card;
    }));
    if(rows.length>100)reportList.append(el('p','Se afișează primele 100 de înregistrări. Exporturile includ perioada completă.'));
    return state;
  }catch(error){reportStatus.textContent=error.message;}
}
reportFilter.addEventListener('submit',event=>{event.preventDefault();loadOrderReport();});
reportFilter.elements.kind.addEventListener('change',loadOrderReport);
const csvCell=value=>{
  const text=String(value??'');
  return '"'+(/^[=+@\-\t\r]/.test(text)?"'":'')+text.replaceAll('"','""')+'"';
};
function downloadOrderCsv(state){
  const rows=[['Comandă','Notă de comandă','Dată','Client','Stare','Livrare','Total RON'],
    ...state.rows.map(row=>[row.reference,row.noteReference,reportDate(state.kind==='note'?row.note_issued_at:row.created_at),row.name,
      stateOf(row),deliveryNames[row.delivery]||row.delivery,row.total===null?'':(row.total/100).toFixed(2).replace('.',',')])];
  fiscalDownload('\ufeff'+rows.map(row=>row.map(csvCell).join(';')).join('\r\n'),'text/csv;charset=utf-8','Raport-'+(state.kind==='note'?'note-comanda':'comenzi')+'.csv');
}
async function downloadOrderPdf(state){
  const pdf=await PDFLib.PDFDocument.create();
  const note=state.kind==='note', title=note?'Registru note de comandă':'Raport comenzi';
  const cols=[28,120,186,363,472,592], labels=['Referință','Dată','Client','Stare / livrare','Total'];
  const perPage=20, pages=Math.max(1,Math.ceil(state.rows.length/perPage));
  for(let p=0;p<pages;p++){
    const d=fiscalCanvas();
    d.fill(28,26,564,5,'#e5bf74');
    d.text('AVATOR',28,43,9,true);
    d.text(title,28,63,23,true);
    d.text('Perioada: '+(state.from||'—')+' – '+(state.to||'—'),28,103,10);
    d.text(describeReport(state),28,122,10,true,560);
    d.fill(28,146,564,24,'#f9f4e9');
    labels.forEach((value,i)=>d.text(value,cols[i]+5,152,9,true,cols[i+1]-cols[i]-9));
    const rows=state.rows.slice(p*perPage,(p+1)*perPage);
    rows.forEach((row,i)=>{
      const y=170+i*31;
      if(i%2===0)d.fill(28,y,564,31,'#fcfaf5');
      d.text(note?row.noteReference:row.reference,33,y+5,9,true,83);
      d.text(reportDate(note?row.note_issued_at:row.created_at),125,y+5,8,false,58);
      d.text(row.name,191,y+5,9,false,168);
      d.text(stateOf(row),368,y+5,8,true,100);
      d.text(deliveryNames[row.delivery]||row.delivery,368,y+17,8,false,100);
      d.text(row.total===null?'De confirmat':fiscalMoney(row.total),477,y+5,9,true,110);
    });
    if(!rows.length)d.text('Nu există înregistrări în perioada selectată.',32,184,10);
    d.text('Pagina '+(p+1)+' / '+pages,28,827,8);
    await addFiscalPdfPage(pdf,d);
  }
  fiscalDownload(await pdf.save(),'application/pdf','Raport-'+(note?'note-comanda':'comenzi')+'.pdf');
}
for(const [id,download] of [['order-report-csv',downloadOrderCsv],['order-report-pdf',downloadOrderPdf]]){
  byId(id).addEventListener('click',async event=>{
    const button=event.currentTarget;button.disabled=true;
    try{const state=await loadOrderReport();if(state)await download(state);}
    catch(error){reportStatus.textContent=error.message;}
    finally{button.disabled=false;}
  });
}
document.addEventListener('avator:admin-page',event=>{
  if(event.detail==='raport-comenzi'){loadNumbering();loadOrderReport();}
});
document.addEventListener('avator:admin-logout',()=>{
  numberingForm.reset();reportFilter.reset();reportList.replaceChildren();numberingStatus.textContent='';reportStatus.textContent='';
});


const bulkOrderIds=new Set();
let bulkBusy=false,bulkView;
const bulkBar=byId('order-bulk'), bulkPage=byId('order-bulk-page'), bulkStatus=byId('order-bulk-status');
const bulkArchive=byId('order-bulk-archive'), bulkDelete=byId('order-bulk-delete');
const visibleOrderBoxes=()=>[...byId('admin-list').querySelectorAll('input[data-order-id]')];

function updateOrderBulk(){
  const view=byId('admin-inbox-filter').value;
  if(view!==bulkView){bulkOrderIds.clear();bulkStatus.textContent='';bulkView=view;}
  const boxes=visibleOrderBoxes();
  for(const checkbox of boxes){
    checkbox.checked=bulkOrderIds.has(checkbox.dataset.orderId);
    checkbox.disabled=bulkBusy;
  }
  const visibleSelected=boxes.filter(box=>box.checked).length;
  bulkBar.hidden=Boolean(selectedRequest)||(!boxes.length&&!bulkStatus.textContent);
  bulkPage.checked=Boolean(boxes.length)&&visibleSelected===boxes.length;
  bulkPage.indeterminate=visibleSelected>0&&visibleSelected<boxes.length;
  bulkPage.disabled=bulkBusy||!boxes.length;
  bulkArchive.hidden=view!=='shop';
  bulkDelete.hidden=view!=='archive';
  bulkArchive.disabled=bulkDelete.disabled=bulkBusy||!visibleSelected;
  bulkArchive.textContent=visibleSelected?'Arhivează selecția ('+visibleSelected+')':'Arhivează selecția';
  bulkDelete.textContent=visibleSelected?'Șterge selecția din arhivă ('+visibleSelected+')':'Șterge selecția din arhivă';
}

bulkPage.addEventListener('change',()=>{
  for(const box of visibleOrderBoxes()){
    if(bulkPage.checked)bulkOrderIds.add(box.dataset.orderId);
    else bulkOrderIds.delete(box.dataset.orderId);
  }
  updateOrderBulk();
});

async function applyOrderBulk(purge){
  if(bulkBusy)return;
  const picked=visibleOrderBoxes().filter(box=>box.checked).map(box=>[box.dataset.orderId,box.dataset.orderLabel]);
  if(!picked.length)return;
  if(purge&&!confirm('Ștergi definitiv '+picked.length+' comenzi arhivate și toate atașamentele lor? Facturile și chitanțele emise rămân în registrul fiscal.'))return;
  bulkBusy=true;
  const inbox=byId('admin-inbox-filter');
  inbox.disabled=true;
  updateOrderBulk();
  const failures=[];let files=0,done=0;
  try {
    for(const [id,label] of picked){
      bulkStatus.textContent=(purge?'Se șterg':'Se arhivează')+' comenzile · '+(done+failures.length+1)+' / '+picked.length;
      try{
        const result=await orderAdminApi('/arhiva/'+id,purge?'DELETE':'PATCH',purge?{confirm:'DELETE'}:{archive:true});
        files+=result.deletedFiles||0;
        bulkOrderIds.delete(id);done++;
      }catch(error){failures.push(label+': '+error.message);}
    }
    bulkStatus.textContent=done+(purge?' comenzi șterse, '+files+' atașamente eliminate.':' comenzi arhivate.')+
      (failures.length?' Nereușite ('+failures.length+'): '+failures.join(' · '):'');
    offset=0;
    await load();
  }finally{bulkBusy=false;inbox.disabled=false;updateOrderBulk();}
}
bulkArchive.addEventListener('click',()=>applyOrderBulk(false));
bulkDelete.addEventListener('click',()=>applyOrderBulk(true));
document.addEventListener('avator:admin-logout',()=>{bulkOrderIds.clear();bulkStatus.textContent='';});

const archiveRows=byId('archive-rows'),archiveStatus=byId('archive-status');
const archiveAll=byId('archive-all'),archiveReset=byId('archive-reset');
const archiveView=byId('archive-view'),archiveSelectPage=byId('archive-select-page');
const archiveSelected=byId('archive-selected'),archiveSelectedZip=byId('archive-selected-zip');
const archivePrev=byId('archive-prev'),archiveNext=byId('archive-next');
let archiveOffset=0, archiveLoadSequence=0, archiveBusy=false;
const archiveChecks=()=>[...archiveRows.querySelectorAll('input[type="checkbox"]')];
function updateArchiveSelection(){
  const checks=archiveChecks(), count=checks.filter(input=>input.checked).length;
  archiveSelectPage.checked=Boolean(count)&&count===checks.length;
  archiveSelectPage.indeterminate=count>0&&count<checks.length;
  archiveSelectPage.disabled=archiveBusy||!checks.length;
  archiveSelected.hidden=archiveView.value!=='active';
  archiveSelected.disabled=archiveSelectedZip.disabled=archiveBusy||!count;
  archiveSelected.textContent='Arhivează și descarcă ZIP'+(count?' ('+count+')':'');
  archiveSelectedZip.textContent='Descarcă selecția într-un ZIP'+(count?' ('+count+')':'');
}
archiveSelectPage.onchange=()=>{
  for(const input of archiveChecks())input.checked=archiveSelectPage.checked;
  updateArchiveSelection();
};
archiveView.onchange=()=>{archiveOffset=0;loadArchivedOrders();};
archivePrev.onclick=()=>{archiveOffset=Math.max(0,archiveOffset-50);loadArchivedOrders();};
archiveNext.onclick=()=>{archiveOffset+=50;loadArchivedOrders();};
async function downloadArchiveSelection(archive){
  if(archiveBusy)return;
  const ids=archiveChecks().filter(input=>input.checked).map(input=>input.value);
  if(!ids.length)return;
  archiveBusy=true;
  const controls=[archiveView,archivePrev,archiveNext,archiveAll,archiveReset,...archiveChecks()];
  const enabled=controls.filter(control=>!control.disabled);
  for(const control of enabled)control.disabled=true;
  updateArchiveSelection();
  archiveStatus.textContent='Se pregătește arhiva ZIP…';
  let downloaded=false, archived=false;
  try{
    const response=await fetch('/api/admin/comenzi/arhiva-zip-selectie',{
      method:'POST',headers:{'x-avator-admin-key':key,'content-type':'application/json'},body:JSON.stringify({ids})
    });
    if(!response.ok)throw Error((await response.json()).error);
    const blob=await response.blob();
    if(workspace.hidden)return;
    fiscalDownload(blob,'application/zip','AVATOR-comenzi.zip');
    downloaded=true;
    if(archive){
      const result=await orderAdminApi('/arhiva-selectie','POST',{ids});
      archived=true;
      archiveOffset=0;
      await loadArchivedOrders();
      archiveStatus.textContent='ZIP descărcat. Comenzi mutate în arhivă: '+result.archived+'.';
    }else archiveStatus.textContent='ZIP descărcat · '+ids.length+' comenzi.';
  }catch(error){archiveStatus.textContent=(downloaded?'ZIP descărcat. Arhivarea a eșuat. ':'')+error.message;}
  finally{
    archiveBusy=false;
    for(const control of enabled)if(control===archiveView||!archived)control.disabled=false;
    updateArchiveSelection();
  }
}
archiveSelected.onclick=()=>downloadArchiveSelection(true);
archiveSelectedZip.onclick=()=>downloadArchiveSelection(false);
async function downloadArchivedOrder(id){
  const response=await fetch('/api/admin/comenzi/arhiva-zip/'+id,{headers:{'x-avator-admin-key':key}});
  if(!response.ok)throw Error((await response.json()).error);
  const name=response.headers.get('content-disposition')?.match(/filename="([^"]+)"/)?.[1]||'AVATOR-comanda.zip';
  fiscalDownload(await response.blob(),'application/zip',name);
}
async function loadArchivedOrders(){
  const sequence=++archiveLoadSequence, view=archiveView.value;
  try{
    const data=await orderAdminApi('/arhiva-lista?'+new URLSearchParams({view,offset:archiveOffset}));
    if(workspace.hidden||activePage!=='arhiva'||sequence!==archiveLoadSequence)return;
    archivePrev.disabled=archiveOffset===0;
    archiveNext.disabled=!data.more;
    archiveAll.disabled=!data.counts.active;
    archiveReset.disabled=Boolean(data.counts.total);
    archiveRows.replaceChildren(...data.rows.map(row=>{
      const card=el('article');
      const actions=el('div');actions.className='actions';
      const download=fiscalButton('Descarcă ZIP',async()=>{
        download.disabled=true;
        try{await downloadArchivedOrder(row.id);archiveStatus.textContent='Copia ZIP a fost descărcată.';}
        catch(error){archiveStatus.textContent=error.message;}
        finally{download.disabled=false;}
      },'gold');
      const remove=fiscalButton('Șterge definitiv',async()=>{
        if(!confirm('Ștergi definitiv '+row.reference+' și fișierele comenzii? Facturile și chitanțele emise rămân în registrul fiscal.'))return;
        remove.disabled=true;
        try{
          const result=await orderAdminApi('/arhiva/'+row.id,'DELETE',{confirm:'DELETE'});
          await loadArchivedOrders();
          archiveStatus.textContent='Comanda a fost eliminată. Fișiere șterse: '+result.deletedFiles+'.';
        }catch(error){archiveStatus.textContent=error.message;remove.disabled=false;}
      },'outline');
      if(row.archived_at)actions.append(download,remove);
      const label=el('label',row.reference+(row.name?' · '+row.name:''));
      const checkbox=el('input');checkbox.type='checkbox';checkbox.value=row.id;
      checkbox.onchange=updateArchiveSelection;
      label.prepend(checkbox);
      card.append(label,el('p',reportDate(row.created_at)),actions);
      return card;
    }));
    updateArchiveSelection();
    archiveStatus.textContent=data.rows.length?'Comenzi afișate: '+data.rows.length+'.':
      view==='active'?'Nu sunt comenzi de arhivat.':'Arhiva este goală.';
  }catch(error){archiveStatus.textContent=error.message;}
}
archiveAll.onclick=async()=>{
  if(!confirm('Muți toate comenzile în arhivă?'))return;
  archiveAll.disabled=true;
  try{
    const result=await orderAdminApi('/arhiva-toate','POST');
    await loadArchivedOrders();
    archiveStatus.textContent='Comenzi mutate în arhivă: '+result.archived+'.';
  }catch(error){archiveStatus.textContent=error.message;archiveAll.disabled=false;}
};
archiveReset.onclick=async()=>{
  if(!confirm('Setezi următorul număr pentru comenzi și note la 1?'))return;
  archiveReset.disabled=true;
  try{
    await orderAdminApi('/reset-comenzi','POST');
    archiveStatus.textContent='Comenzile și notele vor porni de la numărul 1.';
  }catch(error){archiveStatus.textContent=error.message;}
  finally{archiveReset.disabled=false;}
};
document.addEventListener('avator:admin-page',event=>{if(event.detail==='arhiva')loadArchivedOrders();});
document.addEventListener('avator:admin-logout',()=>{archiveRows.replaceChildren();archiveStatus.textContent='';});
