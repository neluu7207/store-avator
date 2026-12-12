const fiscalMoney = cents => (cents/100).toLocaleString('ro-RO',{minimumFractionDigits:2,maximumFractionDigits:2})+' lei';
const fiscalNumber = doc => doc.number ? doc.series+' '+String(doc.number).padStart(4,'0') : 'CIORNĂ';
const fiscalLine = line => {
  const net=Math.round(line.price*line.quantity);
  const vat=Math.round(net*line.rate/100);
  return {...line,net,vat,gross:net+vat};
};
const fiscalSum = (lines,key) => lines.reduce((sum,line)=>sum+line[key],0);
function fiscalLines(input) {
  const running=new Map();
  return input.map(fiscalLine).map(line=>{
    const prior=running.get(line.rate)||0;
    const next=prior+line.net;
    running.set(line.rate,next);
    const vat=Math.round(next*line.rate/100)-Math.round(prior*line.rate/100);
    return {...line,vat,gross:line.net+vat};
  });
}


function fiscalDownload(data,type,name) {
  const url=URL.createObjectURL(new Blob([data],{type}));
  const link=document.createElement('a');
  link.href=url;
  link.download=name;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}

function fiscalCanvas() {
  const canvas=document.createElement('canvas');
  canvas.width=1860;canvas.height=2631;
  const ctx=canvas.getContext('2d');
  ctx.scale(3,3);
  ctx.fillStyle='white';ctx.fillRect(0,0,620,877);
  ctx.fillStyle='#1f221e';ctx.strokeStyle='#52564d';ctx.lineWidth=.65;ctx.textBaseline='top';
  const text=(value,x,y,size=10,bold=false,max,color='#231e17',family='Arial, sans-serif')=> {
    ctx.fillStyle=color;
    ctx.font=(bold?'bold ':'')+size+'px '+family;
    ctx.fillText(String(value??''),x,y,max);
  };
  const wrap=(value,max,size=10)=>{
    ctx.font=size+'px Arial, sans-serif';
    return String(value??'').split('\n').flatMap(line=>{
      const output=[];let current='';
      for(const token of line.split(/\s+/)) {
        const word=current ? current+' '+token : token;
        if(current&&ctx.measureText(word).width>max){output.push(current);current=token;}
        else current=word;
      }
      return [...output,current];
    });
  };
  const block=(value,x,y,width,size=10,limit=20)=>{
    const lines=wrap(value,width,size);
    lines.slice(0,limit).forEach((line,i)=>text(line+(i===limit-1&&lines.length>limit?'…':''),x,y+i*(size+3),size,false,width));
    return Math.min(lines.length,limit)*(size+3);
  };
  const box=(x,y,w,h,color='#d8ccba')=>{
    ctx.strokeStyle=color;
    ctx.strokeRect(x,y,w,h);
  };
  const fill=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h);};
  const image=(picture,x,y,w,h)=>{
    if(!picture)return;
    const scale=Math.min(w/picture.width,h/picture.height);
    ctx.drawImage(picture,x,y,picture.width*scale,picture.height*scale);
  };
  return {canvas,ctx,text,wrap,block,box,fill,image};
}

const partyAddress = party => [party.address,party.city,party.county,party.postcode,party.country].filter(Boolean).join(', ');
const documentTheme={
  ink:'#231e17',muted:'#625747',gold:'#97662e',line:'#d8ccba',cream:'#f9f4e9',
  panel:'#fbf8f2',stripe:'#fcfaf5',accent:'#e5bf74',white:'#ffffff',red:'#843a31',
  display:'Georgia, serif'
};
const documentDate=value=>value?value.split('-').reverse().join('.'):'—';

