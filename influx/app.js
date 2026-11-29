/* INFLUX Fabrication — concept site. Shared data, header, footer, language and components. */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
let L='lv';
const T=(lv,en)=>L==='lv'?lv:en;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=n=>n.toLocaleString('lv-LV').replace(/ /g,' ');
const PAGE=document.body.dataset.page||'home';
const renders=[];const onLang=f=>{renders.push(f)};

/* ===== data: exactly as on influx.lv ===== */
const MILL=[
 {id:'F1',m:'Haas',ax:4,rpm:12000,x:750,y:400},
 {id:'F2',m:'Haas',ax:3,rpm:10000,x:1270,y:500},
 {id:'F3',m:'Haas',ax:3,rpm:8100,x:500,y:400},
 {id:'F4',m:'Haas',ax:3,rpm:8100,x:1000,y:500},
 {id:'F5',m:'Haas',ax:3,rpm:12000,x:1270,y:500},
 {id:'F6',m:'Haas',ax:3,rpm:12000,x:750,y:400}];
const TURN=[
 {id:'V1',m:'Doosan',ax:'X, Z, C',d:380,b:80,l:658},
 {id:'V2',m:'Doosan',ax:'X, Z, Y',d:380,b:80,l:610},
 {id:'V3',m:'Doosan',ax:'X, Z, Y',d:380,b:80,l:610},
 {id:'V4',m:'Haas',ax:'X, Z',d:250,b:75,l:520},
 {id:'V5',m:'Haas',ax:'X, Z',d:200,b:60,l:520}];
const C={phone:'+371 20200569',tel:'+37120200569',mail:'info@influx.lv',addr:'Antenas iela 3, Rīga, LV-1004'};

/* ===== icons ===== */
const I={
 arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 mill:'<svg class="ic" viewBox="0 0 48 48"><path d="M19 4h10v12H19z"/><path d="M21 16v14l3 5 3-5V16"/><path d="M21 21l6 3M21 26l6 3"/><path d="M6 40h36M10 40v-4h28v4"/></svg>',
 turn:'<svg class="ic" viewBox="0 0 48 48"><path d="M4 18h6v12H4z"/><path d="M10 20h10v8H10zM20 21.5h10v5H20zM30 22.5h8v3h-8z"/><path d="M38 24h6"/><path d="M26 8l4 8 4-8" /><path d="M2 24h1M14 34v4M24 34v4"/></svg>',
 proto:'<svg class="ic" viewBox="0 0 48 48"><path d="M24 5l17 9v20l-17 9-17-9V14z"/><path d="M7 14l17 9 17-9M24 23v20"/><path d="M15 9.5l17 9" stroke-dasharray="3 3"/></svg>',
 consult:'<svg class="ic" viewBox="0 0 48 48"><path d="M6 10h26v18H18l-7 6v-6H6z"/><path d="M32 18h10v16h-4v5l-6-5h-9v-6"/><path d="M12 17h14M12 22h9"/></svg>',
 unknown:'<svg class="ic" viewBox="0 0 48 48"><circle cx="24" cy="24" r="18"/><path d="M18.5 19a5.5 5.5 0 1 1 8 4.9c-1.6.8-2.5 2-2.5 3.6V29"/><circle cx="24" cy="34.5" r=".8"/></svg>',
 block:'<svg viewBox="0 0 24 24"><path d="M3 8l9-4 9 4v8l-9 4-9-4z"/><path d="M3 8l9 4 9-4M12 12v8"/></svg>',
 cyl:'<svg viewBox="0 0 24 24"><ellipse cx="6" cy="12" rx="2.5" ry="6"/><path d="M6 6h12M6 18h12"/><ellipse cx="18" cy="12" rx="2.5" ry="6"/></svg>',
 phone:'<svg viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>',
 mail:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/></svg>',
 pin:'<svg viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></svg>',
 check:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 5l-7 7 7 7"/></svg>',
 r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg>'
};
window.INFLUX={MILL,TURN,C,I,T:(a,b)=>T(a,b),$,$$};

