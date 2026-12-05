const paymentField=id=>document.getElementById('payment-'+id);
async function loadPayment(){
  const [id,key,...extra]=location.hash.slice(1).split('.');
  const identifier=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
  if(extra.length||!identifier.test(id)||!identifier.test(key))throw Error('Linkul comenzii este incomplet sau invalid.');
  const response=await fetch('/api/shop/orders/'+id+'/plata',{headers:{'x-avator-order-key':key},cache:'no-store'});
  if(!response.ok)throw Error(response.status===404?'Comanda nu este disponibilă prin acest link.':'Datele de plată sunt momentan indisponibile.');
  const order=await response.json();
  paymentField('reference').textContent='Comanda '+order.reference;
  const messages={
    cancelled:'Această comandă a fost anulată.',
    paid:'Această comandă este achitată integral.',
    proof_received:'Dovada plății a fost primită și urmează să fie verificată.',
    partial:'Comanda este achitată parțial. Confirmă suma rămasă cu AVATOR înainte de transfer.'
  };
  if(Object.hasOwn(messages,order.status)){
    paymentField('status').textContent=messages[order.status];
    return;
  }
  if(!order.iban||!order.holder||!Number.isSafeInteger(order.total)||order.total<=0){
    paymentField('status').textContent='AVATOR îți va comunica suma sau detaliile de plată după confirmarea comenzii.';
    return;
  }
  paymentField('status').textContent='Achită prin transfer folosind datele de mai jos. După achitare, un consultant AVATOR va lua legătura cu tine.';
  paymentField('holder').textContent=order.holder;
  paymentField('iban').textContent=order.iban;
  paymentField('total').textContent=new Intl.NumberFormat('ro-RO',{style:'currency',currency:'RON'}).format(order.total/100);
  paymentField('description').textContent=order.reference;
  paymentField('details').hidden=false;
}
loadPayment().catch(error=>{paymentField('status').textContent=error.message;});
