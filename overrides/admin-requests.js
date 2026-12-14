const byId = id => document.getElementById(id);
const login = byId('admin-login'), list = byId('admin-list'), status = byId('admin-status');
const workspace = byId('admin-workspace'), loginStatus = byId('login-status');
const headings = {'istoric-note':'Istoric note de comandă','carduri-cadou':'Carduri cadou',prezentare:'Prezentare',comenzi:'Comenzi și mesaje',arhiva:'Arhivă comenzi','comanda-manuala':'Comandă manuală',notificari:'Notificări',produse:'Produse și colecții',articole:'Articole de portofoliu',setari:'Setările magazinului','note-comanda':'Notă de comandă',facturi:'Facturi',chitante:'Chitanțe',firma:'Date de facturare',numerotare:'Serii și numere',registre:'Registre și rapoarte','raport-comenzi':'Rapoarte comenzi și note',reduceri:'Coduri de reducere',promotori:'Promotori'};
let activePage, selectedRequest, inboxVersion=0;

function showAdminPage(focus = false) {
  if (workspace.hidden) return;
  const route = location.hash.slice(1);
  const page = Object.hasOwn(headings,route) ? route : 'prezentare';
  if (page === activePage) return;
  activePage = page;
  for (const section of document.querySelectorAll('[data-admin-page]')) section.hidden = section.dataset.adminPage !== page;
  for (const link of workspace.querySelectorAll('nav a')) {
    if (link.hash === '#'+page) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  const heading = byId('admin-page-title');
  heading.textContent = headings[page];
  if (focus) heading.focus();
  if (page === 'comenzi') { offset = 0; load(); }
  if (page === 'produse') loadProducts();
  if (page === 'articole') openPosts();
  if (page === 'setari') loadSettings();
  if (page === 'prezentare') loadAdminMetrics();
  byId('admin-menu-toggle').setAttribute('aria-expanded','false');
  document.dispatchEvent(new CustomEvent('avator:admin-page',{detail:page}));
}
window.addEventListener('hashchange',()=>showAdminPage(true));
const labels = { new: 'Nouă', in_review: 'În lucru', scheduled: 'Programată', closed: 'Închisă' };
let key = '', offset = 0;

async function api(method, body) {
  const query = method === 'GET' ? '?'+new URLSearchParams({offset,view:byId('admin-inbox-filter').value,id:selectedRequest||'',stage:byId('admin-stage-filter').value,payment:byId('admin-payment-filter').value}) : '';
  const response = await fetch('/api/admin/solicitari' + query, {
    method,
    headers: { 'x-avator-admin-key': key, 'content-type': 'application/json' },
    body: body && JSON.stringify(body)
  });
  const result = await response.json();
  if (!response.ok) throw Error(result.error);
  return result;
}

function el(tag, value) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  return element;
}

