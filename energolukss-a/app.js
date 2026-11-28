(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* header, menu, active nav */
const hdr=$('#hdr');const sc=()=>hdr.classList.toggle('s',scrollY>8);addEventListener('scroll',sc,{passive:true});sc();
const bur=$('#burger');const menu=o=>{document.body.classList.toggle('mo',o);bur.setAttribute('aria-expanded',o);bur.setAttribute('aria-label',o?'Close menu':'Open menu')};
bur.onclick=()=>menu(!document.body.classList.contains('mo'));
$$('#mnav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('resize',()=>{if(innerWidth>1024)menu(false)});addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const na=$$('.nav a');const no=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)na.forEach(a=>a.classList.toggle('act',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
na.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t)no.observe(t)});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -40px 0px'});
$$('.rv,.ln').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));const i=sib.indexOf(el);if(i>0)el.style.transitionDelay=Math.min(i,6)*70+'ms';io.observe(el)});

/* counters */
const fmt=n=>n.toLocaleString('en-US');
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.n;if(RM){el.textContent=fmt(n);return}
 const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/1600);el.textContent=fmt(Math.round(n*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)};el.textContent='0';requestAnimationFrame(f)}),{threshold:.6});
$$('[data-n]').forEach(e=>co.observe(e));

/* one-line diagram */
const svg=$('#dia');
if(svg){
 const P=Object.assign({live:'#E26A7E',dead:'#4A4E55',ink:'#FFFFFF',mut:'#9A9EA4',font:'Inter, Arial, sans-serif',box:'#1F2226'},window.DIA||{});
 const NS='http://www.w3.org/2000/svg';
 const E=(t,a,p=svg)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
 const T=(x,y,s,o={})=>{const t=E('text',Object.assign({x,y,fill:P.mut,'font-size':13,'font-family':P.font,'font-weight':600,'letter-spacing':1.4},o));t.textContent=s;return t};
 const wire=d=>{const base=E('path',{d,fill:'none',stroke:P.dead,'stroke-width':2.5,'stroke-linecap':'square'});const fl=E('path',{d,fill:'none',stroke:P.live,'stroke-width':2.5,'stroke-dasharray':'10 10',opacity:0});return{base,fl}};
 // sources
 const mains=E('g',{});E('circle',{cx:90,cy:70,r:30,fill:'none',stroke:P.mut,'stroke-width':2},mains);E('path',{d:'M74 70 q8 -12 16 0 t16 0',fill:'none',stroke:P.ink,'stroke-width':2},mains);
 T(90,124,'MAINS',{'text-anchor':'middle'});
 const gen=E('g',{});const genC=E('circle',{cx:90,cy:230,r:30,fill:'none',stroke:P.mut,'stroke-width':2},gen);T(90,236,'G',{'text-anchor':'middle',fill:P.ink,'font-size':20,'letter-spacing':0},gen);
 const genL=T(90,284,'GENSET',{'text-anchor':'middle'});
 const genS=T(90,180,'',{'text-anchor':'middle','font-size':11,fill:P.live});
 // wires to ATS
 const wM=wire('M120 70 H300 V120');const wG=wire('M120 230 H300 V180');
 const cut=E('g',{opacity:0});E('circle',{cx:210,cy:70,r:13,fill:P.live},cut);E('path',{d:'M204 64l12 12M216 64l-12 12',stroke:'#fff','stroke-width':2.4,'stroke-linecap':'round'},cut);
 // ATS
 E('rect',{x:270,y:100,width:140,height:100,fill:'none',stroke:P.dead,'stroke-width':1.5,'stroke-dasharray':'4 5'});T(340,96,'ATS',{'text-anchor':'middle'});
 E('circle',{cx:300,cy:124,r:4,fill:P.ink});E('circle',{cx:300,cy:176,r:4,fill:P.ink});E('circle',{cx:380,cy:150,r:4,fill:P.ink});
 const blade=E('line',{x1:380,y1:150,x2:300,y2:124,stroke:P.ink,'stroke-width':3,'stroke-linecap':'round'});
 // ATS -> UPS
 const wA=wire('M380 150 H500');
 // UPS
 const ups=E('g',{});E('rect',{x:500,y:110,width:150,height:80,fill:P.box,stroke:P.mut,'stroke-width':1.5},ups);E('line',{x1:575,y1:110,x2:575,y2:190,stroke:P.dead,'stroke-width':1.5},ups);
 T(537,156,'AC/DC',{'text-anchor':'middle','font-size':11,fill:P.ink},ups);T(612,156,'DC/AC',{'text-anchor':'middle','font-size':11,fill:P.ink},ups);T(575,100,'UPS',{'text-anchor':'middle'});
 // battery
 const wB=wire('M575 190 V232');
 const bat=E('g',{});E('rect',{x:540,y:232,width:70,height:36,fill:P.box,stroke:P.mut,'stroke-width':1.5},bat);
 const bars=[0,1,2,3].map(i=>E('rect',{x:550+i*13,y:242,width:9,height:16,fill:P.live},bat));
 T(575,290,'BATTERY',{'text-anchor':'middle'});
 // UPS -> load
 const wL=wire('M650 150 H800');
 const load=E('g',{});E('rect',{x:800,y:105,width:160,height:90,fill:P.box,stroke:P.ink,'stroke-width':1.5},load);
 T(880,140,'CRITICAL LOAD',{'text-anchor':'middle',fill:P.ink});
 const ld=E('circle',{cx:836,cy:168,r:5,fill:'#3CC47C'},load);const lt=T(848,172,'ENERGISED',{'font-size':11,fill:'#3CC47C'},load);
 const clock=T(960,30,'',{'text-anchor':'end','font-size':12});
 const setW=(w,on)=>{w.fl.setAttribute('opacity',on?1:0);w.base.setAttribute('stroke',on?P.live:P.dead);w.base.setAttribute('opacity',on?.35:1)};
 const steps=$$('#st4 div'),state=$('#dState span');
 let mode='normal',m0=performance.now(),auto=false,off=0,last=performance.now(),vis=false,bladeA=-18;
 new IntersectionObserver(e=>vis=e[0].isIntersecting,{threshold:.2}).observe(svg);
 new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!auto){auto=true;setTimeout(()=>{if(mode==='normal')go('fail')},1000);o.disconnect()}},{threshold:.5}).observe(svg);
 const go=m=>{mode=m;m0=performance.now()};
 $('#dCut').onclick=()=>go('fail');$('#dBack').onclick=()=>go('restore');
 function frame(now){const dt=Math.min(50,now-last);last=now;
  if(vis||!auto){const t=now-m0;off-=dt*.06;
   let mOn=true,gOn=false,gStart=false,toB=false,upsBat=false,charge=true,step=-1,label='Mains';
   if(mode==='fail'){mOn=false;upsBat=true;charge=false;step=1;label='UPS · battery';
    if(t<400)step=0;
    if(t>2000){gStart=true;label='UPS · genset starting'}
    if(t>4200){gStart=false;gOn=true;toB=true;upsBat=false;charge=true;step=2;label='Genset'}}
   if(mode==='restore'){mOn=true;gOn=t<1400;toB=t<1400;step=t<1400?2:3;label=t<1400?'Genset · mains returning':'Mains'}
   if(mode==='restore'&&t>4500){step=-1}
   setW(wM,mOn);setW(wG,gOn);setW(wA,toB?gOn:mOn);setW(wL,true);setW(wB,upsBat||charge);
   [wM,wG,wA,wL,wB].forEach(w=>w.fl.style.strokeDashoffset=off);
   wB.fl.style.strokeDashoffset=upsBat?-off:off;
   cut.setAttribute('opacity',mOn?0:1);
   const target=toB?18:-18;bladeA+=(target-bladeA)*Math.min(1,dt/120);
   const r=(180+bladeA)*Math.PI/180;blade.setAttribute('x2',(380+Math.cos(r)*83).toFixed(1));blade.setAttribute('y2',(150+Math.sin(r)*83).toFixed(1));
   genC.setAttribute('stroke',gOn?P.live:gStart?(Math.floor(t/180)%2?P.live:P.mut):P.mut);
   genS.textContent=gOn?'RUNNING':gStart?'STARTING':'';
   const lvl=upsBat?Math.max(1,4-Math.floor((t)/1100)):4;bars.forEach((b,i)=>b.setAttribute('opacity',i<lvl?1:.18));
   clock.textContent=mode==='normal'?'':'SIM '+(Math.min(t,9999)/1000).toFixed(1)+' s';
   state.textContent=label;
   steps.forEach((s,i)=>s.classList.toggle('on',i<=step));}
  requestAnimationFrame(frame)}
 if(RM){setW(wM,true);setW(wA,true);setW(wL,true);setW(wB,true);state.textContent='Mains'}else requestAnimationFrame(frame);
}

/* form */
const f=$('#form');if(f)f.addEventListener('submit',e=>{e.preventDefault();$('#ok').style.display='block'});
})();
