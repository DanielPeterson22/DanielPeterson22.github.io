const maps=["https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2175.5547240815004!2d24.140902812054822!3d56.95642979853817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46eece369309fe81%3A0x26eeee9ad1aaf896!2zQXJ0aWzEk3JpamFzIGllbGEgNDQsIExhdGdhbGVzIHByaWVrxaFwaWxzxJN0YSwgUsSrZ2EsIExWLTEwMDk!5e0!3m2!1sru!2slv!4v1758800643010!5m2!1sru!2slv", "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2175.735786097619!2d24.12239791205457!3d56.95332789878035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46eecfcd69f9db81%3A0x6cfd5b29875d45c8!2zS3JpxaFqxIHFhmEgQmFyb25hIGllbGEgMjktMiwgQ2VudHJhIHJham9ucywgUsSrZ2EsIExWLTEwMTE!5e0!3m2!1sru!2slv!4v1758797820961!5m2!1sru!2slv"]
const $=s=>document.querySelector(s), modal=$('#modal'), L=['lv','ru','en'].indexOf(document.documentElement.lang),t=(...a)=>a[L]
function openPanel(html){
 modal.removeAttribute('aria-labelledby')
 modal.innerHTML=`<button class="close" type="button" aria-label="${t('Aizvērt','Закрыть','Close')}">×</button>${html}`
 modal.querySelector('.close').onclick=()=>modal.close()
 modal.setAttribute('aria-label',modal.querySelector('h2')?.textContent||'Tīri.lv')
 if(!modal.open)modal.showModal()
 modal.scrollTop=0; modal.querySelector('.close').focus({preventScroll:true})
}
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
function privacy(){
 openPanel(`<article class="policy"><h2>${t('Privātums','Конфиденциальность','Privacy')}</h2><p>SIA “tīri.lv” · 40103758531<br>Dārza iela 1, Ādaži, LV-2164<br><a class="link" href="mailto:info@tiri.lv">info@tiri.lv</a></p>
 <p>${t('Lai sagatavotu novērtējumu un atbildētu, pēc jūsu piekrišanas izmantojam iesūtīto kontaktinformāciju, aprakstu un foto. Nesūtiet dokumentus vai attēlus, kuros redzami citi cilvēki.','С вашего согласия мастерская использует отправленные контакты, описание и фотографии, чтобы оценить вещь и ответить вам. Не прикладывайте документы или снимки посторонних людей.','With your consent the workshop uses the contact details, description and photos you send to assess the item and reply. Please exclude documents and bystanders from photos.')}</p>
 <p>${t('Melnraksts paliek lapas atmiņā līdz dzēšanai vai pārlādei. Atverot WhatsApp vai e-pastu, tekstu saņem izvēlētais pakalpojums. Foto pārbaudiet pirms nosūtīšanas. Atverot lapu, tiek ielādēta Google karte.','Черновик хранится в памяти страницы до очистки или перезагрузки. При открытии WhatsApp или почты текст передаётся выбранному сервису. Перед отправкой проверьте вложения. Карта Google загружается при открытии страницы.','Drafts stay in page memory until cleared or reloaded. Opening WhatsApp or email passes text to that service. Check attachments before sending. Google Maps loads when you open the page.')}</p>
 <p>${t('Lai atsauktu piekrišanu, pieprasītu piekļuvi, labojumus vai dzēšanu un precizētu glabāšanas termiņus, rakstiet mums. Varat arī vērsties Datu valsts inspekcijā.','Для отзыва согласия, доступа к данным, исправления, удаления или уточнения срока хранения напишите нам. Также можно обратиться в Datu valsts inspekcija.','Contact us to withdraw consent, request access, correction or deletion, or ask about retention. You can also contact the Latvian Data State Inspectorate.')}</p></article>`)
}
const menuButton=$('.burger'), mobileMenu=$('#menu'), desktopMenu=$('.desk')
const navTitle=t('Galvenā izvēlne','Главное меню','Main navigation')
mobileMenu.setAttribute('aria-label',navTitle)
desktopMenu.setAttribute('role','navigation')
desktopMenu.setAttribute('aria-label',navTitle)
// Tab order follows the visible header, also when the mobile menu is expanded.
menuButton.after(mobileMenu)
desktopMenu.querySelector('a').after(desktopMenu.querySelector('button'))
function toggleMenu(show=mobileMenu.hidden){
 mobileMenu.hidden=!show
 menuButton.setAttribute('aria-expanded',String(show))
 if(show)mobileMenu.scrollTop=0
}
mobileMenu.addEventListener('click',e=>{
 if(!e.target.closest('button,a'))return
 if(e.target.closest('button')) modal.addEventListener('close',()=>menuButton.focus({preventScroll:true}),{once:true})
 toggleMenu(false)
})
const desktopQuery=matchMedia('(min-width:901px)')
const switchNav=e=>{if(e.matches)toggleMenu(false)}
if(desktopQuery.addEventListener)desktopQuery.addEventListener('change',switchNav)
else desktopQuery.addListener(switchNav)
document.addEventListener('keydown',e=>{
 if(mobileMenu.hidden)return
 if(e.key==='Escape'){toggleMenu(false);menuButton.focus({preventScroll:true})}
})
for(const type of ['click','focusin'])document.addEventListener(type,e=>{
 if(!mobileMenu.hidden && !mobileMenu.contains(e.target) && !menuButton.contains(e.target))toggleMenu(false)
})
const sync=()=>$('header').classList.toggle('solid',scrollY>35)
addEventListener('scroll',sync,{passive:true});sync()
const langNames={lv:'Latviešu',ru:'Русский',en:'English'}
function activeAnchor(){
 const top=$('header').getBoundingClientRect().bottom+24
 // Preserve the selected address even when both branches share the same row.
 const current=document.getElementById(location.hash.slice(1))
 if(current?.matches('main article[id], main section[id]')){
  const bounds=current.getBoundingClientRect()
  if(bounds.top<=top && bounds.bottom>top)return current.id
 }
 const addresses=[...document.querySelectorAll('.places article[id]')]
 if(addresses.length>1 && addresses[1].offsetTop!==addresses[0].offsetTop){
  const active=addresses.find(a=>a.getBoundingClientRect().top<=top && a.getBoundingClientRect().bottom>top)
  if(active)return active.id
 }
 const section=[...document.querySelectorAll('main section[id]')].reverse().find(x=>x.getBoundingClientRect().top<=top)
 return section?.id || ''
}
document.querySelectorAll('.lang a').forEach(a=>{
 a.setAttribute('aria-label',a.textContent.trim()+' · '+langNames[a.lang])
 a.onclick=e=>{
  if(a.hasAttribute('aria-current')){e.preventDefault();return}
  a.hash=activeAnchor()
  if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
   try{sessionStorage.setItem('tiriLangFocus','1')}catch{}
  }
 }
})
try{if(sessionStorage.getItem('tiriLangFocus')){addEventListener('pageshow',()=>$('.lang [aria-current]').focus({preventScroll:true}),{once:true});sessionStorage.removeItem('tiriLangFocus')}}catch{}
document.querySelectorAll('.collection article, .servicePage, .places article').forEach(box=>{
 const heading=box.querySelector('h3,h1')?.textContent.trim()
 if(!heading)return
 box.querySelectorAll('button,.actions a').forEach(control=>{
  const label=control.textContent.trim()
  if(label)control.setAttribute('aria-label',label+' · '+heading)
 })
})
document.querySelectorAll('button[data-action],button[data-map]').forEach(control=>{
 const {action,category}=control.dataset
 if(action!=='menu')control.setAttribute('aria-haspopup','dialog')
 const actions={
  menu:()=>toggleMenu(), prices:()=>tariff(Number(category)), privacy:()=>privacy(),
  personal:()=>consult(), business:()=>consult('business'),
  service:()=>consult('personal',document.querySelector('h1').textContent),
  sofa:()=>consult('personal',control.closest('.sofa').querySelector('h2').textContent)
 }
 if(action)control.addEventListener('click',actions[action])
})
document.querySelectorAll('[data-map]').forEach((a,i)=>a.onclick=()=>{
 const title=a.closest('article').querySelector('h3').textContent
 openPanel(`<h2>${title}</h2><iframe title="${title}" referrerpolicy="no-referrer-when-downgrade" src="${maps[i].replace('!1sru!2slv','!1s'+document.documentElement.lang+'!2slv')}" allowfullscreen></iframe>${a.nextElementSibling.outerHTML}`)
})
function holidayInRiga(day) {
 if (/-(12-(24|25|26|31)|01-01|05-01|05-04|06-23|06-24|11-18)$/.test(day)) return true;
 const year=Number(day.slice(0,4)),floor=Math.floor;
 const a=year%19,b=floor(year/100),c=year%100,d=floor(b/4),e=b%4,f=floor((b+8)/25),g=floor((b-f+1)/3);
 const h=(19*a+b-d-g+15)%30,i=floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=floor((a+11*h+22*l)/451);
 const n=h+l-7*m+114, easter=Date.UTC(year,floor(n/31)-1,n%31+1);
 if([-2,0,1,49].includes((Date.parse(day)-easter)/86400000))return true;
 return ['05-04','11-18'].some(md=>{
   const t=Date.parse(year+'-'+md), weekday=new Date(t).getUTCDay();
   return (weekday===0||weekday===6) && Date.parse(day)===t+86400000*(weekday===0?1:2);
 });
}
function clock(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Riga',weekday:'short',hour:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]))
 document.querySelectorAll('[data-hours]').forEach((el,i)=>{
 const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Riga'}).format(now);
 const rule=window.TIRI_HOURS?.[day]?.[i];
 const open=rule!==undefined ? rule!==null && +parts.hour>=rule[0] && +parts.hour<rule[1] : !['Sun','Sat'].includes(parts.weekday)&&+parts.hour>=9+i&&+parts.hour<18
 el.classList.toggle('open',open)
 const holiday=rule===undefined && holidayInRiga(day)
 if(holiday)el.classList.remove('open')
 el.textContent=holiday ? t('Svētku diena · lūdzam piezvanīt','Праздничный день · уточните по телефону','Holiday · please call') : open?t('Pēc grafika atvērts līdz 18.00','По графику открыто до 18:00','Scheduled open until 18:00'):t('Pēc grafika slēgts','По графику закрыто','Scheduled closed')
 if(rule && open)el.textContent=el.textContent.replace('18.00',rule[1]+'.00').replace('18:00',rule[1]+':00')
 })
}
clock();setInterval(clock,60000)
const event=(action,channel)=>{window.dataLayer=window.dataLayer||[];window.dataLayer.push({event:'tiri_'+action,channel,language:document.documentElement.lang})}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return
 if(a.protocol==='tel:')event('call','phone')
 if(a.protocol==='mailto:')event('contact','email')
 if(a.hostname==='wa.me')event('contact','whatsapp')})
document.addEventListener('tiri:contact',e=>event(e.detail.kind,e.detail.channel))
if($('#works'))initGallery()
priceRoute();addEventListener('hashchange',priceRoute)
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const ob=new IntersectionObserver(items=>items.forEach(it=>{if(it.isIntersecting){it.target.classList.add('appear');ob.unobserve(it.target)}}))
 document.querySelectorAll('section h2,.experience').forEach(el=>ob.observe(el))
}
