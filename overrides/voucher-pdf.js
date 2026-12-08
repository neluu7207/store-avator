const giftPdfInk='#101e31';
const giftPdfGold='#997133';
const giftPdfDisplay='"Trebuchet MS", Arial, sans-serif';
const giftPdfSerif='Georgia, serif';
const giftPdfScale=620/210;

function giftPdfPage(){
  const draw=fiscalCanvas();
  const mm=value=>value*giftPdfScale;
  const text=(value,x,y,size=3,{bold=false,width,center=false,font='Arial, sans-serif'}={})=>{
    draw.ctx.textAlign=center?'center':'left';
    draw.text(value,mm(x),mm(y),mm(size),bold,width===undefined?undefined:mm(width),giftPdfInk,font);
    draw.ctx.textAlign='left';
  };
  const block=(value,x,y,width,size=3,{center=false,font='Arial, sans-serif',leading=1.30,indent=0}={})=>{
    const lines=draw.wrap(value,mm(width-indent),mm(size));
    for(const [index,line] of lines.entries()){
      const inset=index===0?indent:0;
      text(line,x+inset,y+index*size*leading,size,{width:width-inset,center,font});
    }
    return lines.length*size*leading;
  };
  return {
    ...draw,text,block,
    fill:(x,y,w,h,color)=>draw.fill(mm(x),mm(y),mm(w),mm(h),color),
    box:(x,y,w,h,color)=>draw.box(mm(x),mm(y),mm(w),mm(h),color),
    line:(x1,y1,x2,y2,color=giftPdfInk)=>{
      const ctx=draw.ctx;
      ctx.strokeStyle=color;
      ctx.beginPath();ctx.moveTo(mm(x1),mm(y1));ctx.lineTo(mm(x2),mm(y2));ctx.stroke();
    },
    logo:(img,x,y,size)=>draw.image(img,mm(x),mm(y),mm(size),mm(size)),
    qr:(img,x,y,size)=>draw.ctx.drawImage(img,mm(x),mm(y),mm(size),mm(size))
  };
}

function giftPdfName(page,center,y,size=3){
  page.text('Buligă',center,y,size,{bold:true,center});
  page.text('Nelu-Remus',center,y+size*1.22,size,{bold:true,center});
}

function giftPdfCard(item,emblem,qr){
  const page=giftPdfPage();
  const x=50,y=22,center=105;
  page.fill(x,y,110,80,'#fffdfa');
  page.box(x,y,110,80,giftPdfInk);
  page.fill(x,y,110,1.1,giftPdfGold);
  page.logo(emblem,86,y+4,10);
  page.text('AVATOR',99,y+5,4.2,{font:giftPdfSerif,bold:true});
  page.text('Personalizăm idei',99,y+10,2.7,{font:giftPdfSerif});
  page.line(x+5,y+16,x+105,y+16,giftPdfGold);

  page.text('Card cadou',80,y+19,6,{center:true,font:giftPdfSerif,width:43});
  page.text(voucherValue(item),128,y+20,4.9,{center:true,font:giftPdfSerif,bold:true,width:43});
  let row=y+27;
  if(item.recipient)row+=page.block('Pentru '+item.recipient,center,row,97,3.3,{center:true,font:giftPdfSerif});
  page.box(center-34,row+0.9,68,6,giftPdfGold);
  page.text(item.code,center,row+2.2,3.5,{center:true,font:'Consolas, monospace',bold:true,width:64});
  page.block(giftScope(item,true),center,row+8.4,98,2.35,{center:true,leading:1.16});

  page.line(x+5,y+55,x+105,y+55,giftPdfGold);
  page.text('Administrator AVATOR',x+5,y+59,2.6,{width:27});
  giftPdfName(page,x+18,y+63,2.8);
  page.line(x+5,y+75,x+31,y+75);
  page.text('Semnătură și ștampilă',x+5,y+76.5,2.3,{width:26});

  let terms=y+58;
  for(const entry of [giftValidity(item),giftUsage(item),'Aplică la „Cod de reducere”.','Magazinul online AVATOR',new URL(giftStoreUrl).host]){
    terms+=page.block(entry,x+35,terms,51,2.45,{leading:1.12});
  }
  page.qr(qr,x+88,y+59,17);
  return page;
}

function giftPdfLetter(item,emblem,qr){
  const page=giftPdfPage();
  page.box(12,12,186,273,giftPdfGold);
  page.fill(12,12,186,1.1,giftPdfGold);
  page.logo(emblem,23,19,14);
  page.text('AVATOR',41,20,5,{bold:true,font:giftPdfSerif});
  page.text('Personalizăm idei',41,27,3,{font:giftPdfSerif});
  page.line(23,36,187,36,giftPdfGold);
  page.text(giftLetterTitle,105,42,7.3,{bold:true,font:giftPdfDisplay,center:true,width:157});

  let y=56;
  for(const paragraph of [giftGreeting(item),...giftLetterIntro]){
    y+=page.block(paragraph,23,y,164,3.7,{font:giftPdfSerif,indent:6})+2.5;
  }
  const lines=giftFacts(item).map(([label,value])=>[label,value,page.wrap(value,128*giftPdfScale,3*giftPdfScale).length]);
  const detailsHeight=4+lines.reduce((height,[,,count])=>height+count*3.6,0);
  page.fill(23,y,164,detailsHeight,'#f0f3f7');
  page.fill(23,y,0.65,detailsHeight,giftPdfGold);
  y+=2;
  for(const [label,value] of lines){
    page.text(label,26,y,3,{bold:true,width:26});
    y+=page.block(value,55,y,128,3,{leading:1.2});
  }
  y+=5;
  page.block(giftInstructions,23,y+1,134,3.4,{font:giftPdfSerif,indent:6});
  page.qr(qr,167,y,20);
  y=Math.max(y+22,154);
  page.text(giftClosing,23,y,3.6,{font:giftPdfSerif});
  page.text('Echipa AVATOR',23,y+5,3.7,{bold:true,font:giftPdfSerif});
  page.text(giftRepresentative,23,y+10,3.5,{font:giftPdfSerif});
  giftPdfName(page,39,y+15,3.2);
  page.line(23,y+32,77,y+32);
  page.text('Semnătură și ștampilă',23,y+34,2.7);

  const x=77,top=200,w=110,h=80,slit=9;
  page.box(x,top,w,h,'#b3a68c');
  page.text('Poziționează aici cardul cadou',x+w/2,top+h/2-2,3.7,{center:true,font:giftPdfSerif});
  page.line(x,top+slit,x+slit,top);
  page.line(x+w-slit,top,x+w,top+slit);
  page.line(x,top+h-slit,x+slit,top+h);
  page.line(x+w-slit,top+h,x+w,top+h-slit);
  return page;
}

async function giftPdfDocument(items){
  const load=async path=>{
    const image=new Image();
    image.src=path;
    await image.decode();
    return image;
  };
  const [emblem,qr]=await Promise.all([load('/assets/shop/emblema.webp'),load('/store-avator-qr.svg')]);
  const pdf=await PDFLib.PDFDocument.create();
  pdf.setTitle('AVATOR · Card cadou și scrisoare');
  pdf.setCreator('AVATOR');
  for(const item of items){
    await addFiscalPdfPage(pdf,giftPdfCard(item,emblem,qr));
    await addFiscalPdfPage(pdf,giftPdfLetter(item,emblem,qr));
  }
  fiscalDownload(await pdf.save(),'application/pdf',items.length===1?'AVATOR-'+items[0].code+'.pdf':'AVATOR-carduri-si-scrisori.pdf');
}