function card(row) {
  const reference = 'AVR-' + row.id.slice(0, 8).toUpperCase();
  const article = el('article');
  article.className = 'panel';
  const date = new Date(row.created_at).toLocaleString('ro-RO', { timeZone: 'Europe/Bucharest' });
  article.append(el('h2', row.item), el('p', reference + ' · ' + date));
  const person = el('p', row.name + ' · ');
  const contact = el('a', row.contact);
  contact.href = row.contact.includes('@') ? 'mailto:' + encodeURIComponent(row.contact) : 'tel:' + row.contact.replace(/[^+\d]/g, '');
  person.append(contact);
  article.append(person);
  if (row.item_key !== 'Mesaj de contact') {
    article.append(el('p', row.kind === 'appointment' ? 'Cerere de programare' : 'Cantitate: ' + row.quantity));
  }
  if (row.details) {
    const details = el('p', row.details);
    details.className = 'customer-details';
    article.append(details);
  }
  const form = el('form');
  const state = el('select');
  for (const [value, label] of Object.entries(labels)) state.add(new Option(label, value));
  state.value = row.state;
  const appointment = el('input');
  appointment.type = 'datetime-local';
  appointment.value = row.appointment;
  const stateLabel = el('label', 'Stare');
  stateLabel.append(state);
  const appointmentLabel = el('label', 'Programare (ora României)');
  appointmentLabel.append(appointment);
  const save = el('button', 'Salvează');
  save.className = 'gold';
  const message = el('p');
  message.setAttribute('role', 'status');
  form.append(stateLabel, appointmentLabel, save, message);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    save.disabled = true;
    message.textContent = '';
    try {
      await api('PATCH', { id: row.id, state: state.value, appointment: appointment.value });
      message.textContent = 'Modificările au fost salvate.';
    } catch (error) { message.textContent = error.message; }
    finally { save.disabled = false; }
  });
  if (!row.workflow_stage || (row.kind==='appointment' && selectedRequest===row.id)) article.append(form);
  if (row.workflow_stage) appendOrderWorkflow(article,row);
  if (row.item_key.startsWith('Comandă AVT-C-')) {
    const documents = el('div');
    documents.className = 'actions order-documents';
    for (const [label,action] of [['Nota de comandă PDF','note'],['Pregătește factura','invoice']]) {
      const button=el('button',label);
      button.type='button';
      button.className='outline';
      button.addEventListener('click',async ()=>{
        button.disabled=true;
        message.textContent='';
        try { await openFiscalOrder(row.id,action); }
        catch(error) { message.textContent=error.message; }
        finally { button.disabled=false; }
      });
      documents.append(button);
    }
    appendOrderActions(documents,row,message);
    article.append(documents);
    const printSection=el('section');printSection.className='panel';
    const printActions=el('div');
    const printStatus=el('p');printStatus.setAttribute('role','status');
    printSection.append(el('h3','Colaj cu fotografiile clientului'),printActions,printStatus);
    const files = el('div');
    const loadFiles = el('button', 'Vezi fotografiile și dovada plății');
    loadFiles.type = 'button';
    loadFiles.className = 'outline';
    const attachmentRows=async()=>(await (await settingsApi('GET',null,'/files/'+row.id)).json()).rows;
    loadFiles.addEventListener('click', async () => {
      try {
        const rows=await attachmentRows();
        files.replaceChildren();
        if (!rows.length) files.append(el('p', 'Comanda nu are atașamente.'));
        const originals=el('div');originals.className='order-documents';
        if(rows.some(entry=>entry.kind==='photo'))originals.append(el('strong','Fotografii originale'));
        files.append(originals);
        for (const entry of rows) {
          const download = el('button', (entry.kind === 'proof' ? 'Dovadă · ' : 'Fotografie · ') + entry.name);
          download.type = 'button';
          download.addEventListener('click', async () => {
            try {
              const blob = await (await settingsApi('GET', null, '/files/' + row.id + '/' + entry.file_id)).blob();
              const url = URL.createObjectURL(blob);
              const link = el('a');
              link.href = url;
              link.download = entry.name;
              link.click();
              setTimeout(() => URL.revokeObjectURL(url), 10000);
            } catch (error) { message.textContent = error.message; }
          });
          originals.append(download);
        }
      } catch (error) { message.textContent = error.message; }
    });
    if(selectedRequest===row.id){
      article.append(printSection,loadFiles,files);
      printActions.append(el('p','Se încarcă șabloanele…'));
      attachmentRows().then(rows=>addPrintActions(printActions,row,rows,printStatus))
        .catch(error=>printActions.replaceChildren(el('p',error.message)));
    }
  }
  return article;
}

