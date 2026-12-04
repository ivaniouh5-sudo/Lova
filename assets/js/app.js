'use strict';
// Configure apenas com o número comercial real (DDI + DDD + número).
const STORE_WHATSAPP = '';
const products = [
 {id:'bed',name:'Caminha Nuvem',desc:'Um cantinho aconchegante para as sonecas.',price:12990,species:['dog','cat'],color:'#f6d9c9',art:'bed'},
 {id:'bowl',name:'Comedouro Alegria',desc:'Uma dose de cor na hora da refeição.',price:4990,species:['dog','cat'],color:'#dceac2',art:'bowl'},
 {id:'toy',name:'Brinquedo Mordidinha',desc:'Para momentos de diversão e companhia.',price:3490,species:['dog'],color:'#f8e5ad',art:'bone'},
 {id:'collar',name:'Coleira Passeio Feliz',desc:'Estilo para as aventuras do dia a dia.',price:5990,species:['dog'],color:'#dbe6ed',art:'collar'},
 {id:'cattoy',name:'Brinquedo Gatinho Curioso',desc:'Um convite para brincar e explorar.',price:2990,species:['cat'],color:'#eadcf4',art:'mouse'},
 {id:'brush',name:'Escova Carinho',desc:'Um momento de cuidado e conexão.',price:3990,species:['dog','cat'],color:'#f6daca',art:'brush'}
];
const $=id=>document.getElementById(id);
const money=cents=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(cents/100);
const drawings={
 bed:'<ellipse cx="100" cy="111" rx="77" ry="31" fill="#a9563c"/><ellipse cx="100" cy="89" rx="77" ry="36" fill="#e78d66"/><ellipse cx="100" cy="91" rx="54" ry="22" fill="#fff0d7"/><path d="M24 100 Q100 147 176 100 L172 119 Q100 152 28 119Z" fill="#cb7355"/>',
 bowl:'<path d="M43 78 H157 L181 123 Q100 145 19 123Z" fill="#377d60"/><ellipse cx="100" cy="78" rx="58" ry="17" fill="#245844"/><ellipse cx="100" cy="79" rx="45" ry="9" fill="#f1cb8b"/><path d="M100 109 q-18 -15 -21 -2 q-3 10 21 20 q24 -10 21 -20 q-3 -13 -21 2" fill="#e4edac"/>',
 bone:'<g transform="rotate(-25 100 95)"><rect x="42" y="78" width="116" height="32" rx="16" fill="#df835d"/><circle cx="44" cy="75" r="22" fill="#df835d"/><circle cx="44" cy="113" r="22" fill="#df835d"/><circle cx="156" cy="75" r="22" fill="#df835d"/><circle cx="156" cy="113" r="22" fill="#df835d"/><path d="M75 91h50" stroke="#ffb99a" stroke-width="5" stroke-linecap="round"/></g>',
 collar:'<ellipse cx="100" cy="92" rx="63" ry="42" fill="none" stroke="#3b806b" stroke-width="18"/><rect x="131" y="106" width="28" height="24" rx="5" fill="#d5a651" stroke="#805d2f" stroke-width="3"/><circle cx="100" cy="142" r="14" fill="#f4c775"/><path d="M96 138h8v8h-8z" fill="#c99645"/>',
 mouse:'<path d="M132 111q60 25 43-30" fill="none" stroke="#8a659e" stroke-width="6" stroke-linecap="round"/><ellipse cx="99" cy="102" rx="55" ry="30" fill="#9274ad"/><circle cx="62" cy="78" r="19" fill="#a88bc2"/><circle cx="62" cy="78" r="10" fill="#f4b6b3"/><circle cx="56" cy="100" r="4" fill="#253a32"/><circle cx="42" cy="109" r="6" fill="#d76982"/>',
 brush:'<g transform="rotate(32 100 95)"><rect x="88" y="85" width="24" height="77" rx="12" fill="#b5744e"/><rect x="49" y="31" width="102" height="72" rx="29" fill="#d89865"/><rect x="58" y="40" width="84" height="54" rx="20" fill="#5e7260"/>'+Array.from({length:15},(_,i)=>'<circle cx="'+(70+i%5*15)+'" cy="'+(52+Math.floor(i/5)*15)+'" r="3.5" fill="#fff2cf"/>').join('')+'</g>'
};
let cart={};let filter='all';let toastTimer;
try {const saved=JSON.parse(localStorage.getItem('lova-cart-v1')||'{}');for(const p of products){const n=saved?.[p.id];if(Number.isInteger(n)&&n>0)cart[p.id]=Math.min(n,99);}}catch{}
function save(){try{localStorage.setItem('lova-cart-v1',JSON.stringify(cart));}catch{}}
function renderProducts(){
 $('product-grid').innerHTML=products.filter(p=>filter==='all'||p.species.includes(filter)).map(p=>
 '<article class="product"><div class="product-art" style="background:'+p.color+'"><span class="category">'+(p.species.length===2?'Cães e gatos':p.species[0]==='dog'?'Cães':'Gatos')+'</span><svg viewBox="0 0 200 180" aria-hidden="true">'+drawings[p.art]+'</svg></div><div class="product-info"><h3>'+p.name+'</h3><p>'+p.desc+'</p><div class="product-bottom"><span class="price">'+money(p.price)+'</span><button class="add" data-add="'+p.id+'" aria-label="Adicionar '+p.name+' à sacola">Adicionar +</button></div></div></article>').join('');
}
function change(id,delta){if(!products.some(p=>p.id===id))return;const n=Math.max(0,Math.min(99,(cart[id]||0)+delta));if(n)cart[id]=n;else delete cart[id];save();renderCart();}
function total(){return products.reduce((sum,p)=>sum+p.price*(cart[p.id]||0),0);}
function renderCart(){
 const active=products.filter(p=>cart[p.id]);
 $('cart-count').textContent=active.reduce((s,p)=>s+cart[p.id],0);
 $('cart-total').textContent=money(total());
 $('cart-items').innerHTML=active.length?active.map(p=>'<div class="cart-row"><div><strong>'+p.name+'</strong><small>'+money(p.price*cart[p.id])+'</small></div><div class="qty"><button data-id="'+p.id+'" data-delta="-1" aria-label="Remover uma unidade de '+p.name+'">−</button><span>'+cart[p.id]+'</span><button data-id="'+p.id+'" data-delta="1" aria-label="Adicionar uma unidade de '+p.name+'" '+(cart[p.id]>=99?'disabled':'')+'>+</button></div></div>').join(''):'<p>Sua sacola está vazia. Encontre algo especial para seu pet!</p>';
 $('checkout').disabled=!active.length;$('checkout-status').textContent='';
}
function notify(msg){$('toast').textContent=msg;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2400);}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));renderProducts();}));
$('product-grid').addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(b){if((cart[b.dataset.add]||0)>=99){notify('Limite de 99 unidades atingido.');return;}change(b.dataset.add,1);notify('Adicionado à sua sacola!');}});
$('cart-items').addEventListener('click',e=>{const b=e.target.closest('[data-delta]');if(b){change(b.dataset.id,Number(b.dataset.delta));const next=Array.from($('cart-items').querySelectorAll('[data-delta]')).find(x=>x.dataset.id===b.dataset.id&&x.dataset.delta===b.dataset.delta&&!x.disabled);(next||$('cart-close')).focus();}});
$('cart-open').addEventListener('click',()=>$('cart').showModal());$('cart-close').addEventListener('click',()=>$('cart').close());
$('checkout').addEventListener('click',()=>{if(!total())return;if(!/^\d{10,15}$/.test(STORE_WHATSAPP)){$('checkout-status').textContent='Loja demonstrativa: o WhatsApp comercial ainda não foi configurado. Nenhum pedido foi enviado.';return;}const msg=['Olá! Gostaria de consultar os itens:',...products.filter(p=>cart[p.id]).map(p=>cart[p.id]+'x '+p.name+' — '+money(p.price*cart[p.id])),'Subtotal: '+money(total()),'Gostaria de confirmar disponibilidade e frete.'].join('\n');window.location.href='https://wa.me/'+STORE_WHATSAPP+'?text='+encodeURIComponent(msg);});
renderProducts();renderCart();
