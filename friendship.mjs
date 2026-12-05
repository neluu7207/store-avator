const collections = [
  {
    size:[150,100],category:'15 × 10 cm',price:3000,
    designs:[
      ['Prietenie de poveste','portrait','rose'],['Zâmbete în doi','duo','honey'],
      ['Împreună în orice anotimp','triptych','sage'],['O zi cu gașca','four','berry'],
      ['Râsete până târziu','film','midnight'],['Două cafele, o poveste','duo','latte'],
      ['Întâlniri care contează','feature','lavender'],['La bine și la greu','portrait','ink'],
      ['Amintiri de neuitat','postcards','navy'],['Dincolo de distanță','feature','sky'],
      ['Prieteni din copilărie','four','honey'],['O vară cu prietenii','triptych','coral'],
      ['Echipa mea preferată','film','sage'],['În aceeași fotografie','duo','rose'],
      ['O prietenie înflorită','heart','lavender'],['Micile noastre aventuri','postcards','latte'],
      ['Cu voi, oriunde','panorama','sky'],['Prietenia are culoare','feature','coral'],
      ['Între noi fie vorba','heart','berry'],['O clipă numai a noastră','panorama','ink']
    ]
  },
  {
    size:[210,297],category:'A4',price:6000,
    designs:[
      ['Albumul prieteniei','six','latte'],['Capitole din gașca noastră','gallery','sage'],
      ['Când ne-am cunoscut','portrait','rose'],['Ani de prietenie','feature','ink'],
      ['La aceeași masă','four','honey'],['Vacanțe cu gașca','postcards','sky'],
      ['Scrisoare către prietena mea','heart','lavender'],['Cei care mi-au rămas aproape','duo','navy'],
      ['Oameni pe care îi numesc acasă','gallery','latte'],['Prietenie fără grabă','triptych','sage'],
      ['Seri de povestit','film','midnight'],['O constelație de amintiri','six','midnight'],
      ['Bucurii împărțite','four','coral'],['Cei mai buni complici','postcards','berry'],
      ['Din nou, toți împreună','panorama','ink']
    ]
  },
  {
    size:[180,130],category:'18 × 13 cm',price:4000,
    designs:[
      ['În ritmul nostru','film','navy'],['Cu tine râd mai mult','duo','coral'],
      ['Prieteni pentru o viață','feature','ink'],['Bilet spre amintiri','postcards','latte'],
      ['Voi sunteți gașca mea','six','berry'],['Prietene de suflet','heart','rose'],
      ['Povești de duminică','four','lavender'],['Împreună pe drum','panorama','sky'],
      ['Colegii care au devenit prieteni','gallery','sage'],['Momente de aur','triptych','honey'],
      ['Un toast pentru noi','feature','midnight'],['Primele noastre poze','four','latte'],
      ['Aproape, de oriunde','duo','navy'],['Zile care au rămas cu noi','postcards','coral'],
      ['Tot noi, peste ani','portrait','sage']
    ]
  }
];
const layouts={
  portrait:[[.215,.235,.57,.60]],
  panorama:[[.085,.27,.83,.50]],
  heart:[[.23,.23,.54,.60,'heart']],
  duo:[[.095,.27,.385,.53],[.52,.27,.385,.53]],
  triptych:[[.07,.27,.26,.52],[.37,.225,.26,.61],[.67,.27,.26,.52]],
  feature:[[.085,.24,.50,.60],[.62,.24,.295,.28],[.62,.56,.295,.28]],
  four:[[.115,.225,.365,.285],[.52,.225,.365,.285],[.115,.55,.365,.285],[.52,.55,.365,.285]],
  film:[[.075,.28,.26,.46],[.37,.28,.26,.46],[.665,.28,.26,.46]],
  postcards:[[.075,.255,.38,.48],[.485,.22,.415,.265],[.485,.525,.415,.275]],
  gallery:[[.075,.225,.85,.31],[.075,.575,.26,.26],[.37,.575,.26,.26],[.665,.575,.26,.26]],
  six:[[.08,.23,.25,.28],[.375,.23,.25,.28],[.67,.23,.25,.28],[.08,.55,.25,.28],[.375,.55,.25,.28],[.67,.55,.25,.28]]
};
export const friendshipProducts=[];
export const friendshipModels={};
let number=301;
for(const {size,category,price,designs} of collections){
  for(const [title,layout,palette] of designs){
    const code='AVT-'+number++;
    const slots=layouts[layout].map(([x,y,w,h,shape='round'])=>({x,y,w,h,shape}));
    friendshipProducts.push({
      code,title,category,price,tariff:(price/100)+' lei',image:'',
      detail:slots.length===1?'Colaj de prietenie · 1 fotografie.':'Colaj de prietenie · până la '+slots.length+' fotografii.',
      collage:true,digital:false,appointment:false,collection:'Prietenie'
    });
    friendshipModels[code]={title,size,slots,friendship:true,palette,layout,variant:number};
  }
}