function fiscalParty(draw,role,party,x,y,w,compact=false) {
  const {gold,muted,display}=documentTheme;
  draw.text(role.toLocaleUpperCase('ro'),x,y,8,true,w,gold);
  draw.text(party.name||'—',x,y+13,12,true,w,documentTheme.ink,display);
  let next=y+31;
  const ids=[party.cif&&'CIF '+party.cif,party.registration&&'Reg. com. '+party.registration].filter(Boolean).join(' · ');
  const primary=[ids,partyAddress(party)].filter(Boolean);
  for(const entry of primary)next+=draw.block(entry,x,next,w,8,2);
  if(!compact){
    const secondary=[
      [party.iban&&'IBAN '+party.iban,party.bank].filter(Boolean).join(' · '),
      [party.email,party.phone].filter(Boolean).join(' · ')
    ].filter(Boolean);
    for(const entry of secondary)next+=draw.block(entry,x,next,w,8,2);
  } else if(party.email||party.phone){
    draw.text([party.email,party.phone].filter(Boolean).join(' · '),x,next,8,false,w,muted);
    next+=11;
  }
  return next;
}

function fiscalBrand(draw,logo,x,y,width,height,profile) {
  if(logo)draw.image(logo,x,y,width,height);
  else draw.text(profile.name||'AVATOR',x,y+5,15,true,width,documentTheme.gold,documentTheme.display);
}

async function fiscalPicture(id) {
  if(!id)return null;
  const response=await fiscalRequest('/imagine/'+id);
  return createImageBitmap(await response.blob());
}

async function addFiscalPdfPage(pdf,draw) {
  const blob=await new Promise(resolve=>draw.canvas.toBlob(resolve,'image/jpeg',.95));
  if(!blob)throw Error('Pagina PDF nu a putut fi generată.');
  const page=pdf.addPage([595.28,841.89]);
  page.drawImage(await pdf.embedJpg(await blob.arrayBuffer()),{x:0,y:0,width:595.28,height:841.89});
}

async function fiscalReportPdf(kind,{from,to,rows,statusLabel,invoiceStatus}) {
  const pdf=await PDFLib.PDFDocument.create();
  const title=kind==='invoice'?'Registru facturi':'Registru chitanțe';
  const date=value=>value?value.split('-').reverse().join('.'):'—';
  const labels={draft:'Ciornă',issued:'Emis',void:'Anulat'};
  const issued=rows.filter(row=>row.status==='issued');
  const total=issued.reduce((sum,row)=>sum+row.value.amount,0);
  const perPage=21;
  const pages=Math.max(1,Math.ceil(rows.length/perPage));
  const cols=[26,118,184,404,467,594];
  const headings=['Serie / număr','Dată',kind==='invoice'?'Client / CIF / cod reducere':'Client / CIF','Stare','Total'];
  for(let page=0;page<pages;page++){
    const d=fiscalCanvas();
    d.text('AVATOR',26,28,10,true);
    d.text(title,26,49,22,true);
    const period=from||to?'Perioada: '+date(from)+' – '+date(to):'Perioada: toate datele';
    d.text(period+(statusLabel?' · '+statusLabel:''),26,82,11,false,568);
    d.text('Documente: '+rows.length+'   ·   Emise: '+issued.length+'   ·   Total emise: '+fiscalMoney(total),26,103,10,true,568);
    let y=133;
    const rowBox=(at,height)=>{
      for(let i=0;i<cols.length-1;i++)d.box(cols[i],at,cols[i+1]-cols[i],height);
    };
    rowBox(y,22);
    headings.forEach((head,i)=>d.text(head,cols[i]+5,y+5,9,true));
    y+=22;
    for(const row of rows.slice(page*perPage,(page+1)*perPage)){
      rowBox(y,30);
      d.text(fiscalNumber(row),cols[0]+5,y+5,8,true,84);
      d.text(date(row.date),cols[1]+5,y+5,8,false,58);
      d.text(row.value.buyer.name,cols[2]+5,y+5,9,false,211);
      const detail=[row.value.buyer.cif&&'CIF: '+row.value.buyer.cif,row.value.discount?.code&&'Cod: '+row.value.discount.code].filter(Boolean).join(' · ');
      if(detail)d.text(detail,cols[2]+5,y+17,8,false,211);
      d.text(labels[row.status],cols[3]+5,y+5,8,false,55);
      d.text(fiscalMoney(row.value.amount),cols[4]+5,y+5,9,true,118);
      y+=30;
    }
    if(!rows.length)d.text('Nu există documente în perioada selectată.',26,y+12,10);
    d.text('Pagina '+(page+1)+' / '+pages,26,824,8);
    await addFiscalPdfPage(pdf,d);
  }
  fiscalDownload(await pdf.save(),'application/pdf','Raport-'+(kind==='invoice'?'facturi':'chitante')+(invoiceStatus?'-'+invoiceStatus:'')+'-'+(from||'inceput')+'-'+(to||'prezent')+'.pdf');
}

