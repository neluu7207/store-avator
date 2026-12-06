const premiumCodes=['AVR-057','AVR-131','AVR-076','AVR-056','AVR-121','AVR-150','AVR-190','AVR-224'];
function renderPremium(){
 const cards=premiumCodes.map(code=>byCode.get(code)).filter(item=>item?.image);
 $('premium-products').replaceChildren(...cards.map(item=>{
  const card=node('a','','premium-card');
  card.href='/?serviciu='+encodeURIComponent(item.code)+'#catalog';
  const media=node('div','','premium-card-media'), img=node('img');
  img.src=item.image;
  img.alt='';
  img.loading='lazy';
  media.append(img);
  const body=node('div','','premium-card-body');
  body.append(node('span',item.category,'premium-card-format'),node('h3',item.title),node('span',item.tariff,'premium-card-price'));
  card.append(media,body);
  return card;
 }));
 syncStorePromos();
}
function syncStorePromos(){
 const show=!$('store-top').hidden&&!search&&!category;
 $('start').hidden=!show;
 $('premium').hidden=!show||!$('premium-products').childElementCount;
}