/* ===== header / footer ===== */
const NAV=[['home','index.html','Sākums','Home'],['svc','pakalpojumi.html','Pakalpojumi','Services'],['eq','iekartas.html','Iekārtas','Equipment'],['gal','galerija.html','Galerija','Gallery'],['about','par-mums.html','Par mums','About'],['contact','kontakti.html','Kontakti','Contact']];
const hdr=$('#hdr');
if(hdr){
 hdr.outerHTML=`<header class="site"><div class="hd">
  <a class="logo" href="index.html" aria-label="INFLUX Fabrication"><img src="img/logo-light.png" alt="INFLUX Fabrication" width="800" height="393"></a>
  <nav class="main" aria-label="Main">${NAV.map(n=>`<a href="${n[1]}"${n[0]===PAGE?' aria-current="page"':''}><span class="lv">${n[2]}</span><span class="en">${n[3]}</span></a>`).join('')}</nav>
  <div class="lang" role="group" aria-label="Language"><button type="button" data-l="lv">LV</button><button type="button" data-l="en">EN</button></div>
  <a class="btn gold q" href="kontakti.html#rfq"><span class="lv">Pieprasīt cenu</span><span class="en">Request a quote</span></a>
  <button class="burger" type="button" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
 </div></header>`;
}
const ftr=$('#ftr');
if(ftr){
 ftr.outerHTML=`<footer class="site"><div class="fgrid">
  <div><img src="img/logo-light.png" alt="INFLUX Fabrication" width="800" height="393" loading="lazy">
   <p><span class="lv">CNC virpošana un frēzēšana, prototipi un projektu konsultācijas. Rīgā kopš 2021. gada.</span><span class="en">CNC turning and milling, prototypes and project consulting. In Riga since 2021.</span></p></div>
  <div><h4><span class="lv">Lapas</span><span class="en">Pages</span></h4><ul>${NAV.map(n=>`<li><a href="${n[1]}"><span class="lv">${n[2]}</span><span class="en">${n[3]}</span></a></li>`).join('')}</ul></div>
  <div><h4><span class="lv">Pakalpojumi</span><span class="en">Services</span></h4><ul>
   <li><a href="pakalpojumi.html#frezesana"><span class="lv">CNC frēzēšana</span><span class="en">CNC milling</span></a></li>
   <li><a href="pakalpojumi.html#virposana"><span class="lv">CNC virpošana</span><span class="en">CNC turning</span></a></li>
   <li><a href="pakalpojumi.html#prototipi"><span class="lv">Prototipu izstrāde</span><span class="en">Prototype development</span></a></li>
   <li><a href="pakalpojumi.html#konsultacijas"><span class="lv">Projektu konsultācijas</span><span class="en">Project consulting</span></a></li></ul></div>
  <div><h4><span class="lv">Kontakti</span><span class="en">Contact</span></h4><ul>
   <li>${C.addr}</li><li><a href="tel:${C.tel}">${C.phone}</a></li><li><a href="mailto:${C.mail}">${C.mail}</a></li></ul></div>
 </div>
 <div class="fbot"><span>© ${new Date().getFullYear()} SIA “Influx Fabrication”</span><span class="sig">Website concept by Daniel Peterson · +371 22025947</span></div></footer>
 <div class="mbar" aria-hidden="true"><a class="btn ghost" href="tel:${C.tel}" tabindex="-1"><span class="lv">Zvanīt</span><span class="en">Call</span></a><a class="btn gold" href="kontakti.html#rfq" tabindex="-1"><span class="lv">Pieprasīt cenu</span><span class="en">Request a quote</span></a></div>`;
}
const head=$('header.site'),bg=$('.burger');
if(bg){bg.addEventListener('click',()=>{const o=head.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
 $$('nav.main a').forEach(a=>a.addEventListener('click',()=>{head.classList.remove('open');bg.setAttribute('aria-expanded',false)}));}
const mb=$('.mbar');
if(mb&&PAGE!=='contact'){const f=()=>mb.classList.toggle('show',scrollY>500);addEventListener('scroll',f,{passive:true});f()}

/* ===== language ===== */
function setLang(l){L=l;document.documentElement.lang=l;document.documentElement.classList.toggle('lv',l==='lv');
 $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 const t=document.body.dataset['title'+l];if(t)document.title=t;
 try{localStorage.setItem('influx-lang',l)}catch(e){}
 renders.forEach(f=>f())}
$$('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));

/* ===== reveal + counters ===== */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
function watch(){ $$('.rv:not(.in)').forEach(el=>io.observe(el)) }
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.count;
 if(reduce){el.textContent=fmt(to);return}const t0=performance.now(),d=1400;
 const tick=t=>{const p=Math.min(1,(t-t0)/d),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=fmt(v);if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.5});
$$('[data-count]').forEach(el=>co.observe(el));
$$('.steps').forEach(s=>{const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){s.classList.add('on');o.disconnect()}},{threshold:.35});o.observe(s)});

