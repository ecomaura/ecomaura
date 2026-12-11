(()=>{const V='1.0.0',WA='919999999999',CUR='₹';
const P=[
{id:1,n:'Meridian Automatic',b:'Aurelia',c:'men',p:12499,o:15999,r:4.8,t:'New'},
{id:2,n:'Rose Petite Quartz',b:'Lumen',c:'women',p:8999,o:0,r:4.7,t:''},
{id:3,n:'Abyss Diver 300',b:'Nautix',c:'sports',p:17999,o:21999,r:4.9,t:'Sale'},
{id:4,n:'Heritage Classic',b:'Aurelia',c:'classic',p:10499,o:0,r:4.6,t:'New'},
{id:5,n:'Pulse Smart Watch',b:'Orbit',c:'smart',p:6999,o:8999,r:4.5,t:'Sale'},
{id:6,n:'Noir Chronograph',b:'Nautix',c:'men',p:14499,o:0,r:4.8,t:''},
{id:7,n:'Pearl Dress Watch',b:'Lumen',c:'women',p:9499,o:11999,r:4.7,t:'New'},
{id:8,n:'Terrain Field Watch',b:'Orbit',c:'sports',p:7499,o:0,r:4.4,t:''}];
const CN={men:"Men's Watches",women:"Women's Watches",sports:'Sports Watches',classic:'Classic Watches',smart:'Smart Watches'};
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const money=n=>CUR+n.toLocaleString('en-IN');
const W='<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 8v4l2.5 1.5M9 2h6M9 22h6"/></svg>';
const get=()=>{try{return JSON.parse(localStorage.getItem('tc_cart'))||[]}catch(e){return[]}};
const set=c=>{try{localStorage.setItem('tc_cart',JSON.stringify(c))}catch(e){}badge(true)};
function badge(pop){const n=get().reduce((a,i)=>a+i.q,0),b=$('#cc');if(!b)return;b.textContent=n;if(pop){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}}
function toast(m){const t=$('.toast');t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),2200)}
function add(id,q=1){const c=get(),i=c.find(x=>x.id==id);i?i.q+=q:c.push({id:+id,q});set(c);toast('Added to cart')}
const pf=id=>P.find(p=>p.id==id);
const card=p=>`<article class="card rv"><a href="product.html?id=${p.id}" class="ph" aria-label="${p.n}">${p.t?`<span class="tag">${p.t}</span>`:''}${W}</a><small>${p.b}</small><h3><a href="product.html?id=${p.id}">${p.n}</a></h3><div class="st" aria-label="Rating ${p.r}">★★★★★ <small>${p.r}</small></div><div class="pr">${money(p.p)}${p.o?`<s>${money(p.o)}</s>`:''}</div><button class="btn dk" data-add="${p.id}">Add to cart</button></article>`;
const fill=(s,l)=>{const e=$(s);if(e)e.innerHTML=l.map(card).join('')};
const waLink=t=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const pg=document.body.dataset.page;
if(pg=='home'){fill('#na',P.filter(p=>p.t=='New'||p.id<5).slice(0,4));fill('#bs',[...P].sort((a,b)=>b.r-a.r).slice(0,4))}
if(pg=='shop'){let cat=new URLSearchParams(location.search).get('c')||'all';const draw=()=>{let l=P.filter(p=>cat=='all'||p.c==cat);const s=$('#so').value;if(s=='lo')l.sort((a,b)=>a.p-b.p);if(s=='hi')l.sort((a,b)=>b.p-a.p);fill('#pl',l);$('#pl').innerHTML||($('#pl').innerHTML='<p class="empty">No watches found.</p>');$$('.chip').forEach(c=>c.classList.toggle('on',c.dataset.c==cat));revealInit()};
$$('.chip').forEach(c=>c.onclick=()=>{cat=c.dataset.c;draw()});$('#so').onchange=draw;draw()}
if(pg=='product'){const p=pf(new URLSearchParams(location.search).get('id'))||P[0];document.title=p.n+' | Timecraft';let q=1;
$('#pd').innerHTML=`<div><div class="ph">${W}</div><div class="thumbs">${[1,2,3,4].map(()=>`<div class="ph">${W}</div>`).join('')}</div></div><div><small>${p.b} · ${CN[p.c]}</small><h1>${p.n}</h1><div class="st">★★★★★ <small>${p.r} (120 reviews)</small></div><div class="pr">${money(p.p)}${p.o?`<s>${money(p.o)}</s>`:''}</div><p>A refined timepiece with sapphire-coated glass, a durable strap and reliable movement. Placeholder description for demo.</p><table class="spec"><tr><td>Case</td><td>40 mm stainless steel</td></tr><tr><td>Water resistance</td><td>50 m</td></tr><tr><td>Warranty</td><td>1 year</td></tr></table><div class="row"><div class="qty"><button id="m" aria-label="Less">−</button><span id="q">1</span><button id="pl2" aria-label="More">+</button></div><button class="btn dk" id="ad">Add to cart</button></div><div class="row"><a class="btn wa" id="wb" target="_blank" rel="noopener">Order on WhatsApp</a></div></div>`;
const up=()=>{$('#q').textContent=q;$('#wb').href=waLink(`Hi Timecraft! I'd like to order ${q} x ${p.n} (${money(p.p*q)}). Link: ${location.href}`)};
$('#m').onclick=()=>{q=Math.max(1,q-1);up()};$('#pl2').onclick=()=>{q=Math.min(10,q+1);up()};$('#ad').onclick=()=>add(p.id,q);up();
fill('#rl',P.filter(x=>x.id!=p.id&&x.c==p.c).concat(P.filter(x=>x.c!=p.c)).slice(0,4))}
if(pg=='cart'){const draw=()=>{const c=get(),l=$('#cl');if(!c.length){l.innerHTML='<div class="empty"><p>Your cart is empty.</p><br><a class="btn dk" href="shop.html">Browse watches</a></div>';$('#sm').hidden=true;return}$('#sm').hidden=false;let t=0;
l.innerHTML=c.map(i=>{const p=pf(i.id);t+=p.p*i.q;return`<div class="ci"><div class="ph">${W}</div><div><h3>${p.n}</h3><small>${money(p.p)}</small></div><div class="qty"><button data-d="${i.id}" aria-label="Less">−</button><span>${i.q}</span><button data-u="${i.id}" aria-label="More">+</button><button data-x="${i.id}" aria-label="Remove" style="width:38px">✕</button></div></div>`}).join('');
$('#tt').textContent=money(t);$('#wo').href=waLink('Hi Timecraft! I want to order:\n'+c.map(i=>{const p=pf(i.id);return`• ${i.q} x ${p.n} - ${money(p.p*i.q)}`}).join('\n')+`\nTotal: ${money(t)}`)};
document.addEventListener('click',e=>{const t=e.target.closest('[data-d],[data-u],[data-x]');if(!t)return;let c=get();const id=+(t.dataset.d||t.dataset.u||t.dataset.x),i=c.find(x=>x.id==id);if(t.dataset.u)i.q=Math.min(10,i.q+1);if(t.dataset.d)i.q--;if(t.dataset.x)i.q=0;set(c.filter(x=>x.q>0));draw()});
$('#co').onclick=()=>{set([]);draw();toast('Demo order placed. Thank you!')};draw()}
if($('#cf'))$('#cf').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Message sent (demo)')};
if($('#nf'))$('#nf').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Subscribed (demo)')};
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a)add(a.dataset.add)});
const bg=$('#bg'),nv=$('#nv');bg.onclick=()=>{const o=nv.classList.toggle('open');bg.setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>{if(nv.classList.contains('open')&&!e.target.closest('#nv,#bg'))nv.classList.remove('open')});
addEventListener('scroll',()=>$('.hd').classList.toggle('sc',scrollY>10),{passive:true});
let io;function revealInit(){io=io||new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});$$('.rv:not(.in)').forEach(e=>io.observe(e))}
badge();revealInit();})();