async function fiscalPdf(doc,order,attachment=false) {
  const value=doc.value, profile=value.profile||{};
  const notes=[doc.kind==='invoice'&&value.noteReference?'Notă de comandă '+value.noteReference:'',value.notes].filter(Boolean).join(' · ');
  const logo=doc.kind==='order'
    ? await createImageBitmap(await (await fetch('/assets/shop/emblema.webp')).blob())
    : await fiscalPicture(profile.logo);
  const signed=['invoice','receipt','order-note','order'].includes(doc.kind);
  const stamp=signed&&profile.stampStyle?.enabled!==false?await fiscalPicture(profile.stamp):null;
  const signature=signed&&profile.signatureStyle?.enabled!==false?await fiscalPicture(profile.signature):null;
  function drawSeal(d,cx,cy,height){
    const layer=(picture,style,maxHeight)=>{
      if(!picture)return;
      const scale=Math.min((style?.width||140)/picture.width,maxHeight/picture.height);
      const w=picture.width*scale,h=picture.height*scale;
      d.ctx.drawImage(picture,cx-w/2,cy-h/2,w,h);
    };
    d.ctx.save();
    // Keep the stamp visible even if the signature PNG has a white background.
    d.ctx.globalCompositeOperation='multiply';
    layer(stamp,profile.stampStyle,height);
    layer(signature,profile.signatureStyle,stamp?height*.72:height);
    d.ctx.restore();
  }
  const pdf=await PDFLib.PDFDocument.create();
  const add=draw=>addFiscalPdfPage(pdf,draw);
  const theme=documentTheme;
  const status=[doc.status==='void'?'ANULAT':doc.status==='draft'?'CIORNĂ':'',value.testInvoice?'SIMULARE':''].filter(Boolean).join(' · ');
  try {
    if(doc.kind==='receipt'){
      const d=fiscalCanvas();
      for(const [top,copy] of [[30,'Exemplar client'],[453,'Exemplar gestiune']]){
        const left=34, width=552, inner=48;
        d.box(left,top,width,381,theme.line);
        d.fill(left,top,width,5,theme.accent);
        d.fill(left+1,top+5,width-2,76,theme.cream);
        d.text(copy.toLocaleUpperCase('ro'),inner,top+15,8,true,220,theme.gold);
        d.text('CHITANȚĂ',inner,top+29,25,true,240,theme.ink,theme.display);
        if(value.discount?.code)d.text('Cod reducere: '+value.discount.code+' · '+fiscalMoney(value.discount.amount),49,123,8,true,350,theme.ink);
        if(status)d.text(status,inner,top+59,8,true,180,theme.red);
        fiscalBrand(d,logo,395,top+17,160,40,profile);
        d.text(fiscalNumber(doc)+'  ·  '+documentDate(doc.date),395,top+61,9,true,171,theme.muted);
        d.fill(inner,top+96,243,103,theme.panel);
        d.fill(307,top+96,265,103,theme.panel);
        fiscalParty(d,'Furnizor',profile,inner+11,top+106,219,true);
        fiscalParty(d,'Am primit de la',value.buyer,318,top+106,241,true);
        d.fill(inner,top+212,524,1,theme.line);
        d.text('REPREZENTÂND',inner,top+225,8,true,330,theme.gold);
        d.block(value.reason||'—',inner,top+241,310,10,5);
        d.fill(378,top+223,194,61,theme.cream);
        d.text('SUMA ÎNCASATĂ',390,top+232,8,true,169,theme.gold);
        d.text(fiscalMoney(value.amount),390,top+248,19,true,170,theme.ink,theme.display);
        if(value.words)d.block('În litere: '+value.words,inner,top+310,314,8,3);
        d.fill(378,top+293,194,1,theme.line);
        d.text('Casier: '+(profile.cashier||'________________'),390,top+352,8,false,170,theme.muted);
        drawSeal(d,475,top+324,54);
      }
      d.ctx.strokeStyle=theme.gold;d.ctx.setLineDash([6,4]);d.ctx.beginPath();
      d.ctx.moveTo(34,432);d.ctx.lineTo(586,432);d.ctx.stroke();
      await add(d);
    } else {
      const lines=fiscalLines(value.lines);
      const note=doc.kind==='order'||doc.kind==='confirmation'||doc.kind==='order-note';
      const heading=doc.kind==='confirmation'?'Confirmare comandă':note?'Notă de comandă':'Factură';
      const rowsPerPage=signed&&(signature||stamp)?8:10;
      let sheet=0;
      do {
        const d=fiscalCanvas(), rows=lines.slice(sheet*rowsPerPage,(sheet+1)*rowsPerPage);
        const last=(sheet+1)*rowsPerPage>=lines.length;
        d.fill(34,31,552,6,theme.accent);
        d.fill(34,37,552,91,theme.cream);
        d.text(note?'DOCUMENT DE COMANDĂ':'DOCUMENT FISCAL',49,48,8,true,275,theme.gold);
        d.text(heading,48,64,32,true,315,theme.ink,theme.display);
        d.text((note?doc.reference:fiscalNumber(doc))+'  ·  '+documentDate(doc.date),49,105,10,true,280,theme.muted);
        if(doc.kind==='order'){
          d.image(logo,501,43,76,76);
          d.text('AVATOR',400,62,18,true,96,theme.gold,theme.display);
          d.text('Personalizăm idei',400,86,8,false,96,theme.muted);
        }else fiscalBrand(d,logo,407,50,157,39,profile);
        if(value.due)d.text('Scadență: '+documentDate(value.due),407,105,9,false,157,theme.muted);
        if(status)d.text(status,344,105,8,true,58,theme.red);
        const sellerX=47,buyerX=332,partTop=148;
        d.fill(34,141,269,133,theme.panel);
        d.fill(319,141,267,133,theme.panel);
        const supplierEnd=fiscalParty(d,'Furnizor',profile,sellerX,partTop+4,242);
        const buyerEnd=fiscalParty(d,'Client',value.buyer,buyerX,partTop+4,240);
        const top=Math.max(291,supplierEnd+12,buyerEnd+12);
        const columns=[34,62,256,316,403,489,586];
        const heads=['Nr.','Produs / serviciu','Cant. / UM','Preț unitar','TVA','Valoare'];
        d.fill(34,top,552,25,theme.cream);
        d.fill(34,top+24,552,1,theme.accent);
        heads.forEach((head,i)=>d.text(head,columns[i]+5,top+7,9,true,columns[i+1]-columns[i]-9,theme.gold));
        let y=top+25;
        rows.forEach((line,i)=>{
          const height=32;
          if(i%2===0)d.fill(34,y,552,height,theme.stripe);
          d.fill(34,y+height-1,552,.5,theme.line);
          d.text(sheet*rowsPerPage+i+1,39,y+6,9,false,18,theme.muted);
          d.block(line.title,67,y+5,180,8,2);
          d.text(line.quantity+' '+line.unit,261,y+6,8,false,51);
          d.text(line.unknown?'De confirmat':fiscalMoney(line.price),321,y+6,9,false,78);
          d.text(note&&doc.kind!=='order-note'?'—':line.rate+'% · '+fiscalMoney(line.vat),408,y+6,8,false,76);
          d.text(line.unknown?'De confirmat':fiscalMoney(line.gross),494,y+6,9,true,85);
          y+=height;
        });
        if(last){
          if(notes){
            d.text('MENȚIUNI',34,y+14,8,true,320,theme.gold);
            d.block(notes,34,y+28,325,8,6);
          }
          const totalsTop=Math.min(712,y+24);
          d.fill(369,totalsTop,217,88,theme.cream);
          d.text('Bază',381,totalsTop+10,9,false,80,theme.muted);
          d.text(fiscalMoney(fiscalSum(lines,'net')),462,totalsTop+10,9,true,111);
          if(!note||doc.kind==='order-note'){
            d.text('TVA',381,totalsTop+25,9,false,80,theme.muted);
            d.text(fiscalMoney(fiscalSum(lines,'vat')),462,totalsTop+25,9,true,111);
          }
          if(signature||stamp){
            const position=(stamp?profile.stampStyle:profile.signatureStyle)?.position||'left';
            const cx={left:112,center:310,right:508}[position]||112;
            const top=Math.max(y+(notes?102:24),position==='left'?0:totalsTop+95);
            const height=Math.min(88,810-top);
            drawSeal(d,cx,top+height/2,height);
            const label=signature&&stamp?'Semnătură și ștampilă':signature?'Semnătură':'Ștampilă';
            d.ctx.save();
            d.ctx.textAlign='center';
            d.text(label,cx,top+height+3,8,false,150,theme.muted);
            d.ctx.restore();
          }
          d.fill(380,totalsTop+40,194,1,theme.accent);
          d.text('TOTAL',381,totalsTop+52,8,true,54,theme.gold);
          d.text(order?.total===null?'De confirmat':fiscalMoney(value.amount),434,totalsTop+49,16,true,140,theme.ink,theme.display);
        }
        d.fill(34,829,552,1,theme.line);
        d.text(profile.name||'AVATOR',34,837,8,false,240,theme.muted);
        d.text('Pagina '+(sheet+1)+' / '+Math.max(1,Math.ceil(lines.length/rowsPerPage)),504,837,8,false,82,theme.muted);
        await add(d);
        sheet++;
      }while(sheet*rowsPerPage<lines.length);
    }
  } finally { logo?.close();stamp?.close();signature?.close(); }
  const bytes=await pdf.save(), name=(doc.reference||doc.kind+'-'+fiscalNumber(doc).replaceAll(' ','-'))+'.pdf';
  if(attachment)return {bytes,name};
  fiscalDownload(bytes,'application/pdf',name);
}