/* ===== fit checker (home + equipment) ===== */
function mountFit(root){
 const st={mode:'turn',d:120,l:300,a:600,b:300,ax4:false};
 const q=new URLSearchParams(location.search);
 root.innerHTML=`<div class="fit">
  <div class="panel">
   <div class="seg" role="group" aria-label="Part type">
    <button type="button" data-m="turn">${I.cyl}<span class="lv">Rotācijas detaļa</span><span class="en">Round part</span></button>
    <button type="button" data-m="mill">${I.block}<span class="lv">Korpusa detaļa</span><span class="en">Prismatic part</span></button>
   </div>
   <div class="pt">
    <label class="fld"><span><b class="lv">Diametrs, mm</b><b class="en">Diameter, mm</b></span><div class="numrow"><input type="range" min="5" max="420" step="5" data-k="d"><input type="number" min="1" max="2000" data-k="d" aria-label="Diameter mm"></div></label>
    <label class="fld"><span><b class="lv">Garums, mm</b><b class="en">Length, mm</b></span><div class="numrow"><input type="range" min="5" max="700" step="5" data-k="l"><input type="number" min="1" max="5000" data-k="l" aria-label="Length mm"></div></label>
   </div>
   <div class="pm" hidden>
    <label class="fld"><span><b class="lv">Garums (X), mm</b><b class="en">Length (X), mm</b></span><div class="numrow"><input type="range" min="10" max="1320" step="10" data-k="a"><input type="number" min="1" max="5000" data-k="a" aria-label="Length mm"></div></label>
    <label class="fld"><span><b class="lv">Platums (Y), mm</b><b class="en">Width (Y), mm</b></span><div class="numrow"><input type="range" min="10" max="540" step="10" data-k="b"><input type="number" min="1" max="5000" data-k="b" aria-label="Width mm"></div></label>
    <label class="chk"><input type="checkbox" data-k="ax4"><span class="lv">Vajadzīga 4. ass (apstrāde no vairākām pusēm)</span><span class="en">4th axis needed (machining from several sides)</span></label>
   </div>
   <p class="note"><span class="lv">Pārbaude balstīta uz iekārtu maksimālajiem izmēriem. Galīgo risinājumu apstiprina INFLUX pēc rasējuma.</span><span class="en">The check uses the machines' maximum envelopes. INFLUX confirms the final route from your drawing.</span></p>
  </div>
  <div class="panel res" aria-live="polite"></div></div>`;
 const res=$('.res',root);
 if(q.get('s')==='mill'){st.mode='mill'}
 const set=(k,v)=>{st[k]=v;$$(`[data-k="${k}"]`,root).forEach(i=>{if(i.type==='checkbox')i.checked=v;else i.value=v});draw()};
 $$('input',root).forEach(i=>i.addEventListener('input',()=>{const k=i.dataset.k;if(i.type==='checkbox')set(k,i.checked);else{const v=Math.max(0,+i.value||0);st[k]=v;$$(`[data-k="${k}"]`,root).forEach(o=>{if(o!==i)o.value=v});draw()}}));
 $$('.seg button',root).forEach(b=>b.addEventListener('click',()=>{st.mode=b.dataset.m;draw()}));
 ['d','l','a','b'].forEach(k=>$$(`[data-k="${k}"]`,root).forEach(i=>i.value=st[k]));
 function draw(){
  $$('.seg button',root).forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===st.mode));
  $('.pt',root).hidden=st.mode!=='turn';$('.pm',root).hidden=st.mode!=='mill';
  let list,ok,svg,link;
  if(st.mode==='turn'){
   list=TURN.map(m=>({m,ok:st.d<=m.d&&st.l<=m.l}));
   const W=640,H=250,sx=560/700,sy=200/420,ox=40,cy=H/2;
   const env=TURN.filter((m,i,a)=>a.findIndex(o=>o.d===m.d&&o.l===m.l)===i).map((m,i,u)=>{const k=u.slice(0,i).filter(o=>o.d===m.d).length;const okk=st.d<=m.d&&st.l<=m.l;return `<rect x="${ox}" y="${cy-m.d*sy/2}" width="${m.l*sx}" height="${m.d*sy}" fill="none" stroke="${okk?'#BF9F62':'#9b9184'}" stroke-width="${okk?1.6:1}" stroke-dasharray="${okk?'':'5 4'}" opacity="${okk?1:.6}"/><text x="${ox+m.l*sx+6}" y="${cy-m.d*sy/2+12+k*14}" font-size="11" fill="#9b9184" font-family="Inter">Ø${m.d}×${m.l}</text>`}).join('');
   const pw=Math.min(st.l,700)*sx,ph=Math.min(st.d,420)*sy;
   svg=`<svg class="env" viewBox="0 0 ${W} ${H}" role="img" aria-label="Part versus machine envelopes"><line x1="20" x2="${W-10}" y1="${cy}" y2="${cy}" stroke="#9b9184" stroke-dasharray="12 5 3 5" stroke-width="1"/>${env}<rect x="${ox}" y="${cy-ph/2}" width="${pw}" height="${ph}" fill="rgba(191,159,98,.35)" stroke="#BF9F62" stroke-width="2" rx="2"><animate attributeName="opacity" from=".3" to="1" dur=".4s"/></rect></svg>`;
   link=`kontakti.html?s=turn&d=${st.d}&l=${st.l}#rfq`;
  }else{
   const A=Math.max(st.a,st.b),B=Math.min(st.a,st.b);
   list=MILL.map(m=>({m,ok:A<=m.x&&B<=m.y&&(!st.ax4||m.ax===4)}));
   const W=640,H=300,s=580/1300,ox=20,oy=20;
   const uniq=MILL.filter((m,i,a)=>a.findIndex(o=>o.x===m.x&&o.y===m.y)===i);
   const env=uniq.map(m=>{const okk=list.some(r=>r.ok&&r.m.x===m.x&&r.m.y===m.y);return `<rect x="${ox}" y="${oy}" width="${m.x*s}" height="${m.y*s}" fill="none" stroke="${okk?'#BF9F62':'#9b9184'}" stroke-width="${okk?1.6:1}" stroke-dasharray="${okk?'':'5 4'}" opacity="${okk?1:.6}"/><text x="${ox+m.x*s-4}" y="${oy+m.y*s+14}" text-anchor="end" font-size="11" fill="#9b9184" font-family="Inter">${m.x}×${m.y}</text>`}).join('');
   svg=`<svg class="env" viewBox="0 0 ${W} ${H}" role="img" aria-label="Part versus table envelopes">${env}<rect x="${ox}" y="${oy}" width="${Math.min(A,1300)*s}" height="${Math.min(B,560)*s}" fill="rgba(191,159,98,.35)" stroke="#BF9F62" stroke-width="2" rx="2"/></svg>`;
   link=`kontakti.html?s=mill&a=${A}&b=${B}${st.ax4?'&x4=1':''}#rfq`;
  }
  ok=list.filter(r=>r.ok).length;
  const tot=list.length;
  res.innerHTML=`<div class="big${ok?'':' no'}"><b>${ok}/${tot}</b><span>${ok?T('iekārtas var apstrādāt šo detaļu','machines can take this part'):T('Pārsniedz standarta izmērus — sazinieties, izvērtēsim','Beyond the standard envelope — get in touch and we will assess it')}</span></div>
   ${svg}
   <ul class="mlist">${list.map(r=>`<li class="${r.ok?'ok':'x'}"><b>${r.m.m} · ${st.mode==='turn'?r.m.ax:r.m.ax+' '+T('asis','axes')}</b><i>${st.mode==='turn'?`Ø${r.m.d} × ${r.m.l} mm`:`${r.m.x} × ${r.m.y} mm · ${fmt(r.m.rpm)} ${T('apgr./min','rpm')}`}</i></li>`).join('')}</ul>
   <p style="margin-top:20px"><a class="btn gold" href="${link}"><span>${T('Nosūtīt rasējumu ar šiem izmēriem','Send a drawing with these sizes')}</span>${I.arrow}</a></p>`;
 }
 onLang(draw);
}
$$('[data-fit]').forEach(mountFit);

