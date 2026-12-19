const partnerReference=doc=>doc.number?doc.series+'-'+String(doc.number).padStart(4,'0'):'CIORNĂ';
const partnerDate=value=>value?value.split('-').reverse().join('.'):'—';

function partnerClauses(terms) {
  const {pfa,partner}=terms;
  const revised=terms.version!==1;
  const party=(entity)=>[entity.name,entity.address,entity.cif?'CIF / identificator: '+entity.cif:'',
    entity.registration?'Registru: '+entity.registration:'',entity.representative?'Reprezentant / titular: '+entity.representative:'',
    entity.email?'E-mail: '+entity.email:'',entity.iban?'IBAN: '+entity.iban:''].filter(Boolean).join(' · ');
  return [
    ['Art. 1. Părțile și temeiul contractului',party(pfa)+', denumit în continuare Beneficiar, și '+party(partner)+
      ', denumit în continuare Promotor, încheie acest contract în temeiul art. 1.169, art. 1.170 și art. 1.270 din Codul civil, privind libertatea contractuală, buna-credință și forța obligatorie a contractului.'],
    ['Art. 2. Obiectul colaborării',revised
      ? 'Promotorul se obligă să desfășoare activități de promovare online a afacerii, produselor și serviciilor AVATOR și să comunice codul individual '+partner.code+' în materialele aprobate. Beneficiarul îi acordă, pe durata contractului, dreptul neexclusiv de a promova AVATOR online și de a folosi denumirea, logo-ul și materialele aprobate, exclusiv în scopul acestei colaborări și cu respectarea art. 5. Promotorul nu încasează prețuri și nu reprezintă Beneficiarul fără mandat distinct.'+
        (terms.channels?' Canale și campanii convenite: '+terms.channels:'')
      : 'Promotorul promovează produsele și serviciile Beneficiarului și comunică publicului codul individual '+partner.code+
      '. Codul identifică comenzile atribuite în magazin. Promotorul nu încasează prețul de la clienți și nu reprezintă Beneficiarul fără mandat distinct.'+
      (terms.channels?' Canale și campanii convenite: '+terms.channels:'')],
    ['Art. 3. Durata','Colaborarea începe la '+partnerDate(terms.start)+(terms.end?' și se încheie la '+partnerDate(terms.end):' și are durată nedeterminată')+
      '. Modificările se consemnează în scris, prin acordul părților.'],
    ['Art. 4. Comisionul și decontarea','Promotorul primește un comision brut de '+partner.rate+
      '% din baza încasată pentru comenzile atribuite codului său. Baza este subtotalul produselor și serviciilor din comandă după reduceri, fără livrare și împachetarea adăugată la finalizare. Comenzile de simulare, neîncasate, anulate sau restituite se exclud. Încasările parțiale și retururile parțiale se reflectă în baza de calcul confirmată. Beneficiarul verifică încasările și comunică situația lunară. Plata se face în '+terms.paymentDays+
      ' zile calendaristice de la confirmarea situației și, dacă este cazul, de la primirea documentului fiscal sau justificativ aplicabil. Părțile aplică obligațiile fiscale care le revin.'],
    [revised?'Art. 5. Obligațiile de promovare și aprobarea prealabilă':'Art. 5. Obligațiile de promovare',revised
      ? 'Înaintea oricărei publicări ori distribuiri publice referitoare la AVATOR, Promotorul transmite Beneficiarului, în forma finală, textul, imaginile, materialul audio-video, linkurile, descrierea și canalul de publicare. Regula se aplică inclusiv postărilor, story-urilor, clipurilor, transmisiunilor în direct, reclamelor plătite și republicărilor. Promotorul poate publica numai după ce primește confirmarea expresă, în scris, a Beneficiarului, prin e-mail sau mesaj care poate fi păstrat. Tăcerea nu constituie aprobare. Orice modificare sau republicare cere o nouă aprobare. Promotorul marchează vizibil caracterul comercial al conținutului și elimină ori corectează materialul la solicitarea Beneficiarului.'
      : 'Promotorul identifică vizibil caracterul comercial al publicărilor, folosește materiale autorizate și evită afirmațiile neverificabile, practicile înșelătoare, mesajele nesolicitate și distribuirea abuzivă a codului. Beneficiarul comunică regulile campaniei, prețurile și limitele ofertelor.'],
    [revised?'Art. 6. Confidențialitate și protecția informațiilor':'Art. 6. Marcă, confidențialitate și date',revised
      ? 'Promotorul păstrează confidențiale toate discuțiile și informațiile nepublice cunoscute în legătură cu negocierea sau executarea contractului, indiferent de formă sau de suport. Sunt incluse conversațiile, mesajele, e-mailurile, documentele, termenii colaborării, comisioanele, rezultatele, materialele nepublicate, planurile, datele clienților și informațiile despre organizarea afacerii. Promotorul le folosește exclusiv pentru această colaborare și nu le divulgă, transmite, reproduce sau publică fără acordul scris prealabil al Beneficiarului. Obligația se aplică pe durata contractului și timp de 3 (trei) ani de la încetarea lui, indiferent de motiv. Sunt exceptate materialele aprobate expres pentru publicare, strict în limitele aprobării, informațiile devenite publice fără încălcarea contractului și dezvăluirile impuse de lege sau necesare exercitării unui drept, în măsura strict necesară. La încetare sau la cerere, Promotorul restituie ori șterge copiile informațiilor, cu excepția celor a căror păstrare este cerută de lege.'
      : 'Elementele de marcă se utilizează în limitele colaborării. Părțile păstrează confidențiale informațiile comerciale nepublice și folosesc datele personale numai în măsura necesară executării contractului și îndeplinirii obligațiilor legale.'],
    ['Art. 7. Încetarea și litigiile','Contractul încetează la termen, prin acord sau în cazurile prevăzute de lege. Pentru o durată nedeterminată, oricare parte îl poate denunța prin notificare scrisă cu un preaviz de 15 zile calendaristice. Încetarea nu stinge comisioanele deja datorate pentru comenzi eligibile. Divergențele se discută amiabil, iar în lipsa acordului se soluționează de instanțele competente potrivit legii.'],
    ...(terms.obligations?[['Art. 8. Condiții convenite',terms.obligations]]:[])
  ];
}