function orderDocumentLines(order,includeDiscount=true) {
  const lines=order.data.items.map(line=>{
    const unit=Math.round((line.subtotal??0)/line.quantity);
    const quantity=line.quantity;
    return {code:line.originalCode||line.code,title:line.title+(line.subtotal!==null&&unit*quantity!==line.subtotal?' · '+quantity+' buc.':''),quantity:line.subtotal!==null&&unit*quantity!==line.subtotal?1:quantity,
      unit:'buc',price:line.subtotal===null?null:unit*quantity!==line.subtotal?line.subtotal:unit,rate:0,unknown:line.subtotal===null};
  });
  const extras=[['Împachetare',order.data.packaging?.fee],['Transport',order.data.shipping],[order.data.discountCode?'Reducere · '+order.data.discountCode:'Reducere',includeDiscount?-(order.data.discount||0):0]];
  for(const [title,price] of extras)if(price)lines.push({title,quantity:1,unit:'serviciu',price,rate:0});
  return lines;
}
function orderNoteDocument(order){
  const contact=order.data.contact;
  return {kind:'order',reference:order.noteReference||order.reference,date:(order.note_issued_at||order.created_at).slice(0,10),value:{
    profile:{...order.profile},buyer:{name:contact.name,address:contact.address,city:contact.city,county:contact.county,postcode:contact.postcode,country:'RO'},
    amount:order.total,lines:orderDocumentLines(order),
    notes:['Comandă '+order.reference,order.data.demo?'Comandă de simulare':'',contact.email,contact.phone,contact.notes].filter(Boolean).join(' · ')
  }};
}

