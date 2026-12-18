let L=0, slide=0, original=false, active=0
const $=s=>document.querySelector(s),t=(...a)=>a[L],modal=$('#modal')
try{L=Number(localStorage.getItem('tiriLV'))||0}catch{}
const tel='<a href="tel:+37126462035">+371 26 462 035</a>'
function openPanel(html){
 modal.innerHTML=`<button class="close" aria-label="${t('Aizvērt','Закрыть','Close')}" onclick="modal.close()">×</button>${html}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.onclick=e=>{if(e.target===modal && (e.clientX<modal.getBoundingClientRect().left||e.clientX>modal.getBoundingClientRect().right||e.clientY<modal.getBoundingClientRect().top||e.clientY>modal.getBoundingClientRect().bottom))modal.close()}
function tariff(idx=-1){
 openPanel(`<h2>${t('Cenrādis','Прайс-лист','Price list')}</h2><input id="query" type="search" aria-label="${t('Meklēt','Поиск','Search')}" placeholder="${t('Meklēt, piemēram, ādas jaka','Поиск, например, кожаная куртка','Search, e.g. leather jacket')}"><div id="rows"></div><p class="note">${notes[L]}</p><button class="btn" onclick="consult()">${t('Konsultācija','Консультация','Consultation')}</button>`)
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'')
 function filter(){
 const q=norm($('#query').value.trim())
 $('#rows').innerHTML=prices.map(([title,list],i)=>{
 const rows=list.filter(a=>q.split(/\s+/).every(w=>norm(title[L]+' '+a[L]).includes(w)))
 return rows.length?`<details id="cat${i}" ${q||i===idx?'open':''}><summary>${title[L]}</summary>${rows.map(a=>`<div class="row"><span>${a[L]}${/Kalnu slēpošanas jaka/.test(a[0])?' *':''}</span><strong>${a[3].replaceAll('.00','').replaceAll('.',L===2?'.':',')}${a[3].includes('%')?'':' €'}</strong></div>`).join('')}${i===3?`<p class="note">* ${t('Slēpošanas jakas cenu lūdzam precizēt.','Цену чистки горнолыжной куртки уточните в мастерской.','Please confirm the ski jacket price with the workshop.')}</p>`:''}</details>`:''
 }).join('')||`<p>${t('Nekas nav atrasts. Jautājiet meistaram.','Ничего не найдено. Уточните у мастера.','No matches. Ask the workshop.')}</p>`
 }
 filter();$('#query').oninput=filter
 if(idx>=0)modal.scrollTop=$('#cat'+idx).offsetTop-55
}
function gallery(delta=0,flip=false){
 slide=(slide+delta+3)%3;original=flip?!original:false
 document.querySelectorAll('.choices button').forEach((el,i)=>el.setAttribute('aria-pressed',slide===i))
 const [img,src,name]=[
 ['6f5.webp','bruna-soma.jpg',t('Ādas mugursoma','Кожаный рюкзак','Leather backpack')],
 ['a2a.webp','adas-kurpes.jpg',t('Ādas kurpes','Кожаные туфли','Leather shoes')],
 ['d37.webp','maza-somina.jpg',t('Ādas rokassoma','Кожаная сумка','Leather handbag')]][slide]
 $('#example').innerHTML=`<div class="labels tiny"><span>${t('Pirms','До','Before')}</span><span>${t('Pēc','После','After')}</span></div><img src="${original?src:img}" alt="${name}"><figcaption>${name}</figcaption><div class="note">${original?t('Tīri.lv oriģinālfoto','Оригинал Tīri.lv','Original Tīri.lv photo'):t('Ar MI rekonstruēts attēls. Detaļas var atšķirties.','ИИ-реконструкция. Детали могут отличаться.','AI reconstruction. Details may differ.')}</div><button class="link" onclick="gallery(0,true);this.blur();document.querySelector('#example button').focus({preventScroll:true})">${original?t('Skatīt rekonstrukciju','Смотреть реконструкцию','View reconstruction'):t('Skatīt oriģinālu','Смотреть оригинал','View original')}</button>`
}
function language(i){L=i;try{localStorage.setItem('tiriLV',i)}catch{}render()}
function render(){
 document.documentElement.lang=['lv','ru','en'][L]
 const srv=t('Pakalpojumi','Услуги','Services'),rate=t('Cenas','Цены','Prices'),works=t('Pirms un pēc','До и после','Before & after'),addr=t('Adreses','Адреса','Locations'),biz=t('Uzņēmumiem','Для бизнеса','Business'),visit=t('Atrast darbnīcu','Как добраться','Find us'),photo=t('Nosūtīt foto','Отправить фото','Send a photo'),days=t('Pirmdien–piektdien','Пн–пт','Mon–Fri')
 const data=[
 [0,'pic9.webp',t('Ādas tīrīšana un krāsošana','Чистка и покраска кожи','Leather cleaning & dyeing'),t('Tīrām ādas un zamšādas jakas, mēteļus un motoapģērbu. Nolietotām vietām piemeklējam toni un atjaunojam krāsu.','Чистим куртки, пальто и мотоэкипировку из кожи и замши. Подбираем тон для потёртых участков и восстанавливаем цвет.','We clean leather and suede jackets, coats and motorcycle gear. We match the colour of worn areas and restore the finish.')],
 [1,'pic14.webp',t('UGG un plikādas mēteļi','Угги и дублёнки','UGG boots & shearling'),t('Tīrām, atjaunojam toni un apstrādājam ar mitrumu atgrūdošu līdzekli.','Чистим, восстанавливаем оттенок и наносим водоотталкивающую пропитку.','We clean, refresh the colour and apply a water-repellent finish.')],
 [2,'handbag.webp',t('Somas un apavi','Сумки и обувь','Bags & shoes'),t('Atjaunojam noberztus somu stūrus, apavu purngalus un papēžus. Var mainīt arī visa izstrādājuma krāsu.','Восстанавливаем цвет на уголках сумок, носках и каблуках обуви. Возможна полная перекраска.','We touch up bag corners, shoe tips and heels, or recolour the whole piece.')],
 [4,'pic13.webp',t('Ķīmiskā tīrīšana','Химчистка','Dry cleaning'),t('No ikdienas krekliem līdz dūnu mēteļiem un kāzu kleitām. Tīrīšanas veidu izvēlamies pēc auduma un kopšanas norādēm.','От рубашек до пуховиков и свадебных платьев. Подбираем способ чистки по ткани и рекомендациям на ярлыке.','From shirts to down coats and wedding dresses, we choose a method based on the fabric and care label.')],
 [7,'pic15.webp',t('Veļas mazgāšana un gludināšana','Стирка и глажка','Laundry & pressing'),t('Gultas veļu, galdautus un darba apģērbu mazgājam katram klientam atsevišķi.','Стираем бельё каждого клиента отдельно. Принимаем постельное бельё, скатерти и рабочую одежду.','We wash each customer’s linens, tablecloths and workwear separately.')],
 [9,'pic1.webp',t('Mēbeles un autosaloni','Мебель и автосалоны','Furniture & car interiors'),t('Krāsojam ādas dīvānus, krēslus, auto sēdekļus un stūres. Pirms pasūtījuma sazinieties ar darbnīcu.','Красим кожаные диваны, кресла, сиденья и рули. Заранее обсудите заказ с мастерской.','We dye leather sofas, armchairs, car seats and steering wheels. Contact the workshop to arrange the details.')]]
 document.title=t('Tīri.lv — Ādas kopšana un ķīmiskā tīrīšana Rīgā','Tīri.lv — Чистка кожи и химчистка в Риге','Tīri.lv — Leather care & dry cleaning in Riga')
 const brand='<a class="brand" href="#top" aria-label="Tīri.lv"><span class="mark" aria-hidden="true">T</span>Tīri.lv</a>'
 $('#app').innerHTML=`<div id="top"></div><header>${brand}<nav id="menu" onclick="toggleMenu(false)"><a href="#services">${srv}</a><button onclick="tariff()">${rate}</button><a href="#works">${works}</a><a href="#business">${biz}</a><a href="#locations">${addr}</a><button onclick="consult()">${photo}</button>${tel}</nav><div class="right"><div class="lang">${['LV','RU','EN'].map((x,i)=>`<button aria-pressed="${i===L}" onclick="language(${i})">${x}</button>`).join('')}</div></div><button class="burger" aria-controls="menu" aria-expanded="false" aria-label="${t('Izvēlne','Меню','Menu')}" onclick="toggleMenu()"></button></header>
 <main><div class="hero"><img class="product" fetchpriority="high" src="coats.webp" alt="">
 <div class="copy"><h1>Tīri.lv</h1>
 <p>${t('Ādas tīrīšana un krāsošana<br>Ķīmiskā tīrītava Rīgā','Чистка и покраска кожи<br>Химчистка в Риге','Leather cleaning and dyeing<br>Dry cleaners in Riga')}</p>
 <button class="btn" onclick="tariff()">${t('Skatīt cenas','Смотреть цены','View prices')}</button></div></div>
 <div class="strip"><a href="#locations"><b>Artilērijas iela 44</b> ${days} 9–18</a><a href="#locations"><b>Kr. Barona iela 29/2</b> ${days} 10–18</a><div class="quick"><button onclick="consult()">${photo}</button><a href="https://wa.me/37126462035">WhatsApp</a></div></div>
 <section id="services"><div class="flex"><h2>${srv}</h2><button class="link" onclick="tariff()">${t('Pilns cenrādis','Весь прайс-лист','Full price list')}</button></div>
 <p>${t('Jau 25 gadus kopjam ādas un zamšādas apģērbu, somas un apavus. Tīrām arī UGG zābakus un plikādas mēteļus.','25 лет ухаживаем за одеждой, сумками и обувью из кожи и замши. Чистим угги и дублёнки.','25 years of specialist care for leather and suede clothing, bags, shoes, UGG boots and shearling coats.')}</p>
 <div class="split"><img id="scene" src="${data[active][1]}" alt=""><div>${data.map(([id,img,name,desc],i)=>`<details ${i===active?'open':''} name="care" ontoggle="if(this.open){active=${i};document.getElementById('scene').src='${img}'}"><summary><span class="tiny">0${i+1}</span>${name}</summary><p>${desc}</p><button class="link" onclick="tariff(${id})">${rate}</button></details>`).join('')}</div></div></section>
 <section id="works"><div class="flex"><h2>${works}</h2><div class="choices">${[t('Mugursoma','Рюкзак','Backpack'),t('Apavi','Обувь','Shoes'),t('Soma','Сумка','Handbag')].map((x,i)=>`<button onclick="gallery(${i}-slide)">${x}</button>`).join('')}</div></div><figure id="example" aria-live="polite"></figure></section>
 <section id="locations"><small>${t('Konsultācija','Консультация','Consultation')}</small><br><h2>${t('Atnesiet lietu uz darbnīcu','Принесите вещь в мастерскую','Visit the workshop')}</h2>
 <p>${t('Precīzu cenu un termiņu nosauksim pēc apskates klātienē. Pēc foto varam sniegt tikai aptuvenu vērtējumu.','Мастер осмотрит вещь и назовёт точную цену и срок. По фотографии можно дать только предварительную оценку.','Bring your item in for an exact price and turnaround time. A photo lets us give you a rough estimate.')}</p>
 <div class="actions"><button class="btn" onclick="consult()">${photo}</button><a class="link" href="tel:+37126462035">+371 26 462 035</a></div>
 <div class="places">${['Artilērijas iela 44','Kr. Barona iela 29/2'].map((a,i)=>`<div class="place"><span class="tiny">${i?t('Pieņemšana · pagalmā','Пункт приёма · во дворе','Drop-off · courtyard'):t('Galvenā darbnīca','Основная мастерская','Main workshop')}</span><h3>${a}</h3><p>Rīga · ${days} ${i?'10':'09'}:00–18:00<br>${t('Brīvdienās slēgts','Сб и вс закрыто','Closed on weekends')}<br>${i?'<a href="tel:+37126991809">+371 26 991 809</a>':tel+' · <a href="tel:+37167290235">+371 67 290 235</a>'}</p><a class="link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(a+', Rīga')}" target="_blank" rel="noopener">Google Maps</a></div>`).join('')}</div>
 <details><summary>${t('Vai var nosūtīt ar pakomātu?','Можно отправить через пакомат?','Can I use a parcel locker?')}</summary><p>${t('Jā, visā Latvijā. Pirms nosūtīšanas sazinieties ar mums, lai vienotos par pakomātu un atpakaļnosūtīšanu. Mājās lietas nesavācam.','Да, из любой точки Латвии. Перед отправкой согласуйте с нами пакомат и обратную доставку. Вещи из дома не забираем.','Yes, throughout Latvia. Contact us first to agree on a locker and return delivery. We do not collect from homes.')}</p><a class="link" href="https://wa.me/37126462035">WhatsApp</a></details>
 <details><summary>${t('Cik ilgi jāgaida?','Сколько времени занимает чистка?','How long does cleaning take?')}</summary><p>${t('Baltam apģērbam paredziet 7 dienas, ādas tīrīšanai ar krāsošanu vai tonēšanu līdz divām nedēļām. Precīzu termiņu saskaņosim pēc apskates.','Для белой одежды ориентир — 7 дней, для чистки кожи с покраской или тонировкой — до двух недель. Точный срок согласуем после осмотра.','Allow 7 days for white garments and up to two weeks for leather cleaning with dyeing or tinting. We confirm timing after inspection.')}</p></details>
 <div class="split about"><div><h3>${t('Par darbnīcu','О мастерской','The workshop')}</h3><p>${t('Mūsu darbnīca specializējas ādas tīrīšanā, tonēšanā un krāsošanā. Meistari ir papildinājuši zināšanas Itālijā. Pirms darba pārrunāsim, kuras nodiluma pēdas var novērst un kuras var palikt redzamas.','Мастера Tīri специализируются на чистке, тонировке и покраске кожи и проходили стажировку в Италии. Перед работой объясним, какие следы износа можно убрать, а какие могут остаться.','Our workshop specialises in cleaning, tinting and dyeing leather. Members of our team have trained in Italy. Before we begin, we explain which signs of wear we can treat and which may remain visible.')}</p></div><div class="placeholder">${t('Meistars darbā','Работа мастера','Craftsperson at work')}</div></div></section>
 <section id="business"  class="business"><div class="split"><div class="placeholder">${t('Darbnīcas interjers','Интерьер мастерской','Workshop interior')}</div><div><h2>${biz}</h2><p>${t('Uzņēmumiem piedāvājam individuālas cenas, sadarbības nosacījumus un transportu. Pastāstiet, cik bieži un kādā apjomā nepieciešama tīrīšana.','Для корпоративных клиентов предусмотрены индивидуальные цены, условия и транспорт. Расскажите, что нужно чистить, в каком объёме и как часто.','We offer businesses tailored rates, terms and transport. Tell us what needs cleaning, how much and how often.')}</p><a class="link" href="mailto:tiri@info.lv">tiri@info.lv</a></div></div></section></main>
 <footer>${brand}${tel}<a href="https://wa.me/37126462035">WhatsApp</a><a href="https://www.instagram.com/tiri.lv/">Instagram</a><a href="https://www.facebook.com/tiri.lv/">Facebook</a><a href="#top">© Tīri.lv SIA</a></footer>`
 syncHeader();gallery(0,original)
}
function syncHeader(){document.querySelector("header").classList.toggle("solid",scrollY>35)}
window.addEventListener("scroll",syncHeader,{passive:true})
function toggleMenu(show=!$('nav').classList.contains('show')){$('nav').classList.toggle('show',show);$('.burger').setAttribute('aria-expanded',show)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)})
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggleMenu(false)})
render()