let settingsForm;
const settingsStatus = byId('settings-status');
async function settingsApi(method, body, path = '') {
  const response = await fetch('/api/admin/magazin' + path, {
    method, headers: { 'x-avator-admin-key': key, 'content-type': 'application/json' },
    body: body && JSON.stringify(body)
  });
  if (!response.ok) throw Error((await response.json()).error);
  return response;
}
const shopStateForm = byId('shop-state-form');
const shopStateStatus = byId('shop-state-status');
let currentShopState;
function renderShopState(data, loadMessages = false) {
  currentShopState = data;
  byId('shop-current-state').textContent = (data.closed ? 'Magazin închis' : 'Magazin deschis') +
    ' · ' + (data.ordersPaused ? 'Comenzi online oprite' : 'Comenzi online active');
  byId('toggle-store').textContent = data.closed ? 'Redeschide magazinul' : 'Închide magazinul';
  byId('toggle-orders').textContent = data.ordersPaused ? 'Reactivează comenzile online' : 'Oprește comenzile online';
  if (loadMessages) for (const field of ['maintenanceMessage','orderNotice']) shopStateForm.elements[field].value = data[field];
}
async function saveShopState(fields) {
  if (!currentShopState) return;
  const buttons = [...shopStateForm.querySelectorAll('button')];
  for (const button of buttons) button.disabled = true;
  try {
    renderShopState(await (await settingsApi('PATCH',fields,'/stare')).json());
    shopStateStatus.textContent = 'Modificările au fost salvate.';
  } catch (error) { shopStateStatus.textContent = error.message; }
  finally { for (const button of buttons) button.disabled = false; }
}
byId('toggle-store').onclick = () => {
  if (currentShopState && (currentShopState.closed || confirm('Închizi temporar magazinul pentru vizitatori?'))) saveShopState({closed:!currentShopState.closed});
};
byId('toggle-orders').onclick = () => {
  if (currentShopState) saveShopState({ordersPaused:!currentShopState.ordersPaused});
};
shopStateForm.addEventListener('submit', event => {
  event.preventDefault();
  saveShopState(Object.fromEntries(new FormData(shopStateForm)));
});
async function loadSettings() {
  settingsStatus.textContent = 'Se încarcă…';
  try {
    const data = await (await settingsApi('GET')).json();
    if (workspace.hidden || !login.hidden || activePage!=='setari') return;
    if(!settingsForm){
      const template=byId('settings-form-template');
      template.after(template.content.cloneNode(true));
      settingsForm=byId('settings-form');
      settingsForm.addEventListener('submit',saveCommercialSettings);
    }
    renderShopState(data,true);
    for (const [name, value] of Object.entries(data)) {
      if (name !== 'demo' && settingsForm.elements[name]) settingsForm.elements[name].value = value;
    }
    settingsStatus.textContent = '';
  } catch (error) { settingsStatus.textContent = error.message; }
}
async function saveCommercialSettings(event) {
  event.preventDefault();
  const submit = settingsForm.querySelector('button');
  submit.disabled = true;
  try {
    await settingsApi('PUT', Object.fromEntries(new FormData(settingsForm)));
    renderShopState(await (await settingsApi('GET')).json());
    settingsStatus.textContent = 'Setările au fost salvate.';
  } catch (error) { settingsStatus.textContent = error.message; }
  finally { submit.disabled = false; }
}