/* ===== home ===== */
const slides=$$('.hero .slides img');
if(slides.length){let cur=0,tm;const dots=$('.hero .dots');
 dots.innerHTML=slides.map((_,i)=>`<button type="button" aria-label="${i+1}"></button>`).join('');
 const db=$$('button',dots);
 const show=i=>{slides[cur].classList.remove('on');cur=(i+slides.length)%slides.length;slides[cur].classList.add('on');db.forEach((d,k)=>d.setAttribute('aria-current',k===cur))};
 const play=()=>{clearInterval(tm);if(!reduce)tm=setInterval(()=>show(cur+1),7000)};
 db.forEach((d,i)=>d.addEventListener('click',()=>{show(i);play()}));show(0);play();}

/* ===== equipment page ===== */
const mg=$('#mgrid');
if(mg){
 let f='all',view='cards';
 const maxR=12000,maxX=1270,maxD=380,maxL=658;
 function card(m,t,i){
  const isM=t==='mill';
  const bars=isM?[[T('Darba zona X','Travel X'),m.x+' mm',m.x/maxX],[T('Darba zona Y','Travel Y'),m.y+' mm',m.y/500],[T('Vārpsta','Spindle'),fmt(m.rpm)+' '+T('apgr./min','rpm'),m.rpm/maxR]]
   :[[T('Maks. virpošanas diametrs','Max turning diameter'),`Ø${m.d} (${m.b}) mm`,m.d/maxD],[T('Maks. virpošanas garums','Max turning length'),m.l+' mm',m.l/maxL]];
  return `<article class="mcard" style="animation-delay:${i*50}ms"><div class="top"><span class="type">${isM?T('CNC frēzēšana','CNC milling'):T('CNC virpošana','CNC turning')}</span><span class="id">${m.id}</span></div>
   <h3>${m.m}</h3><div class="chips" style="margin-top:12px"><span><b>${isM?m.ax:m.ax}</b> ${isM?T('vadāmās asis','CNC axes'):T('vadāmās asis','CNC axes')}</span></div>
   <dl>${bars.map(b=>`<div><dt>${b[0]}<b>${b[1]}</b></dt><dd><i data-w="${Math.round(b[2]*100)}"></i></dd></div>`).join('')}</dl></article>`}
 function render(){
  $$('.filt button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===f));
  $$('.viewsw button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===view));
  const items=[...(f!=='turn'?MILL.map(m=>[m,'mill']):[]),...(f!=='mill'?TURN.map(m=>[m,'turn']):[])];
  $('#mtable').hidden=view!=='table';mg.hidden=view!=='cards';
  mg.innerHTML=items.map((it,i)=>card(it[0],it[1],i)).join('');
  requestAnimationFrame(()=>requestAnimationFrame(()=>$$('dd i',mg).forEach(x=>x.style.width=x.dataset.w+'%')));
  $('#mtable').innerHTML=(f!=='turn'?`<h3 style="margin:0 0 14px">${T('CNC frēzēšana','CNC milling')}</h3><div class="tbl-wrap"><table><thead><tr><th>#</th><th>${T('Iekārtas ražotājs','Manufacturer')}</th><th>${T('CNC vadāmās asis','CNC axes')}</th><th>${T('Vārpstas apgr./min','Spindle rpm')}</th><th>${T('Maks. apstrādes laukums, mm','Max work area, mm')}</th></tr></thead><tbody>${MILL.map(m=>`<tr><td>${m.id}</td><td>${m.m}</td><td>${m.ax}</td><td>${fmt(m.rpm)}</td><td>${m.x} × ${m.y}</td></tr>`).join('')}</tbody></table></div>`:'')+
   (f!=='mill'?`<h3 style="margin:${f==='all'?'34px':'0'} 0 14px">${T('CNC virpošana','CNC turning')}</h3><div class="tbl-wrap"><table><thead><tr><th>#</th><th>${T('Iekārtas ražotājs','Manufacturer')}</th><th>${T('CNC vadāmās asis','CNC axes')}</th><th>${T('Maks. virpošanas diametrs, mm','Max turning diameter, mm')}</th><th>${T('Maks. virpošanas garums, mm','Max turning length, mm')}</th></tr></thead><tbody>${TURN.map(m=>`<tr><td>${m.id}</td><td>${m.m}</td><td>${m.ax}</td><td>${m.d} (${m.b})</td><td>${m.l}</td></tr>`).join('')}</tbody></table></div>`:'');
 }
 $$('.filt button').forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;render()}));
 $$('.viewsw button').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.v;render()}));
 onLang(render);
 // envelope comparison drawings
 const envM=$('#envmill'),envT=$('#envturn');
 if(envM){const s=560/1300,u=MILL.filter((m,i,a)=>a.findIndex(o=>o.x===m.x&&o.y===m.y)===i).sort((a,b)=>b.x*b.y-a.x*a.y);
  const op=[.12,.2,.3,.42];
  envM.innerHTML=`<svg viewBox="0 0 620 270" role="img" aria-label="Milling work areas to scale">${u.map((m,i)=>{const n=MILL.filter(o=>o.x===m.x&&o.y===m.y).length;return `<rect x="20" y="${20+(500-m.y)*s}" width="${m.x*s}" height="${m.y*s}" fill="rgba(191,159,98,${op[i]})" stroke="#BF9F62" stroke-width="1.4"/><text x="${20+m.x*s-8}" y="${20+(500-m.y)*s+18}" text-anchor="end">${m.x}×${m.y} · ${n}×</text>`}).join('')}<line x1="20" x2="587" y1="252" y2="252" stroke="#9b9184"/><text x="20" y="267">0</text><text x="587" y="267" text-anchor="end">1300 mm</text></svg>`;}
 if(envT){const sx=560/700,sy=200/400,cy=125;const u=TURN.filter((m,i,a)=>a.findIndex(o=>o.d===m.d&&o.l===m.l)===i).sort((a,b)=>b.d*b.l-a.d*a.l);
  const op=[.12,.2,.3,.42];
  envT.innerHTML=`<svg viewBox="0 0 620 270" role="img" aria-label="Turning envelopes to scale"><line x1="10" x2="610" y1="${cy}" y2="${cy}" stroke="#9b9184" stroke-dasharray="12 5 3 5"/>${u.map((m,i)=>{const k=u.slice(0,i).filter(o=>o.d===m.d).length;const n=TURN.filter(o=>o.d===m.d&&o.l===m.l).length;return `<rect x="20" y="${cy-m.d*sy/2}" width="${m.l*sx}" height="${m.d*sy}" fill="rgba(191,159,98,${op[i]})" stroke="#BF9F62" stroke-width="1.4"/><text x="26" y="${cy-m.d*sy/2+15+k*15}">Ø${m.d}×${m.l} · ${n}×</text>`}).join('')}</svg>`;}
}

