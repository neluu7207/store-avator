const premiumCodes=['AVR-057','AVR-131','AVR-076','AVR-056','AVR-121','AVR-150','AVR-190','AVR-224'];
const collectionCodes=['AVN-001','AVN-041','AVN-071','AVN-101','AVN-121','AVN-151','AVN-181','AVN-211','AVN-241','AVN-271'];
const giftCodes=['AVT-164','AVT-188','AVT-167','AVT-190','AVT-171','AVT-191','AVT-175','AVT-193'];
const showcaseGroups=[
 ['premium','premium-products',premiumCodes],
 ['collections-showcase','collection-products',collectionCodes],
 ['gifts-showcase','gift-products',giftCodes]
];
const posters=[
 {theme:'rose',title:'Personalizăm',accent:'amintiri.',copy:'Colaje foto pentru familie, botez, nuntă și zilele pe care vrei să le păstrezi aproape.',codes:['AVR-057','AVR-131']},
 {theme:'warm',title:'Sărbători',accent:'în familie.',copy:'Pune laolaltă fotografiile celor dragi, în colaje pentru aniversări și daruri de primăvară.',codes:['AVR-150','AVR-190']},
 {theme:'plum',title:'Povești',accent:'în imagini.',copy:'Descoperă modelele pentru prieteni și momentele pe care le-ați trăit împreună.',codes:['AVR-252','AVN-041']},
 {theme:'pine',title:'Daruri',accent:'cu poveste.',copy:'Alege un colaj, o scrisoare personalizată sau un plic cu sigiliu pentru cineva drag.',codes:['AVR-121','AVT-188']}
];
const quickCollections=['A4','15 × 10 cm','18 × 13 cm','Prietenie','Nuntă și cununie','Botez și primii pași','Scrisori','Plicuri cu sigiliu'];
const productPath=code=>'/produs.html?cod='+encodeURIComponent(code);
let showcaseOffset=0, showcasePaused=Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
let showcaseTimer;
let posterIndex=0,posterTimer;
function initializeHomeFeatures(){
 const slides=posters.filter(slide=>slide.codes.every(code=>{const item=byCode.get(code);return item?.image&&item.homePlacement!=='catalog';}));
 const hero=$('start'), controls=$('poster-controls'), toggle=$('poster-toggle');
 let paused=Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
 const dots=slides.map((slide,i)=>button(''+(i+1),()=>show(i),'poster-dot'));
 function show(index){
  if(!slides.length)return;
  posterIndex=(index+slides.length)%slides.length;
  const slide=slides[posterIndex];
  hero.dataset.poster=slide.theme;
  $('poster-title').textContent=slide.title;
  $('poster-accent').textContent=slide.accent;
  $('poster-copy').textContent=slide.copy;
  $('poster-link').href=productPath(slide.codes[0]);
  ['poster-main','poster-detail'].forEach((id,i)=>{
   const item=byCode.get(slide.codes[i]), link=$(id), img=link.querySelector('img');
   link.href=productPath(item.code);
   link.setAttribute('aria-label','Vezi '+item.title);
   img.src=item.image;
   img.alt=item.title;
  });
  dots.forEach((dot,i)=>{
   dot.setAttribute('aria-label','Poster '+(i+1)+' din '+slides.length);
   dot.setAttribute('aria-current',i===posterIndex?'true':'false');
  });
 }
 $('poster-dots').replaceChildren(...dots);
 controls.hidden=slides.length<2;
 hero.querySelector('.premium-hero-art').hidden=!slides.length;
 if(!slides.length){
  $('poster-link').href='#catalog';
  $('poster-link').textContent='Vezi produsele';
 }
 const label=()=>{toggle.textContent=paused?'Pornește posterele':'Pauză postere';};
 label();
 toggle.onclick=()=>{paused=!paused;label();};
 $('poster-prev').onclick=()=>show(posterIndex-1);
 $('poster-next').onclick=()=>show(posterIndex+1);
 show(0);
 if(slides.length>1)posterTimer??=window.setInterval(()=>{
  if(!paused&&!document.hidden&&!hero.hidden&&!hero.matches(':hover')&&!hero.contains(document.activeElement))show(posterIndex+1);
 },6500);
 const collections=[...new Set(catalog.map(item=>item.collection).filter(Boolean))]
   .sort((a,b)=>a.localeCompare(b,'ro',{numeric:true}));
 $('quick-collections-links').replaceChildren(...quickCollections
   .filter(value=>catalog.some(item=>item.category===value||item.collection===value)).map(collectionLink));
 $('all-collections-links').replaceChildren(...collections.map(collectionLink));
 $('all-collections').hidden=!collections.length;
}
function collectionLink(value){
 const link=node('a',value,'quick-collection');
 link.href='#catalog';
 link.addEventListener('click',()=>{
  category=value;
  $('category-filter').value=value;
  search='';
  $('search').value='';
  limit=24;
  renderCatalog();
 });
 return link;
}
function showcasePool(section,codes){
 const chosen=catalog.filter(item=>item.image&&item.homePlacement===section)
   .sort((a,b)=>(a.homePosition??1000)-(b.homePosition??1000)||a.code.localeCompare(b.code,'ro',{numeric:true}));
 const defaults=codes.map(code=>byCode.get(code)).filter(item=>item?.image&&!item.homePlacement);
 return [...chosen,...defaults];
}

