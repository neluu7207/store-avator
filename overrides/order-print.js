import {outline,drawArtwork,textures} from './order-template-art.js';

let catalogPromise;
const dpi=300;
const pixels=mm=>Math.round(mm*dpi/25.4);
const image=src=>new Promise((resolve,reject)=>{
  const element=new Image();
  element.onload=()=>resolve(element);
  element.onerror=()=>reject(Error('O imagine nu s-a putut încărca.'));
  element.src=src;
});

export async function printModels(){
  catalogPromise??=fetch('/order-templates.json').then(response=>{
    if(!response.ok)throw Error('Șabloanele nu sunt disponibile.');
    return response.json();
  }).then(async data=>{
    await Promise.all(Object.entries(data.textures).map(async ([name,path])=>textures.set(name,await image('/'+path))));
    return data.models;
  }).catch(error=>{catalogPromise=undefined;throw error;});
  return catalogPromise;
}

export async function renderPrint(model,photos,format='pdf') {
  const output=document.createElement('canvas');
  output.width=pixels(model.size[0]);output.height=pixels(model.size[1]);
  const context=output.getContext('2d');
  context.imageSmoothingQuality='high';
  const w=output.width,h=output.height;
  if(model.image)context.drawImage(await image('/'+model.image),0,0,w,h);
  else drawArtwork(context,model,w,h);
  for(const [index,slot] of model.slots.entries()){
    if(!photos[index])break;
    const url=URL.createObjectURL(photos[index]);
    try{
      const picture=await image(url);
      const canvas=document.createElement('canvas');
      canvas.width=Math.max(1,Math.round(slot.w*w));canvas.height=Math.max(1,Math.round(slot.h*h));
      const target=canvas.getContext('2d');
      target.imageSmoothingQuality='high';
      const scale=Math.max(canvas.width/picture.width,canvas.height/picture.height);
      const pw=picture.width*scale,ph=picture.height*scale;
      target.drawImage(picture,(canvas.width-pw)/2,(canvas.height-ph)/2,pw,ph);
      if(slot.mask){
        target.globalCompositeOperation='destination-in';
        target.drawImage(await image(slot.mask),0,0,canvas.width,canvas.height);
      }
      context.save();
      const x=slot.x*w,y=slot.y*h;
      if(slot.shape&&slot.shape!=='square'){outline(context,x,y,slot.w*w,slot.h*h,slot.shape);context.clip();}
      context.drawImage(canvas,x,y,slot.w*w,slot.h*h);
      context.restore();
      canvas.width=1;
    }finally{URL.revokeObjectURL(url);}
  }
  const blob=await new Promise(resolve=>output.toBlob(resolve,'image/jpeg',.98));
  output.width=1;
  if(!blob)throw Error('Colajul nu a putut fi generat.');
  const used=Math.min(model.slots.length,photos.length),slots=model.slots.length;
  if(format==='jpg')return {bytes:blob,used,slots};
  const doc=await PDFLib.PDFDocument.create();
  const size=model.size.map(mm=>mm*72/25.4);
  const page=doc.addPage(size);
  const jpeg=await doc.embedJpg(await blob.arrayBuffer());
  page.drawImage(jpeg,{x:0,y:0,width:size[0],height:size[1]});
  return {bytes:await doc.save(),used,slots};
}
