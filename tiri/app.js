const maps=["https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2175.5547240815004!2d24.140902812054822!3d56.95642979853817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46eece369309fe81%3A0x26eeee9ad1aaf896!2zQXJ0aWzEk3JpamFzIGllbGEgNDQsIExhdGdhbGVzIHByaWVrxaFwaWxzxJN0YSwgUsSrZ2EsIExWLTEwMDk!5e0!3m2!1sru!2slv!4v1758800643010!5m2!1sru!2slv", "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2175.735786097619!2d24.12239791205457!3d56.95332789878035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46eecfcd69f9db81%3A0x6cfd5b29875d45c8!2zS3JpxaFqxIHFhmEgQmFyb25hIGllbGEgMjktMiwgQ2VudHJhIHJham9ucywgUsSrZ2EsIExWLTEwMTE!5e0!3m2!1sru!2slv!4v1758797820961!5m2!1sru!2slv"]
const $=s=>document.querySelector(s), modal=$('#modal'), L=['lv','ru','en'].indexOf(document.documentElement.lang),t=(...a)=>a[L]
function openPanel(html){
 modal.removeAttribute('aria-labelledby')
 modal.innerHTML=`<button class="close" type="button" aria-label="${t('Aizvērt','Закрыть','Close')}" onclick="modal.close()">×</button>${html}`
 modal.setAttribute('aria-label',modal.querySelector('h2')?.textContent||'Tīri.lv')
 if(!modal.open)modal.showModal()
 modal.scrollTop=0; modal.querySelector('.close').focus({preventScroll:true})
}
modal.onclick=e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}}
function privacy(){
 openPanel(`<article class="policy"><h2>${t('Privātums','Конфиденциальность','Privacy')}</h2><p>SIA “tīri.lv” · 40103758531<br>Dārza iela 1, Ādaži, LV-2164<br><a class="link" href="mailto:info@tiri.lv">info@tiri.lv</a></p>
 <p>${t('Lai sagatavotu novērtējumu un atbildētu, pēc jūsu piekrišanas izmantojam iesūtīto kontaktinformāciju, aprakstu un foto. Nesūtiet dokumentus vai attēlus, kuros redzami citi cilvēki.','С вашего согласия мастерская использует отправленные контакты, описание и фотографии, чтобы оценить вещь и ответить вам. Не прикладывайте документы или снимки посторонних людей.','With your consent the workshop uses the contact details, description and photos you send to assess the item and reply. Please exclude documents and bystanders from photos.')}</p>
 <p>${t('Melnraksts paliek lapas atmiņā līdz dzēšanai vai pārlādei. Atverot WhatsApp vai e-pastu, tekstu saņem izvēlētais pakalpojums. Foto pārbaudiet pirms nosūtīšanas. Google karte tiek ielādēta tikai pēc pieprasījuma.','Черновик хранится в памяти страницы до очистки или перезагрузки. При открытии WhatsApp или почты текст передаётся выбранному сервису. Перед отправкой проверьте вложения. Карта Google загружается только по запросу.','Drafts stay in page memory until cleared or reloaded. Opening WhatsApp or email passes text to that service. Check attachments before sending. Google Maps loads only on request.')}</p>
 <p>${t('Lai atsauktu piekrišanu, pieprasītu piekļuvi, labojumus vai dzēšanu un precizētu glabāšanas termiņus, rakstiet mums. Varat arī vērsties Datu valsts inspekcijā.','Для отзыва согласия, доступа к данным, исправления, удаления или уточнения срока хранения напишите нам. Также можно обратиться в Datu valsts inspekcija.','Contact us to withdraw consent, request access, correction or deletion, or ask about retention. You can also contact the Latvian Data State Inspectorate.')}</p></article>`)
}
function toggleMenu(show=$('#menu').hidden){
 $('#menu').hidden=!show;$('.burger').setAttribute('aria-expanded',show)
}
$('#menu').addEventListener('click',()=>toggleMenu(false))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#menu').hidden){toggleMenu(false);$('.burger').focus()}})
for(const type of ['click','focusin'])document.addEventListener(type,e=>{if(!e.target.closest('header'))toggleMenu(false)})
const sync=()=>$('header').classList.toggle('solid',scrollY>35)
addEventListener('scroll',sync,{passive:true});sync()
document.querySelectorAll('.lang a').forEach(a=>a.onclick=e=>{
 if(a.hasAttribute('aria-current'))e.preventDefault()
 else {const anchor=[...document.querySelectorAll('main section[id]')].reverse().find(x=>x.getBoundingClientRect().top<=100)
 a.hash=anchor?anchor.id:location.hash;try{sessionStorage.setItem('tiriLangFocus','1')}catch{}}
})
try{if(sessionStorage.getItem('tiriLangFocus')){addEventListener('pageshow',()=>$('.lang [aria-current]').focus({preventScroll:true}),{once:true});sessionStorage.removeItem('tiriLangFocus')}}catch{}
document.querySelectorAll('.serviceGrid details').forEach(d=>d.ontoggle=()=>{
 if(!d.open)return
 const photo=d.querySelector('img')
 if(photo.srcset)$('#scene').srcset=photo.srcset;else $('#scene').removeAttribute('srcset');$('#scene').src=photo.src;$('#scene').alt=photo.alt
 if(d.getBoundingClientRect().top<65)d.scrollIntoView({block:'start'})
})
document.querySelectorAll('[data-map]').forEach((a,i)=>a.onclick=()=>{
 const title=a.closest('article').querySelector('h3').textContent
 openPanel(`<h2>${title}</h2><iframe title="${title}" referrerpolicy="no-referrer-when-downgrade" src="${maps[i].replace('!1sru!2slv','!1s'+document.documentElement.lang+'!2slv')}" allowfullscreen></iframe>${a.nextElementSibling.outerHTML}`)
})
function clock(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Riga',weekday:'short',hour:'2-digit',hourCycle:'h23'}).formatToParts(now).map(p=>[p.type,p.value]))
 document.querySelectorAll('[data-hours]').forEach((el,i)=>{
 const open=!['Sun','Sat'].includes(parts.weekday)&&+parts.hour>=9+i&&+parts.hour<18
 el.classList.toggle('open',open)
 el.textContent=open?t('Pēc grafika atvērts līdz 18.00','По графику открыто до 18:00','Scheduled open until 18:00'):t('Pēc grafika slēgts','По графику закрыто','Scheduled closed')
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