async function load(append = false, initial = false) {
  const sequence=++inboxVersion;
  const message = workspace.hidden ? loginStatus : status;
  message.textContent = 'Se încarcă…';
  try {
    const { rows, more } = await api('GET');
    if(sequence!==inboxVersion)return false;
    if (!append) list.replaceChildren();
    list.append(...rows.map(card));
    login.hidden = true;
    const entering = workspace.hidden;
    workspace.hidden = false;
    loginStatus.textContent = '';
    if (entering) showAdminPage();
    byId('admin-more').hidden = !more;
    byId('admin-order-back').hidden = !selectedRequest;
    updateOrderBulk();
    status.textContent = list.childElementCount ? '' : 'Momentan nu sunt înregistrări în această listă.';
    return true;
  } catch (error) {
    if(sequence!==inboxVersion)return false;
    message.textContent = initial && error.message === 'Acces de administrator necesar.' ? '' : error.message;
    return false;
  }
}
login.addEventListener('submit', async event => {
  event.preventDefault();
  if (byId('admin-username').value.trim() !== 'admin') {
    loginStatus.textContent = 'Utilizator sau parolă incorectă.';
    return;
  }
  key = byId('access-key').value.trim();
  offset = 0;
  if (await load()) login.reset();
});
function openNotificationRequest(id) {
  selectedRequest=id;
  offset=0;
  if(activePage==='comenzi')load();
  else location.hash='comenzi';
}
function resetAdminInbox() {
  selectedRequest=undefined;
  offset=0;
  load();
}
byId('admin-order-back').addEventListener('click',resetAdminInbox);
byId('admin-inbox-filter').addEventListener('change',()=>{
  byId('admin-stage-filter').value='';byId('admin-payment-filter').value='';
  byId('admin-order-filters').hidden=byId('admin-inbox-filter').value==='contact';
  resetAdminInbox();
});
for(const id of ['admin-stage-filter','admin-payment-filter'])byId(id).addEventListener('change',resetAdminInbox);
byId('admin-refresh').addEventListener('click', () => { offset = 0; load(); });
byId('admin-more').addEventListener('click', async event => {
  const button = event.currentTarget;
  button.disabled = true;
  offset += 50;
  if (!await load(true)) offset -= 50;
  button.disabled = false;
});
byId('admin-logout').addEventListener('click', () => {
  if (!key) {
    window.top.location.href = '/signout-with-chatgpt?return_to=%2F';
    return;
  }
  key = '';
  workspace.hidden = true;
  document.dispatchEvent(new Event('avator:admin-logout'));
  activePage = undefined;
  selectedRequest=undefined;
  inboxVersion++;
  productForm.reset();
  previewProductPhoto();
  productForm.hidden = true;
  productStatus.textContent = '';
  productPicker.replaceChildren(new Option('Alege un produs',''));
  productSearch.value = '';
  adminProducts = [];
  editingProduct = undefined;
  productLimit = 12;
  byId('admin-product-grid').replaceChildren();
  byId('admin-product-count').textContent = '';
  postList.replaceChildren();
  postStatus.textContent = '';
  resetPost();
  settingsForm?.remove();
  settingsForm=undefined;
  list.replaceChildren();
  status.textContent = '';
  login.hidden = false;
  byId('access-key').focus();
});

const postList = byId('post-admin-list');
const postForm = byId('post-form');
const postStatus = byId('post-status');
let editingPost;
const postPhotoFile=byId('post-photo-file'), postPhotoPreview=byId('post-photo-preview');
let postPhotos=[];

function clearPostPhotos(){
  for(const photo of postPhotos)if(photo.preview)URL.revokeObjectURL(photo.preview);
  postPhotos=[];
  postPhotoPreview.replaceChildren();
}

function renderPostPhotos(){
  postPhotoPreview.replaceChildren(...postPhotos.map((photo,index)=>{
    const card=el('div');card.className='post-photo-card';
    const img=el('img');img.alt=photo.file?.name||'Fotografie din articol';
    if(photo.preview)img.src=photo.preview;
    if(!photo.preview && photo.url){
      const accessKey=key;
      fetch('/api/admin/portofoliu/imagine/'+photo.url.split('/').at(-1),{headers:{'x-avator-admin-key':accessKey}})
        .then(response=>response.ok?response.blob():null)
        .then(blob=>{
          if(!blob || !postPhotos.includes(photo) || accessKey!==key)return;
          photo.preview??=URL.createObjectURL(blob);
          img.src=photo.preview;
        }).catch(()=>{});
    }
    const label=el('strong',index===0?'Copertă':'Fotografia '+(index+1));
    const actions=el('div');actions.className='actions';
    const remove=el('button','Scoate');remove.type='button';remove.className='outline';
    remove.addEventListener('click',()=>{
      if(photo.preview)URL.revokeObjectURL(photo.preview);
      postPhotos=postPhotos.filter(item=>item!==photo);
      renderPostPhotos();
    });
    if(index>0){
      const cover=el('button','Fă copertă');cover.type='button';cover.className='outline';
      cover.addEventListener('click',()=>{
        postPhotos=[photo,...postPhotos.filter(item=>item!==photo)];
        renderPostPhotos();
      });
      actions.append(cover);
    }
    actions.append(remove);card.append(img,label,actions);return card;
  }));
}

