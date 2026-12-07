import {readFile, writeFile} from 'node:fs/promises';
import {resolve, sep} from 'node:path';
import {createCanvas, loadImage} from '@napi-rs/canvas';
import {cleanPhotoOpening} from './overrides/photo-opening.mjs';

const root=resolve(process.argv[2] || 'public');
const {models}=JSON.parse(await readFile(resolve(root,'order-templates.json'),'utf8'));
const canvasFactory=()=>createCanvas(1,1);
function asset(path){
  const filename=resolve(root,path.replace(/^\//,''));
  if(!filename.startsWith(root+sep))throw Error('Cale de imagine invalidă');
  return filename;
}

let modelsChecked=0,framesChecked=0;
for(const [code,model] of Object.entries(models)){
  if(!/^AV[RN]-/.test(code))continue;
  if(!model.alphaArtwork || !model.artwork || !model.preview || !model.slots?.length)continue;
  const [art,preview]=await Promise.all([loadImage(asset(model.artwork)),loadImage(asset(model.preview))]);
  const canvas=createCanvas(preview.width,preview.height);
  const c=canvas.getContext('2d',{alpha:false});
  c.imageSmoothingQuality='high';
  c.fillStyle='#fff';
  c.fillRect(0,0,canvas.width,canvas.height);
  c.drawImage(art,0,0,canvas.width,canvas.height);
  for(const slot of model.slots){
    const opening=cleanPhotoOpening(art,slot,canvasFactory);
    if(!opening)throw Error('Cadru fără decupaj: '+code);
    const mask=opening.stencil.getContext('2d');
    mask.globalCompositeOperation='source-in';
    mask.fillStyle='#fff';
    mask.fillRect(0,0,opening.stencil.width,opening.stencil.height);
    c.drawImage(opening.stencil,opening.x*canvas.width,opening.y*canvas.height,opening.w*canvas.width,opening.h*canvas.height);
    framesChecked++;
  }
  await writeFile(asset(model.preview),await canvas.encode('webp',92));
  modelsChecked++;
}
console.log(modelsChecked+' miniaturi corectate, '+framesChecked+' cadre verificate.');
