// Work at the artwork's native resolution so preview and print use the same opening.
export function cleanPhotoOpening(art, slot, makeCanvas=()=>document.createElement('canvas')) {
  const width=art.naturalWidth, height=art.naturalHeight;
  const left=Math.round(slot.x*width), top=Math.round(slot.y*height);
  const right=Math.round((slot.x+slot.w)*width), bottom=Math.round((slot.y+slot.h)*height);
  const depth=Math.max(3,Math.min(52,Math.round(Math.min(right-left,bottom-top)*.045)));
  const padding=depth+Math.max(3,Math.round(Math.min(width,height)*.012));
  const x=Math.max(0,left-padding), y=Math.max(0,top-padding);
  const w=Math.min(width,right+padding)-x, h=Math.min(height,bottom+padding)-y;
  const stencil=makeCanvas();
  stencil.width=w;stencil.height=h;
  const context=stencil.getContext('2d',{willReadFrequently:true});
  context.drawImage(art,x,y,w,h,0,0,w,h);
  const image=context.getImageData(0,0,w,h);
  const rgba=image.data;
  const distance=new Uint8Array(w*h);
  const queue=new Int32Array(w*h);
  let head=0,end=0;
  // Seed the existing aperture inside the declared frame, rather than outside the artwork.
  for(let row=top-y;row<bottom-y;row++){
    for(let col=left-x;col<right-x;col++){
      const n=row*w+col;
      if(rgba[n*4+3]<=48){distance[n]=1;queue[end++]=n;}
    }
  }
  if(!end)return null;
  function extend(n,step){
    if(distance[n])return;
    const i=n*4;
    const alpha=rgba[i+3];
    const red=rgba[i],green=rgba[i+1],blue=rgba[i+2];
    const peak=Math.max(red,green,blue), spread=peak-Math.min(red,green,blue);
    // Follow the shadow cast into the aperture. Saturated gold, wood, paint and
    // other solid ornaments stop the fill. The distance cap also protects dark artwork.
    const inset=alpha<248 || (peak<=116 && spread<=38);
    if(!inset)return;
    distance[n]=step;queue[end++]=n;
  }
  while(head<end){
    const n=queue[head++];
    if(distance[n]>depth)continue;
    const step=distance[n]+1;
    const col=n%w;
    if(col>0)extend(n-1,step);
    if(col<w-1)extend(n+1,step);
    if(n>=w)extend(n-w,step);
    if(n+w<distance.length)extend(n+w,step);
  }
  let x0=w,y0=h,x1=0,y1=0;
  for(let i=0;i<distance.length;i++){
    rgba[i*4+3]=distance[i]?255:0;
    if(distance[i]){
      const col=i%w, row=Math.floor(i/w);
      x0=Math.min(x0,col);y0=Math.min(y0,row);x1=Math.max(x1,col+1);y1=Math.max(y1,row+1);
    }
  }
  context.putImageData(image,0,0);
  // Crop the work canvas to the actual opening so padding does not change the photo framing.
  const cropped=makeCanvas();
  cropped.width=x1-x0;cropped.height=y1-y0;
  cropped.getContext('2d').drawImage(stencil,x0,y0,cropped.width,cropped.height,0,0,cropped.width,cropped.height);
  return {...slot,x:(x+x0)/width,y:(y+y0)/height,w:cropped.width/width,h:cropped.height/height,stencil:cropped};
}