function showcaseCard(item){
 const card=node('a','','premium-card');
 card.href=productPath(item.code);
 const media=node('div','','premium-card-media'),img=node('img');
 img.src='/'+item.image.replace(/^\//,'');
 if(/^https:\/\//.test(item.image))img.src=item.image;
 img.alt='';
 img.loading='lazy';
 media.append(img);
 const body=node('div','','premium-card-body');
 body.append(node('span',item.category,'premium-card-format'),node('h3',item.title),node('span',item.tariff,'premium-card-price'));
 card.append(media,body);
 return card;
}
function renderPremium(){
 for(const [section,list,codes] of showcaseGroups){
  const pool=showcasePool(section,codes);
  const items=pool.length?Array.from({length:Math.min(4,pool.length)},(_,i)=>pool[(showcaseOffset+i)%pool.length]):[];
  $(list).replaceChildren(...items.map(showcaseCard));
  $(section).hidden=!items.length;
 }
 const showcase=$('home-showcase');
 const toggle=$('showcase-toggle');
 toggle.textContent=showcasePaused?'Pornește rotația':'Pauză rotație';
 toggle.onclick=()=>{
  showcasePaused=!showcasePaused;
  toggle.textContent=showcasePaused?'Pornește rotația':'Pauză rotație';
 };
 showcaseTimer??=window.setInterval(()=>{
  if(showcasePaused||document.hidden||showcase.hidden||showcase.matches(':hover')||showcase.contains(document.activeElement))return;
  showcaseOffset+=4;
  renderPremium();
 },9000);
 syncStorePromos();
}
function syncStorePromos(){
 const show=!$('store-top').hidden&&!search&&!category;
 $('start').hidden=!show;
 $('home-showcase').hidden=!show||!showcaseGroups.some(([,list])=>$(list).childElementCount);
}
function productDescription(item){
 if(item.collage){
  const collection=item.collection?' Face parte din colecția „'+item.collection+'”.':'';
  return item.title+' este un colaj foto în format '+item.category+', personalizat cu fotografiile tale.'+collection+' Poți încărca pozele și lăsa indicații despre ordinea lor la comandă.';
 }
 if(item.category==='Scrisori')return 'Modelul „'+item.title+'” este o scrisoare personalizată în format A4. Trimite textul complet, semnătura și detaliile pe care vrei să le includem.';
 if(item.detail)return item.detail;
 if(item.appointment)return 'Pentru „'+item.title+'”, descrie ce ai nevoie în detaliile comenzii, ca să putem stabili o programare.';
 return 'Pentru „'+item.title+'”, poți adăuga în comandă detaliile de personalizare.';
}
function renderProductPage(){
 const content=$('product-content');
 const code=new URLSearchParams(location.search).get('cod')?.toUpperCase();
 const item=byCode.get(code);
 if(!item){
  const heading=node('h1',catalog.length?'Produs indisponibil':'Se încarcă produsul…');
  heading.id='product-name';
  content.replaceChildren(heading);
  return;
 }
 document.title=item.title+' | AVATOR';
 const layout=node('div','','product-story-grid');
 const image=node('div','','product-story-image');
 if(item.image){
  const img=node('img');
  img.src=item.image;
  img.alt=item.title;
  image.append(img);
 }else image.hidden=true;
 const body=node('div','','product-story-body'), heading=node('h1',item.title);
 heading.id='product-name';
 body.append(node('p',item.code+' · '+item.category,'eyebrow'),heading,node('p',item.tariff,'product-story-price'),node('p',productDescription(item),'product-story-description'));
 if(item.collage&&item.detail)body.append(node('p',item.detail,'muted'));
 if(item.discount)body.append(node('p',money(item.discount.cents)+' / buc. la peste '+item.discount.over+' buc.','discount'));
 if(item.logoExtra)body.append(node('p','Logo opțional +'+money(item.logoExtra),'discount'));
 if(item.code==='AVT-206'){
  const editor=node('a','Deschide AVATOR Evenimente','outline');
  editor.href=$('invitation-editor').href;
  body.append(editor);
 }
 body.append(button('Adaugă în coș',()=>addToCart(item),'gold'));
 if(ordersPaused)body.append(node('p','Poți pregăti coșul. Finalizarea comenzilor online este momentan oprită.','muted'));
 layout.append(image,body);
 content.replaceChildren(layout);
}
