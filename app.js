(function(){
const P = window.PROJECTS, $ = s=>document.querySelector(s);
const img = (f,size)=>`img/${size==='m'?'m/':''}${f}`;
const byId = Object.fromEntries(P.map(p=>[p.id,p]));

/* ---------- HERO ---------- */
const heroList = window.HERO;
const hs = $('#heroSlides');
hs.innerHTML = heroList.map((h,i)=>`<div style="background-image:url('${img(h.img)}')" class="${i?'':'on'}"></div>`).join('');
$('#heroTot').textContent = String(heroList.length).padStart(2,'0');
let hi = 0;
function setCap(){
  const p = byId[heroList[hi].id];
  const cap = $('#heroCap');
  cap.href = '#/works/'+p.id;
  cap.innerHTML = `<b>${p.title}</b><span>${p.year} · ${p.result}</span>`;
  $('#heroIdx').textContent = String(hi+1).padStart(2,'0');
}
setCap();
setInterval(()=>{
  const s = hs.children; s[hi].classList.remove('on');
  hi = (hi+1)%s.length; s[hi].classList.add('on'); setCap();
},6000);

/* ---------- HOME MOSAIC ---------- */
const mos = window.MOSAIC; // [{id, cls}]
$('#mosaic').innerHTML = mos.map(m=>{
  const p = byId[m.id];
  return `<a class="tile ${m.cls} rv" href="#/works/${p.id}">
    <img src="${img(m.img||p.cover,'m')}" alt="${p.title}" loading="lazy">
    ${p.win?'<span class="badge">WINNER</span>':''}
    <div class="cap"><b>${p.title}</b><span>${p.year} · ${p.result}</span></div></a>`;
}).join('');

/* ---------- STRIP ---------- */
$('#strip').innerHTML = [...P].sort((a,b)=>b.year-a.year).map(p=>`
  <a href="#/works/${p.id}"><div class="th"><img src="${img(p.cover,'m')}" alt="" loading="lazy"></div>
  <div class="yr">${p.year}</div><b>${p.short||p.title}</b><span>${p.result}</span></a>`).join('');

/* ---------- WORKS GRID ---------- */
const cats = ['All',...new Set(P.map(p=>p.cat))];
$('#filters').innerHTML = cats.map((c,i)=>`<button class="${i?'':'on'}" data-c="${c}">${c==='All'?'전체':c}</button>`).join('');
$('#grid').innerHTML = P.map(p=>`
  <a class="card rv" data-c="${p.cat}" href="#/works/${p.id}">
    <div class="th"><img src="${img(p.cover,'m')}" alt="${p.title}" loading="lazy">${p.win?'<span class="badge">WINNER</span>':''}</div>
    <div class="meta"><b>${p.title}</b><span>${p.year}</span></div></a>`).join('');
$('#filters').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return;
  document.querySelectorAll('#filters button').forEach(x=>x.classList.toggle('on',x===b));
  document.querySelectorAll('.card').forEach(c=>c.classList.toggle('hide', b.dataset.c!=='All' && c.dataset.c!==b.dataset.c));
});

/* ---------- EXPERIENCE TABLE ---------- */
$('#expTable').innerHTML = [...P].sort((a,b)=>b.year-a.year).map(p=>`
  <tr data-id="${p.id}"><td class="i"><img src="${img(p.cover,'m')}" alt="" loading="lazy"></td><td class="y">${p.year}</td><td><b>${p.title}</b></td><td class="c">${p.client||''}</td><td class="r">${p.result}</td></tr>`).join('');
$('#expTable').addEventListener('click',e=>{const tr=e.target.closest('tr'); if(tr) location.hash='#/works/'+tr.dataset.id;});

/* ---------- PROJECT VIEW ---------- */
let gal = [];
function renderProject(id){
  const p = byId[id]; if(!p){ location.hash='#/works'; return; }
  const i = P.indexOf(p), prev = P[(i-1+P.length)%P.length], next = P[(i+1)%P.length];
  $('#pjHero').innerHTML = `<img src="${img(p.cover)}" alt="${p.title}"><div class="t"><small>${String(i+1).padStart(2,'0')} / ${p.catEn}</small><h1>${p.title}</h1></div>`;
  const facts = [['Year',p.year],['Result',p.result],...(p.facts||[])];
  $('#pjInfo').innerHTML = `<p class="lead rv">${p.lead}</p><dl class="rv">${facts.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
  const items = p.gallery.filter(g=>g.f!==p.cover).map(g=>({...g}));
  if(items.length) items[0].w = true;
  let run = [];
  const fix = ()=>{ if(run.length%2) run[run.length-1].w = true; run = []; };
  items.forEach(g=>{ if(g.w) fix(); else run.push(g); }); fix();
  gal = items.map(g=>g.f);
  $('#pjGallery').innerHTML = items.map((g,k)=>`<figure class="${g.w?'w':''} rv" data-k="${k}"><img src="${img(g.f, g.w?'':'m')}" alt="${g.c||''}" loading="lazy">${g.c?`<figcaption>${g.c}</figcaption>`:''}</figure>`).join('');
  $('#pjNav').innerHTML = [[prev,'Previous'],[next,'Next']].map(([q,l])=>`<a href="#/works/${q.id}"><img src="${img(q.cover,'m')}" alt="" loading="lazy"><span><small>${l}</small><b>${q.title}</b></span></a>`).join('');
}
$('#pjGallery').addEventListener('click',e=>{const f=e.target.closest('figure'); if(f) openLb(+f.dataset.k);});

/* ---------- LIGHTBOX ---------- */
let lk=0;
function openLb(k){lk=k; $('#lbImg').src=img(gal[k]); $('#lbC').textContent=`${k+1} / ${gal.length}`; $('#lb').classList.add('on');}
function moveLb(d){openLb((lk+d+gal.length)%gal.length);}
$('#lbX').onclick=()=>$('#lb').classList.remove('on');
$('#lbP').onclick=()=>moveLb(-1); $('#lbN').onclick=()=>moveLb(1);
$('#lb').addEventListener('click',e=>{if(e.target.id==='lb')$('#lb').classList.remove('on')});
document.addEventListener('keydown',e=>{ if(!$('#lb').classList.contains('on')) return;
  if(e.key==='Escape')$('#lb').classList.remove('on'); if(e.key==='ArrowLeft')moveLb(-1); if(e.key==='ArrowRight')moveLb(1);});
let tx=0; $('#lb').addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
$('#lb').addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx; if(Math.abs(d)>50) moveLb(d<0?1:-1);});

/* ---------- ROUTER ---------- */
function route(){
  const h = location.hash.replace(/^#\/?/,'');
  const [a,b] = h.split('/');
  let v = 'home';
  if(a==='works' && b){ v='project'; renderProject(decodeURIComponent(b)); }
  else if(['works','studio','contact'].includes(a)) v=a;
  document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id===v));
  document.querySelectorAll('.nav a').forEach(x=>x.classList.toggle('on', x.getAttribute('href')==='#/'+(v==='project'?'works':v)));
  document.body.classList.remove('menu-open');
  window.scrollTo(0,0);
  observe();
}
window.addEventListener('hashchange',route);

/* ---------- REVEAL ---------- */
const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.08,rootMargin:'0px 0px -40px 0px'});
function observe(){document.querySelectorAll('.view.on .rv:not(.in)').forEach(el=>io.observe(el));}

$('#menuBtn').onclick=()=>document.body.classList.toggle('menu-open');
route();
})();
