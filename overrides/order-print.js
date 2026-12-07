import {cleanPhotoOpening} from './photo-opening.mjs?v=clean-frames-1';
import {slotPath,drawPrintModel,catalogueTheme,printStyles} from './order-template-art.js?v=avator-603';

let catalogPromise;
const dpi=300;
const pixels=mm=>Math.round(mm*dpi/25.4);
const image=src=>new Promise((resolve,reject)=>{
  const element=new Image();
  element.onload=()=>resolve(element);
  element.onerror=()=>reject(Error('O fotografie nu s-a putut încărca.'));
  element.src=src;
});

export async function printModels(){
  catalogPromise??=fetch('/order-templates.json?v=avator-603').then(response=>{
    if(!response.ok)throw Error('Șabloanele nu sunt disponibile.');
    return response.json();
  }).then(({models})=>{
    for(const [code,[collection,contours]] of Object.entries(printStyles)){
      const source=models[code];
      if(!source)continue;
      models[code]={...source,rebuilt:true,variant:Number(code.split('-').at(-1)),theme:catalogueTheme(collection,source.title),
        slots:source.slots.map(({mask,pin,...slot},i)=>({...slot,
          contour:contours[i]?Array.from(atob(contours[i]),byte=>byte.charCodeAt(0)/255):null}))};
    }
    return models;
  }).catch(error=>{catalogPromise=undefined;throw error;});
  return catalogPromise;
}

function makeCanvas(model,width,height){
  const output=document.createElement('canvas');
  output.width=width;output.height=height;
  const context=output.getContext('2d',{alpha:false});
  context.imageSmoothingQuality='high';
  if(!model.artwork)drawPrintModel(context,model,width,height);
  return {output,context};
}

export function printPreview(model){
  if(model.preview)return model.preview;
  const height=Math.round(440*model.size[1]/model.size[0]);
  const {output}=makeCanvas(model,440,height);
  const preview=output.toDataURL('image/webp',.94);
  output.width=1;
  return preview;
}

async function jpegDensity(blob){
  const bytes=new Uint8Array(await blob.arrayBuffer());
  const jfif=Uint8Array.of(0xff,0xe0,0,16,74,70,73,70,0,1,1,1,1,44,1,44,0,0);
  if(bytes[2]===0xff&&bytes[3]===0xe0&&bytes[6]===74&&bytes[7]===70&&bytes[8]===73&&bytes[9]===70){
    bytes.set([1,1,44,1,44],13);
    return new Blob([bytes],{type:'image/jpeg'});
  }
  return new Blob([bytes.subarray(0,2),jfif,bytes.subarray(2)],{type:'image/jpeg'});
}

async function pngDensity(blob){
  const bytes=new Uint8Array(await blob.arrayBuffer()), view=new DataView(bytes.buffer);
  const chunk=new Uint8Array(21), fields=new DataView(chunk.buffer);
  fields.setUint32(0,9);chunk.set([112,72,89,115],4);
  fields.setUint32(8,Math.round(dpi/.0254));fields.setUint32(12,Math.round(dpi/.0254));chunk[16]=1;
  let crc=0xffffffff;
  for(const byte of chunk.subarray(4,17)){
    crc^=byte;
    for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
  }
  fields.setUint32(17,(crc^0xffffffff)>>>0);
  const parts=[bytes.subarray(0,33),chunk];
  for(let offset=33;offset<bytes.length;){
    const end=offset+12+view.getUint32(offset);
    if(view.getUint32(offset+4)!==0x70485973)parts.push(bytes.subarray(offset,end));
    offset=end;
  }
  return new Blob(parts,{type:'image/png'});
}

export async function renderPrint(model,photos,format='pdf') {
  const w=pixels(model.size[0]),h=pixels(model.size[1]);
  const {output,context}=makeCanvas(model,w,h);
  const lowResolution=[];
  try{
    const art=model.artwork ? await image(model.artwork) : null;
    if(art){
      context.fillStyle='#fff';
      context.fillRect(0,0,w,h);
      context.drawImage(art,0,0,w,h);
    }
    for(const [index,slot] of model.slots.entries()){
      const opening=art&&model.alphaArtwork ? cleanPhotoOpening(art,slot) : null;
      const frame=opening||slot;
      const x=frame.x*w,y=frame.y*h,a=frame.w*w,b=frame.h*h;
      const photo=photos[index];
      if(!opening&&!photo)continue;
      const url=photo ? URL.createObjectURL(photo) : null;
      try{
        const picture=url ? await image(url) : null;
        const scale=picture ? Math.max(a/picture.width,b/picture.height) : 1;
        if(scale>1.01)lowResolution.push({number:index+1,dpi:Math.floor(dpi/scale)});
        const pw=picture?.width*scale,ph=picture?.height*scale;
        if(opening){
          const buffer=document.createElement('canvas');
          buffer.width=Math.max(1,Math.round(a));buffer.height=Math.max(1,Math.round(b));
          const layer=buffer.getContext('2d');
          layer.imageSmoothingQuality='high';
          layer.fillStyle='#fff';
          layer.fillRect(0,0,buffer.width,buffer.height);
          if(picture)layer.drawImage(picture,(buffer.width-pw)/2,(buffer.height-ph)/2,pw,ph);
          layer.globalCompositeOperation='destination-in';
          layer.drawImage(opening.stencil,0,0,buffer.width,buffer.height);
          context.drawImage(buffer,x,y,a,b);
        }else if(picture){
          context.save();
          slotPath(context,x,y,a,b,slot);context.clip();
          context.drawImage(picture,x+(a-pw)/2,y+(b-ph)/2,pw,ph);
          context.restore();
        }
      }finally{if(url)URL.revokeObjectURL(url);}
    }
    const jpeg=format==='jpg';
    const blob=await new Promise(resolve=>output.toBlob(resolve,jpeg?'image/jpeg':'image/png',jpeg?1:undefined));
    if(!blob)throw Error('Colajul nu a putut fi generat.');
    const result={used:Math.min(model.slots.length,photos.length),slots:model.slots.length,lowResolution};
    if(jpeg)return {...result,bytes:await jpegDensity(blob)};
    if(format==='png')return {...result,bytes:await pngDensity(blob)};
    const doc=await PDFLib.PDFDocument.create();
    const [width,height]=model.size.map(mm=>mm*72/25.4);
    const page=doc.addPage([width,height]);
    const picture=await doc.embedPng(await blob.arrayBuffer());
    page.drawImage(picture,{x:0,y:0,width,height});
    return {...result,bytes:await doc.save()};
  }finally{output.width=1;}
}