function fiscalXml(doc) {
  const {profile,buyer,due,discount}=doc.value;
  const notes=[doc.value.notes,discount?.code?'Cod de reducere: '+discount.code:''].filter(Boolean).join(' · ');
  const lines=fiscalLines(doc.value.lines);
  if (!lines.length || !profile.cif || !buyer.country || !profile.country || !lines.some(line=>line.price>=0) || doc.value.amount<0) {
    throw Error('Exportul XML acceptă facturi obișnuite cu total pozitiv sau zero. Verifică datele și folosește un document de corecție pentru totaluri negative.');
  }
  const taxable=lines.some(line=>line.rate>0);
  if (taxable && (lines.some(line=>!line.rate) || !/^RO\d+$/i.test(profile.cif))) {
    throw Error('Pentru XML cu TVA, completează codul de TVA RO și cotele pozitive. Exportul nu acoperă regimuri TVA mixte sau speciale.');
  }
  if (!taxable && /^RO\d+$/i.test(profile.cif)) throw Error('Pentru o firmă înregistrată în scopuri de TVA, exportul cere cote TVA pozitive.');
  const escape = value => String(value??'').replace(/[<>&"']/g,char=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[char]));
  const tag=(name,value)=>'<cbc:'+name+'>'+escape(value)+'</cbc:'+name+'>';
  const amount=(name,cents)=>'<cbc:'+name+' currencyID="RON">'+(cents/100).toFixed(2)+'</cbc:'+name+'>';
  const county=party=>{
    const normalized=party.county.toUpperCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
    const codes={'BUCURESTI':'B','MEHEDINTI':'MH','DOLJ':'DJ','GORJ':'GJ','OLT':'OT','VALCEA':'VL','ILFOV':'IF','TIMIS':'TM','CLUJ':'CJ','IASI':'IS','SIBIU':'SB','BRASOV':'BV','CONSTANTA':'CT'};
    return party.country==='RO' ? (normalized.startsWith('RO-')?normalized:'RO-'+(codes[normalized]||normalized)) : party.county;
  };
  for (const party of [profile,buyer]) {
    if(party.country==='RO' && !/^RO-[A-Z]{1,2}$/.test(county(party))) throw Error('Introdu codul județului pentru XML, de exemplu RO-MH sau RO-DJ.');
  }
  const party=(entity,supplier)=>'<cac:Party><cac:PostalAddress>'+
    tag('StreetName',entity.address)+tag('CityName',entity.city)+
    (entity.postcode?tag('PostalZone',entity.postcode):'')+tag('CountrySubentity',county(entity))+
    '<cac:Country>'+tag('IdentificationCode',entity.country)+'</cac:Country></cac:PostalAddress>'+
    (supplier&&taxable?'<cac:PartyTaxScheme>'+tag('CompanyID',entity.cif)+'<cac:TaxScheme>'+tag('ID','VAT')+'</cac:TaxScheme></cac:PartyTaxScheme>':'')+
    '<cac:PartyLegalEntity>'+tag('RegistrationName',entity.name)+tag('CompanyID',entity.cif.replace(/^RO/i,'')||'0000000000000')+'</cac:PartyLegalEntity></cac:Party>';
  const taxCategory=(line,sub=false)=>tag('ID',line.rate?'S':'O')+(line.rate?tag('Percent',line.rate):sub?tag('TaxExemptionReason','Nu face obiectul TVA'):'')+
    '<cac:TaxScheme>'+tag('ID','VAT')+'</cac:TaxScheme>';
  const categories=[...new Set(lines.map(line=>line.rate))];
  const net=fiscalSum(lines,'net'),vat=fiscalSum(lines,'vat'),gross=net+vat;
  const tax=categories.map(rate=>{
    const matching=lines.filter(line=>line.rate===rate);
    return '<cac:TaxSubtotal>'+amount('TaxableAmount',fiscalSum(matching,'net'))+amount('TaxAmount',fiscalSum(matching,'vat'))+
      '<cac:TaxCategory>'+taxCategory({rate},true)+'</cac:TaxCategory></cac:TaxSubtotal>';
  }).join('');
  const units={buc:'H87',ore:'HUR',ora:'HUR',kg:'KGM',set:'SET',serviciu:'E48'};
  const normal=lines.filter(line=>line.price>=0);
  const discounts=lines.filter(line=>line.price<0);
  if(categories.some(rate=>fiscalSum(lines.filter(line=>line.rate===rate),'net')<0)) {
    throw Error('Reducerile depășesc baza de calcul a unei cote TVA.');
  }
  const allowances=discounts.map(line=>'<cac:AllowanceCharge>'+tag('ChargeIndicator','false')+
    tag('AllowanceChargeReason',line.title)+amount('Amount',-line.net)+
    '<cac:TaxCategory>'+taxCategory(line)+'</cac:TaxCategory></cac:AllowanceCharge>').join('');
  const xmlLines=normal.map((line,i)=>'<cac:InvoiceLine>'+tag('ID',i+1)+
    '<cbc:InvoicedQuantity unitCode="'+(units[line.unit.toLowerCase()]||'C62')+'">'+line.quantity+'</cbc:InvoicedQuantity>'+
    amount('LineExtensionAmount',line.net)+'<cac:Item>'+tag('Name',line.title)+
    '<cac:ClassifiedTaxCategory>'+taxCategory(line)+'</cac:ClassifiedTaxCategory></cac:Item><cac:Price>'+
    amount('PriceAmount',line.price)+'</cac:Price></cac:InvoiceLine>').join('');
  const xml='<?xml version="1.0" encoding="UTF-8"?>\n'+
    '<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">'+
    tag('CustomizationID','urn:cen.eu:en16931:2017#compliant#urn:efactura.mfinante.ro:CIUS-RO:1.0.1')+
    tag('ID',fiscalNumber(doc))+tag('IssueDate',doc.date)+tag('DueDate',due||doc.date)+tag('InvoiceTypeCode','380')+
    (notes?tag('Note',notes):'')+tag('DocumentCurrencyCode','RON')+
    '<cac:AccountingSupplierParty>'+party(profile,true)+'</cac:AccountingSupplierParty>'+
    '<cac:AccountingCustomerParty>'+party(buyer,false)+'</cac:AccountingCustomerParty>'+
    (profile.iban?'<cac:PaymentMeans>'+tag('PaymentMeansCode','30')+'<cac:PayeeFinancialAccount>'+tag('ID',profile.iban)+'</cac:PayeeFinancialAccount></cac:PaymentMeans>':'')+
    allowances+'<cac:TaxTotal>'+amount('TaxAmount',vat)+tax+'</cac:TaxTotal><cac:LegalMonetaryTotal>'+
    amount('LineExtensionAmount',fiscalSum(normal,'net'))+amount('TaxExclusiveAmount',net)+amount('TaxInclusiveAmount',gross)+
    (discounts.length?amount('AllowanceTotalAmount',-fiscalSum(discounts,'net')):'')+amount('PayableAmount',gross)+
    '</cac:LegalMonetaryTotal>'+xmlLines+'</Invoice>';
  fiscalDownload(xml,'application/xml','Factura-'+fiscalNumber(doc).replaceAll(' ','-')+'.xml');
}