async function drawPartnerContract(doc) {
  const t=doc.value,p=t.pfa,profile=typeof getPartnerProfile==='function'?await getPartnerProfile():p;
  const header=await fiscalPicture(profile.header||p.header);
  const stamp=t.stamp?await fiscalPicture(p.stamp):null,signature=await fiscalPicture(t.signature);
  const pages=[],serif='Georgia, "Times New Roman", serif',ink='#192d38',gold='#855b26';
  let d,y;
  const start=()=>{d=fiscalCanvas();pages.push(d);y=44;};
  const aligned=(text,x,top,size,align,color=ink)=>{
    d.ctx.save();d.ctx.textAlign=align;d.text(text,x,top,size,true,530,color,serif);d.ctx.restore();
  };
  try{
    start();
    if(header){
      const w=Math.min(620,250*header.width/header.height),h=w*header.height/header.width;
      d.ctx.drawImage(header,(620-w)/2,0,w,h);y=h+17;
    }else{aligned(p.name||'AVATOR',310,y,19,'center',gold);y+=36;}
    aligned('CONTRACT DE PROMOVARE',310,y,23,'center');y+=36;
    d.copyTop=y;
    aligned((doc.number?'Seria '+doc.series+'    Nr. '+String(doc.number).padStart(4,'0'):'CIORNĂ')+'    Data '+partnerDate(t.date),575,y,11,'right');y+=23;
    d.fill(45,y,530,1,gold);y+=28;
    for(const [title,body] of partnerClauses(t)){
      d.ctx.font='12px '+serif;
      const lines=[];let line='';
      for(const word of body.split(/\s+/)){
        const candidate=line?line+' '+word:word;
        if(line&&d.ctx.measureText(candidate).width>(lines.length?530:505)){lines.push(line);line=word;}
        else line=candidate;
      }
      if(line)lines.push(line);
      const required=25+lines.length*16;
      if(y+57>805||(required<755&&y+required>805))start();
      d.text(title,70,y,14,true,505,ink,serif);y+=23;
      lines.forEach((text,i)=>{
        if(y+15>805)start();
        d.text(text,i?45:70,y,12,false,i?530:505,'#192126',serif);y+=16;
      });
      y+=14;
    }
    if(y>630)start();
    y=630;
    d.fill(45,y,530,1,gold);
    for(const [x,role,name,img] of [[45,'BENEFICIAR',p.representative||p.name,stamp],[338,'PROMOTOR',t.partner.representative||t.partner.name,signature]]){
      d.text(role,x,y+12,10,true,235,gold);
      d.text(name,x,y+30,12,true,235,ink,serif);
      d.image(img,x,y+47,230,41);d.fill(x,y+91,235,.7,ink);
      d.text('Semnătură '+role.toLowerCase(),x,y+96,9,false,230,ink);
    }
    d.text('Am primit un exemplar.',338,y+119,12,true,234,ink,serif);
    d.fill(338,y+165,235,.7,ink);d.text('Semnătura promotorului pentru primire',338,y+169,9,false,235,ink);
    pages.forEach((page,i)=>{
      page.fill(45,830,530,.7,gold);
      page.text('Contract de promovare',45,839,10,false,350,ink,serif);
      page.text('Pagina '+(i+1)+' / '+pages.length,510,839,10,false,65,ink,serif);
    });
    return pages;
  }finally{header?.close();stamp?.close();signature?.close();}
}
async function exportPartnerContract(doc,printWindow){
  const pages=await drawPartnerContract(doc);
  const pdf=printWindow?null:await PDFLib.PDFDocument.create(),sheet=printWindow?.document;
  const images=[];
  if(sheet){
    sheet.title='Contract '+partnerReference(doc);
    const css=sheet.createElement('style');css.textContent='@page{size:A4;margin:0}body{margin:0}img{display:block;width:210mm;height:297mm;break-after:page}img:last-child{break-after:auto}';
    sheet.head.append(css);
  }
  for(const copy of ['Exemplarul 1 · Beneficiar AVATOR','Exemplarul 2 · Promotor']){
    for(const [i,page] of pages.entries()){
      if(i===0){
        page.fill(44,page.copyTop-1,240,20,'#ffffff');
        page.text(copy,45,page.copyTop,10,true,235,'#855b26', 'Georgia, serif');
      }
      if(i===pages.length-1){
        page.fill(44,739,282,41,'#ffffff');
        page.text(copy,45,752,10,true,275,'#855b26');
      }
      if(sheet){
        const img=sheet.createElement('img');img.src=page.canvas.toDataURL('image/jpeg',.97);sheet.body.append(img);images.push(img.decode());
      }else await addFiscalPdfPage(pdf,page);
    }
  }
  if(sheet){await Promise.all(images);printWindow.focus();printWindow.print();}
  else fiscalDownload(await pdf.save(),'application/pdf','Contract-'+partnerReference(doc)+'-2-exemplare.pdf');
}