postPhotoFile.addEventListener('change',()=>{
  const files=[...postPhotoFile.files];
  postPhotoFile.value='';
  if(postPhotos.length+files.length>8){postStatus.textContent='Poți adăuga cel mult 8 fotografii.';return;}
  if(files.some(file=>file.size>8*1024*1024||!['image/jpeg','image/png','image/webp'].includes(file.type))){
    postStatus.textContent='Alege fotografii JPG, PNG sau WebP de maximum 8 MB.';return;
  }
  postPhotos.push(...files.map(file=>({file,preview:URL.createObjectURL(file)})));
  postStatus.textContent='';
  renderPostPhotos();
});


function resetPost() {
  editingPost = undefined;
  clearPostPhotos();
  postForm.reset();
  byId('post-form-title').textContent = 'Articol nou';
  byId('post-new').hidden = true;
  byId('post-delete').hidden = true;
}

async function postsApi(accessKey, method = 'GET', body) {
  const response = await fetch('/api/admin/portofoliu', {
    method,
    headers: {'x-avator-admin-key': accessKey, 'content-type': 'application/json'},
    body: body && JSON.stringify(body)
  });
  const result = await response.json();
  if (!response.ok) throw Error(result.error);
  return result;
}

async function loadPosts(accessKey) {
  const {posts} = await postsApi(accessKey);
  if (accessKey !== key) return;
  postList.replaceChildren(...posts.map(post => {
    const entry = el('button', (post.published ? 'Publicat' : 'Ciornă') + ' · ' + post.title);
    entry.type = 'button';
    entry.className = 'outline';
    entry.addEventListener('click', () => {
      editingPost = post.id;
      byId('post-form-title').textContent = 'Editează articolul';
      byId('post-new').hidden = false;
      byId('post-delete').hidden = false;
      for (const field of ['title','body','image']) postForm.elements[field].value = post[field];
      clearPostPhotos();
      postPhotos=(post.photos||[]).map(url=>({url}));
      renderPostPhotos();
      postStatus.textContent = '';
      postForm.elements.title.focus();
    });
    return entry;
  }));
}

byId('post-new').addEventListener('click', () => {
  resetPost();
  postStatus.textContent = '';
  postForm.elements.title.focus();
});

byId('post-delete').addEventListener('click',async event=>{
  const id=editingPost, accessKey=key;
  if(!id || !confirm('Ștergi definitiv acest articol din portofoliu?'))return;
  const button=event.currentTarget;
  button.disabled=true;
  try {
    await postsApi(accessKey,'DELETE',{id});
    if(accessKey!==key||workspace.hidden)return;
    if(editingPost===id)resetPost();
    postStatus.textContent='Articolul a fost șters.';
    await loadPosts(accessKey);
  }catch(error){if(accessKey===key&&!workspace.hidden)postStatus.textContent=error.message;}
  finally{button.disabled=false;}
});

async function openPosts() {
  const accessKey = key;
  try { await loadPosts(accessKey); }
  catch (error) { if (accessKey === key) postStatus.textContent = error.message; }
}

postForm.addEventListener('submit', async event => {
  event.preventDefault();
  const accessKey = key;
  const published = event.submitter?.value !== 'draft';
  editingPost ??= crypto.randomUUID();
  const data = {...Object.fromEntries(new FormData(postForm)), id:editingPost, published};
  const buttons = [...postForm.querySelectorAll('button')];
  for (const button of buttons) button.disabled = true;
  for (const button of postList.querySelectorAll('button')) button.disabled=true;
  postPhotoFile.disabled=true;
  postStatus.textContent = 'Se salvează…';
  const selectedPhotos=[...postPhotos];
  try {
    for(const [index,photo] of selectedPhotos.entries()){
      if(photo.url)continue;
      postStatus.textContent='Se încarcă fotografia '+(index+1)+' din '+selectedPhotos.length+'…';
      const response=await fetch('/api/admin/portofoliu/imagine',{
        method:'POST',headers:{'x-avator-admin-key':accessKey,'content-type':photo.file.type},body:photo.file
      });
      const result=await response.json();
      if(!response.ok)throw Error(result.error||'Încărcarea nu a reușit.');
      if(accessKey!==key || workspace.hidden)return;
      photo.url=result.image;
    }
    data.photos=selectedPhotos.map(photo=>photo.url);
    await postsApi(accessKey,'PUT',data);
    if (accessKey !== key) return;
    resetPost();
    postStatus.textContent = published ? 'Articolul a fost publicat.' : 'Ciorna a fost salvată.';
    await loadPosts(accessKey);
  } catch (error) {
    if (accessKey === key) postStatus.textContent = error.message;
  } finally {
    for (const button of buttons) button.disabled = false;
    for (const button of postList.querySelectorAll('button')) button.disabled=false;
    postPhotoFile.disabled=false;
  }
});