/* ===== gallery ===== */
const GAL=[
 {src:'bolts.jpg',c:'turn',lv:'CNC virpotas detaļas, skrūves pēc pasūtījuma',en:'CNC turned parts, custom-made bolts'},
 {src:'lathe.jpg',c:'turn',lv:'Pakāpjveida vārpsta virpā',en:'Stepped shaft in the lathe'},
 {src:'mill-1.jpg',c:'mill',lv:'Urbšana',en:'Drilling'},
 {src:'bolts-d1.jpg',c:'turn',lv:'Vītnes un fāzes — tuvplāns',en:'Threads and chamfers, close-up'},
 {src:'mill-2.jpg',c:'mill',lv:'Sagataves nostiprināšana un mērīšana',en:'Workholding and probing'},
 {src:'lathe-d.jpg',c:'turn',lv:'Virpošanas pārejas un rievas',en:'Turned steps and grooves'},
 {src:'mill-3.jpg',c:'mill',lv:'Frēzēšana ar gala frēzi',en:'End milling'},
 {src:'bolts-d2.jpg',c:'turn',lv:'Skrūves ar sešstūra galvu',en:'Hex-head bolts'}];
const gal=$('#gal');
if(gal){
 let f='all',shown=[],idx=0;
 const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Gallery');
 lb.innerHTML=`<div class="bar"><span class="cnt"></span><button class="x" type="button" aria-label="Close">${I.x}</button></div><div class="stage"><img alt=""></div><div class="capt"></div><button class="nav prev" type="button" aria-label="Previous">${I.l}</button><button class="nav next" type="button" aria-label="Next">${I.r}</button>`;
 document.body.appendChild(lb);
 const lim=$('img',lb);let last;
 function open(i){idx=i;last=document.activeElement;upd();lb.classList.add('open');document.body.style.overflow='hidden';$('.x',lb).focus()}
 function close(){lb.classList.remove('open');document.body.style.overflow='';last&&last.focus()}
 function upd(){const g=shown[idx];lim.src='img/'+g.src;lim.alt=T(g.lv,g.en);$('.capt',lb).innerHTML=`<b>${g.c==='mill'?T('Frēzēšana','Milling'):T('Virpošana','Turning')}</b> · ${T(g.lv,g.en)}`;$('.cnt',lb).textContent=`${idx+1} / ${shown.length}`}
 const go=d=>{idx=(idx+d+shown.length)%shown.length;upd()};
 $('.prev',lb).onclick=()=>go(-1);$('.next',lb).onclick=()=>go(1);$('.x',lb).onclick=close;
 lb.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('stage'))close()});
 addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
 let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(d<0?1:-1)});
 function render(){shown=GAL.filter(g=>f==='all'||g.c===f);
  $$('#gfilt button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.f===f);const n=GAL.filter(g=>b.dataset.f==='all'||g.c===b.dataset.f).length;$('.c',b).textContent=n});
  gal.innerHTML=shown.map((g,i)=>`<button type="button" style="animation-delay:${i*60}ms"><img src="img/${g.src}" alt="${T(g.lv,g.en)}" loading="lazy"><span class="cap"><b>${g.c==='mill'?T('Frēzēšana','Milling'):T('Virpošana','Turning')}</b>${T(g.lv,g.en)}</span></button>`).join('');
  $$('button',gal).forEach((b,i)=>b.addEventListener('click',()=>open(i)));
  if(lb.classList.contains('open'))upd()}
 $$('#gfilt button').forEach(b=>b.addEventListener('click',()=>{f=b.dataset.f;render()}));
 onLang(render);
}

