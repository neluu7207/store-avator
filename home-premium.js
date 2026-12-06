const premiumCodes=['AVR-057','AVR-131','AVR-076','AVR-056','AVR-121','AVR-150','AVR-190','AVR-224'];
const collectionCodes=['AVN-001','AVN-041','AVN-071','AVN-101','AVN-121','AVN-151','AVN-181','AVN-211','AVN-241','AVN-271'];
const giftCodes=['AVT-164','AVT-188','AVT-167','AVT-190','AVT-171','AVT-191','AVT-175','AVT-193'];
const showcaseGroups=[
 ['premium','premium-products',premiumCodes],
 ['collections-showcase','collection-products',collectionCodes],
 ['gifts-showcase','gift-products',giftCodes]
];
const productPath=code=>'/produs.html?cod='+encodeURIComponent(code);
let showcaseOffset=0, showcasePaused=Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
let showcaseTimer;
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
  const pool=codes.map(code=>byCode.get(code)).filter(item=>item?.image);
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
  const editor=node('a','Deschide AVATOR Evenimente','gold');
  editor.href=$('invitation-editor').href;
  body.append(editor);
 }else if(ordersPaused){
  body.append(node('p','Comenzile online sunt momentan oprite.','muted'));
 }else body.append(button(item.appointment?'Adaugă programarea':'Adaugă în coș',()=>addToCart(item),'gold'));
 layout.append(image,body);
 content.replaceChildren(layout);
}