const productForm = byId('admin-product-form');
const productStatus = byId('admin-product-status');
const productPicker = byId('admin-product-picker');
const productSearch = byId('admin-product-search');
const productArchive = byId('admin-product-archive');
let adminProducts = [], productLimit = 12;
let editingProduct;
const photoFile = byId('product-photo-file'), photoPreview = byId('product-photo-preview');
let previewUrl;

function previewProductPhoto() {
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  const file = photoFile.files[0];
  previewUrl = file ? URL.createObjectURL(file) : undefined;
  const source = previewUrl || productForm.elements.image.value.trim();
  photoPreview.hidden = !source || !/^(?:blob:|https:\/\/|assets\/shop\/|\/media\/produse\/)/i.test(source);
  if (photoPreview.hidden) photoPreview.removeAttribute('src');
  else photoPreview.src = source;
}
photoFile.addEventListener('change',previewProductPhoto);
productForm.elements.image.addEventListener('input',previewProductPhoto);
photoPreview.addEventListener('error',()=>{photoPreview.hidden=true;});

async function productsApi(method = 'GET', body) {
  const response = await fetch('/api/admin/produse', {
    method,
    headers: {'x-avator-admin-key':key,'content-type':'application/json'},
    body: body && JSON.stringify(body)
  });
  const result = await response.json();
  if (!response.ok) throw Error(result.error);
  return result;
}