/* ===== RFQ wizard ===== */
const wz=$('#wiz');
if(wz){
 let step=0;const panes=$$('.wpane',wz),hd=$$('.wsteps div',wz);
 const q=new URLSearchParams(location.search);
 const s=q.get('s');if(s){const r=$(`input[name=svc][value=${s}]`,wz);if(r)r.checked=true}
 if(s==='turn'&&q.get('d'))$('#dims').value=`Ø${+q.get('d')} × ${+q.get('l')} mm`;
 if(s==='mill'&&q.get('a'))$('#dims').value=`${+q.get('a')} × ${+q.get('b')} mm${q.get('x4')?', 4 ass / 4-axis':''}`;
 function show(n){step=n;panes.forEach((p,i)=>p.classList.toggle('on',i===n));hd.forEach((h,i)=>{h.classList.toggle('on',i===n);h.classList.toggle('done',i<n)});$('#werr').textContent='';
  $('#wback').style.visibility=n>0&&n<3?'visible':'hidden';$('#wnext').hidden=n>=2;$('#wsend').hidden=n!==2;$('.wnav',wz).hidden=n===3;if(n===2)sum();
  if(n>0)wz.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})}
 function val(){if(step===0&&!$('input[name=svc]:checked',wz)){$('#werr').textContent=T('Izvēlieties pakalpojumu.','Please choose a service.');return false}return true}
 $('#wnext').onclick=()=>{if(val())show(step+1)};$('#wback').onclick=()=>show(step-1);
 const fi=$('#files'),dr=$('#drop');
 function fl(){const n=fi.files.length;dr.classList.toggle('has',n>0);$('#dropt').innerHTML=n?[...fi.files].map(f=>f.name).join(', '):T('<b>Pievienojiet rasējumus</b> vai ievelciet failus šeit<br><small>PDF, DXF, DWG, STEP, IGES</small>','<b>Attach drawings</b> or drop files here<br><small>PDF, DXF, DWG, STEP, IGES</small>')}
 fi.addEventListener('change',fl);
 ['dragenter','dragover'].forEach(ev=>dr.addEventListener(ev,e=>{e.preventDefault();dr.classList.add('over')}));
 ['dragleave','drop'].forEach(ev=>dr.addEventListener(ev,e=>{e.preventDefault();dr.classList.remove('over')}));
 dr.addEventListener('drop',e=>{if(e.dataTransfer.files.length){fi.files=e.dataTransfer.files;fl()}});
 function sum(){const sv=$('input[name=svc]:checked',wz);const lab=sv?$(`label[for=${sv.id}] b .${L}`,wz):null;
  const rows=[[T('Pakalpojums','Service'),lab?lab.textContent:'—'],[T('Materiāls','Material'),$('#mat').selectedOptions[0].text],[T('Daudzums','Quantity'),$('#qty').value||'—'],[T('Izmēri','Dimensions'),$('#dims').value||'—']];
  $('#sum').innerHTML=rows.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}
 $('#wform').addEventListener('submit',e=>{e.preventDefault();
  if(!$('#fn').value.trim()){$('#werr').textContent=T('Ievadiet vārdu.','Please enter your name.');$('#fn').focus();return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($('#em').value.trim())){$('#werr').textContent=T('Ievadiet derīgu e-pastu.','Please enter a valid e-mail.');$('#em').focus();return}
  show(3)});
 $('#wagain').onclick=()=>{$('#wform').reset();fl();show(0)};
 onLang(()=>{fl();if(step===2)sum();const mo=$('#mat'),i=mo.selectedIndex;mo.innerHTML=[['Tērauds','Steel'],['Nerūsējošais tērauds','Stainless steel'],['Alumīnijs','Aluminium'],['Cits / nezinu','Other / not sure']].map(o=>`<option>${T(...o)}</option>`).join('');mo.selectedIndex=Math.max(0,i)});
 show(0);
 $$('.copy').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy);const t=b.innerHTML;b.textContent=T('Nokopēts','Copied');setTimeout(()=>b.innerHTML=t,1500)}));
}

/* ===== start ===== */
let saved='lv';try{saved=localStorage.getItem('influx-lang')||'lv'}catch(e){}
setLang(saved==='en'?'en':'lv');
watch();
})();