function renderProductPicker() {
  const normalize = value => value.toLocaleLowerCase('ro').normalize('NFD').replace(/\p{Diacritic}/gu,'');
  const query = normalize(productSearch.value.trim());
  const matches = adminProducts.filter(item => normalize([item.code,item.title,item.category,item.collection].join(' ')).includes(query));
  productPicker.replaceChildren(new Option('Alege un produs',''),...matches.map(item => new Option(item.code+' · '+item.title+(item.archived?' · Retras':''),item.code)));
  if (editingProduct) productPicker.value = editingProduct;
  byId('admin-product-count').textContent = matches.length ? matches.length+' produse găsite' : 'Nu am găsit produse.';
  byId('admin-product-more').hidden = matches.length <= productLimit;
  byId('admin-product-grid').replaceChildren(...matches.slice(0,productLimit).map(item=>{
    const button = el('button');
    button.type = 'button';
    const img = el('img');
    img.src = item.image || '/assets/shop/emblema.webp';
    img.alt = '';
    img.loading = 'lazy';
    button.append(img,el('small',item.code+' · '+(item.archived?'Retras':item.tariff)),el('strong',item.title));
    button.addEventListener('click',()=>{productPicker.value=item.code;showProduct(item);});
    return button;
  }));
  for (const [field,id] of [['category','admin-product-categories'],['collection','admin-product-collections']]) {
    const options = [...new Set(adminProducts.map(item=>item[field]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ro'));
    byId(id).replaceChildren(...options.map(value=>new Option(value,value)));
  }
}

function showProduct(item) {
  editingProduct = item?.code;
  productForm.reset();
  productForm.hidden = false;
  byId('admin-product-title').textContent = item ? 'Editează '+item.code : 'Produs nou';
  const fields = productForm.elements;
  fields.code.readOnly = Boolean(item);
  productArchive.hidden=!item||/^AVT-19[4-7]$/.test(item.code);
  productArchive.textContent=item?.archived?'Reactivează în magazin':'Retrage din magazin';
  fields.type.disabled = Boolean(item);
  if (item) {
    for (const field of ['title','category','collection','image','detail','code']) fields[field].value = item[field] || '';
    fields.price.value = item.price === null ? '' : item.price/100;
    fields.homePlacement.value = item.homePlacement || '';
    fields.homePosition.value = item.homePosition ?? '';
    fields.type.value = item.collage ? 'collage' : item.digital ? 'digital' : 'physical';
  }
  previewProductPhoto();
  productStatus.textContent = '';
  (item ? fields.title : fields.code).focus();
}

async function loadProducts() {
  const accessKey = key;
  try {
    const products = await productsApi();
    if (accessKey !== key || !login.hidden) return;
    adminProducts = products;
    renderProductPicker();
  } catch(error) {
    if (accessKey === key && login.hidden) productStatus.textContent = error.message;
  }
}
productSearch.addEventListener('input',()=>{productLimit=12;renderProductPicker();});
byId('admin-product-more').addEventListener('click',()=>{productLimit+=12;renderProductPicker();});
productPicker.addEventListener('change',()=>{
  const item = adminProducts.find(entry=>entry.code===productPicker.value);
  if (item) showProduct(item);
});
byId('admin-product-new').addEventListener('click',()=>{
  productPicker.value = '';
  showProduct();
});
productArchive.addEventListener('click',async ()=>{
  const item=adminProducts.find(entry=>entry.code===editingProduct);
  if(!item || (!item.archived&&!confirm('Retragi produsul '+item.code+' din magazin?')))return;
  const accessKey=key;
  productArchive.disabled=true;
  try {
    const {item:updated}=await productsApi('PATCH',{code:item.code,archived:!item.archived});
    if(accessKey!==key||workspace.hidden)return;
    adminProducts=adminProducts.map(entry=>entry.code===updated.code?updated:entry);
    showProduct(updated);renderProductPicker();
    productStatus.textContent=updated.archived?'Produsul a fost retras din magazin.':'Produsul este din nou în magazin.';
  }catch(error){if(accessKey===key&&!workspace.hidden)productStatus.textContent=error.message;}
  finally{productArchive.disabled=false;}
});
productForm.addEventListener('submit',async event=>{
  event.preventDefault();
  const button = productForm.querySelector('button[type=submit]');
  if (button.disabled) return;
  const data = Object.fromEntries(new FormData(productForm));
  data.price = data.price === '' ? null : Math.round(Number(data.price)*100);
  data.create = !editingProduct;
  const accessKey = key;
  button.disabled = true;
  const file = photoFile.files[0];
  productStatus.textContent = file ? 'Se încarcă imaginea…' : 'Se salvează…';
  try {
    if (file) {
      if (file.size > 8*1024*1024) throw Error('Imaginea depășește 8 MB.');
      const response = await fetch('/api/admin/produse/imagine',{
        method:'POST',headers:{'x-avator-admin-key':accessKey,'content-type':file.type || 'application/octet-stream'},body:file
      });
      const result = await response.json();
      if (!response.ok) throw Error(result.error);
      if (accessKey !== key || !login.hidden) return;
      data.image = result.image;
      productStatus.textContent = 'Se salvează produsul…';
    }
    const {item} = await productsApi('PUT',data);
    if (accessKey !== key || !login.hidden) return;
    adminProducts = [...adminProducts.filter(entry=>entry.code!==item.code),item].sort((a,b)=>a.code.localeCompare(b.code,'ro',{numeric:true}));
    showProduct(item);
    renderProductPicker();
    productStatus.textContent = item.code+' a fost salvat în magazin.';
  } catch(error) {
    if (accessKey === key && login.hidden) productStatus.textContent = error.message;
  } finally { button.disabled = false; }
});
load(false, true);

byId('admin-menu-toggle').addEventListener('click',event=>{
  const button=event.currentTarget;
  button.setAttribute('aria-expanded',String(button.getAttribute('aria-expanded')!=='true'));
});
async function loadAdminMetrics(){
  const target=byId('admin-metrics'), accessKey=key;
  target.textContent='Se încarcă indicatorii…';
  try{
    const response=await fetch('/api/admin/prezentare',{headers:{'x-avator-admin-key':key}});
    const data=await response.json();
    if(!response.ok)throw Error(data.error);
    if(workspace.hidden||key!==accessKey)return;
    const items=[
      ['Comenzi active',data.orders.total,'comenzi'],
      ['Comenzi manuale active',data.orders.manual,'comanda-manuala'],
      ['Solicitări noi',data.inbox,'comenzi'],
      ['Cereri de încetare deschise',data.terminations,'promotori'],
      ['Magazin',data.closed?'Închis':'Deschis','setari'],
      ['Comenzi online',data.ordersPaused?'Oprite':'Active','setari']
    ];
    target.replaceChildren(...items.map(([label,value,page])=>{
      const card=el('a');card.href='#'+page;card.className='panel';
      if(page==='setari')card.dataset.shopStatus=(label==='Magazin'?data.closed:data.ordersPaused)?'paused':'active';
      card.append(el('span',label),el('strong',value));return card;
    }));
  }catch(error){target.textContent=error.message;}
}
;(()=>{
  const dialog=byId('qr-scan'),video=byId('qr-video'),msg=byId('qr-message');
  let stream,version=0;
  const stop=()=>{
    version++;
    stream?.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;
  };
  dialog.onclose=stop;
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&dialog.open)dialog.close();});
  const send=async(action,digest,password='')=>{
    const response=await fetch('/api/admin/qr',{method:'POST',headers:{'content-type':'application/json','x-avator-admin-key':password},body:JSON.stringify({action,digest})});
    const result=await response.json();
    if(!response.ok)throw Error(result.error);
    return result;
  };
  function read(source){
    const w=source.videoWidth,h=source.videoHeight;
    if(!w||!h)return;
    const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
    c.width=c.height=640;
    for(const ratio of [1,.82,.65]){
      const size=Math.min(w,h)*ratio;
      ctx.fillStyle='white';ctx.fillRect(0,0,640,640);
      ctx.drawImage(source,(w-size)/2,(h-size)/2,size,size,48,48,544,544);
      const code=jsQR(ctx.getImageData(0,0,640,640).data,640,640,{inversionAttempts:'dontInvert'});
      if(code?.data)return code.data;
    }
  }
  async function start(pair){
    const password=pair?byId('access-key').value.trim():'';
    if(pair&&(!login.reportValidity()||byId('admin-username').value.trim()!=='admin')){
      loginStatus.textContent='Completează utilizatorul și parola pentru activare.';return;
    }
    const current=++version;
    dialog.showModal();msg.textContent='Permite accesul la cameră.';
    try{
      const camera=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
      if(current!==version||!dialog.open){camera.getTracks().forEach(t=>t.stop());return;}
      video.srcObject=stream=camera;await video.play();
      msg.textContent='Centrează codul QR și apropie-l încet de cameră.';
      const deadline=Date.now()+60000;
      let code;
      while(current===version&&dialog.open){
        code=read(video);if(code)break;
        if(Date.now()>deadline)throw Error('Scanarea a expirat. Închide și încearcă din nou.');
        await new Promise(resolve=>setTimeout(resolve,200));
      }
      if(!code||current!==version||!dialog.open)return;
      stream.getTracks().forEach(t=>t.stop());video.srcObject=null;
      msg.textContent='Se verifică accesul…';
      const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(code))),b=>b.toString(16).padStart(2,'0')).join('');
      const result=await send(pair?'pair':'login',digest,password);
      if(current!==version||!dialog.open)return;
      dialog.close();key=pair?password:result.token;offset=0;
      if(await load())login.reset();
    }catch(e){
      if(current!==version)return;
      stop();msg.textContent=video.srcObject||e.name!=='Error'?'Camera nu este disponibilă. Verifică permisiunile sau folosește parola.':e.message;
    }
  }
  byId('qr-enter').onclick=()=>start(false);
  byId('qr-pair').onclick=()=>start(true);
  byId('qr-forget').onclick=async()=>{
    try{await send('forget');loginStatus.textContent='Accesul QR a fost dezactivat pe acest browser.';}
    catch(e){loginStatus.textContent=e.message;}
  };
})();
