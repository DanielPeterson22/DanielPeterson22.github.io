// The source photos are always available, and reconstructions are labelled separately.
const tiriWorks = (() => {
  let index = 0, originals = false;
  function items() {
    return [
      {
        tab:t('Mugursoma','Рюкзак','Backpack'),
        name:t('Ādas mugursoma','Кожаный рюкзак','Leather backpack'),
        body:t('Pirms krāsošanas uz priekšējās kabatas bija redzami tumši plankumi un nodilums. Pēc apstrādes āda ieguvusi vienmērīgāku brūno toni.','На переднем кармане были заметны потемнения и потёртости. После покраски коричневый оттенок кожи стал ровнее.','Dark patches and wear were visible on the front pocket. After dyeing, the brown leather has a more even tone.'),
        source:'bruna-soma.jpg', illustration:'6f5.webp', category:2,
        rate:t('Somu krāsošana','Покраска сумок','Bag dyeing'), row:'Soma'
      },
      {
        tab:t('Apavi','Обувь','Shoes'),
        name:t('Ādas kurpes','Кожаные туфли','Leather shoes'),
        body:t('Visvairāk bija nodiluši apavu purngali. Pēc krāsošanas kurpes ieguvušas tumšāku toni, saglabājot dabiskās ādas krokas.','Сильнее всего вытерлись носки туфель. После покраски кожа приобрела более тёмный оттенок, сохранив естественные складки.','The toes showed the most wear. The new, darker finish preserves the natural creases in the leather.'),
        source:'adas-kurpes.jpg', illustration:'a2a.webp', category:2,
        rate:t('Kurpju krāsošana','Покраска туфель','Shoe dyeing'), row:'Kurpes, balerinas, mokasīni'
      },
      {
        tab:t('Soma','Сумка','Handbag'),
        name:t('Gaiša ādas soma','Светлая сумка','Ivory handbag'),
        body:t('Uz gaišās ādas bija redzamas tumšas pēdas gar šuvēm un somas malām. Pēc apstrādes šīs vietas mazāk izceļas.','На светлой коже особенно заметны тёмные следы вдоль швов и по краям сумки. После обработки они стали менее выраженными.','Dark marks stood out along the seams and edges of the pale leather. They are less visible after treatment.'),
        source:'maza-somina.jpg', illustration:'d37.webp', category:2,
        rate:t('Somu krāsošana','Покраска сумок','Bag dyeing'), row:'Soma'
      },
      {
        tab:t('Jaka','Куртка','Jacket'),
        name:t('Ādas jaka','Кожаная куртка','Leather jacket'),
        body:t('Uz gaiši brūnās ādas labi redzams nodilums locījumu vietās. Labajā pusē redzama jaka pēc apstrādes.','На светло-коричневой коже особенно заметны потёртости на сгибах. Справа куртка после обработки.','Wear is particularly visible along the folds in the tan leather. The photo on the right shows the jacket after treatment.'),
        source:'gallery-adas-jaka.webp', category:0,
        rate:t('Ādas jakas tīrīšana','Чистка кожаной куртки','Leather jacket cleaning'), row:'Ādas jaka — tīrīšana'
      },
      {
        tab:t('Dīvāns','Диван','Sofa'),
        name:t('Ādas dīvāns','Кожаный диван','Leather sofa'),
        body:t('Gaišā dīvāna sēdvieta un roku balsts pirms un pēc atjaunošanas. Apskatiet tuvplānā, kā mainījies ādas tonis uz roku balsta.','Сиденье и подлокотник светлого дивана до и после восстановления. На крупном плане заметно, как изменился оттенок кожи на подлокотнике.','The seat and armrest of a light leather sofa before and after restoration. The close-up shows the change in tone on the armrest.'),
        source:'gallery-balts-divans.webp', category:10,
        rate:t('Divvietīga dīvāna krāsošana','Покраска двухместного дивана','Two-seater sofa dyeing'), row:'Divvietīgs dīvāns'
      }
    ];
  }
  const pad = n => String(n).padStart(2,'0');
  const currentSrc = item => (originals || !item.illustration) ? item.source : item.illustration;
  const before = () => t('Pirms','До','Before');
  const after = () => t('Pēc','После','After');
  const credit = item => currentSrc(item)===item.source
    ? t('Tīri.lv oriģinālfoto','Оригинальные фотографии Tīri.lv','Original photography by Tīri.lv')
    : t('MI rekonstrukcija pēc Tīri.lv foto. Detaļas var atšķirties.','ИИ-реконструкция по фото Tīri.lv. Детали могут отличаться.','AI reconstruction of Tīri.lv photos. Details may differ.');
  function panel() {
    const all=items(), item=all[index];
    const value=prices[item.category]?.[1].find(row=>row[0]===item.row)?.[3];
    const price=value ? value.replaceAll('.00','').replaceAll('.',L===2?'.':',')+' €' : '';
    const zoom=t('Palielināt attēlu','Увеличить фото','Enlarge photo');
    const toggle=originals?t('Skatīt rekonstrukciju','Посмотреть реконструкцию','View reconstruction'):t('Skatīt oriģinālu','Смотреть оригинал','View original');
    return `
      <div class="gw-media">
        <div class="gw-labels"><span>${before()}</span><span>${after()}</span></div>
        <button class="gw-photo" type="button" aria-label="${zoom} — ${item.name}">
          <img src="${currentSrc(item)}" srcset="${currentSrc(item)===item.illustration?item.illustration.replace('.webp','-s.webp')+' 760w, '+item.illustration+' 1536w':item.source}" sizes="(max-width:760px) 87vw, 49vw" decoding="async" loading="lazy"  width="1200" height="800" draggable="false" alt="${item.name}. ${item.body}"/>
        </button>
        <button class="gw-enlarge" type="button">${zoom}</button>
      </div>
      <div class="gw-story">
        <div class="gw-count">${pad(index+1)} / ${pad(all.length)}</div>
        <h3>${item.name}</h3>
        <p>${item.body}</p>
        <div class="gw-credit">${credit(item)}${item.illustration?`<button class="gw-original" type="button">${toggle}</button>`:''}</div>
        <div class="gw-price">
          <div>${t('Cenrāža piemērs','Пример из прайса','Sample price')}</div>
          <div><span>${item.rate}</span><b>${price}</b></div>
        </div>
        <div class="gw-links"><button class="link gw-tariff" type="button">${t('Visas cenas','Все цены','All prices')}</button>
        <button class="link gw-consult" type="button">${t('Konsultācija','Консультация','Consultation')}</button></div>
      </div>`;
  }
  function markup() {
    const title=t('Pirms un pēc','До и после','Before &amp; after');
    return `<section id="works" aria-labelledby="gw-title">
      <div class="gw-top"><h2 id="gw-title">${title}</h2>
      <div class="gw-tabs" role="tablist" aria-labelledby="gw-title">${items().map((item,i)=>`<button type="button" id="gw-tab-${i}" role="tab" data-gw="${i}" aria-selected="${i===index}" aria-controls="gw-panel" tabindex="${index===i?0:-1}">${item.tab}</button>`).join('')}</div></div>
      <div id="gw-panel" role="tabpanel" aria-labelledby="gw-tab-${index}" tabindex="0">${panel()}</div>
      <div class="gw-announcement" role="status"></div>
    </section>`;
  }
  function enlarge() {
    const item=items()[index], shrink=t('Samazināt','Уменьшить','Zoom out'), grow=t('Palielināt','Увеличить','Zoom in');
    openPanel(`<div id="gw-view"><h2>${item.name}</h2>
      <div class="gw-zoomtools"><span>${before()} / ${after()}</span><button type="button" aria-pressed="false">${grow}</button></div>
      <div class="gw-scroll" tabindex="0"><img alt="${item.body}" src="${currentSrc(item)}"></div>
      <div class="gw-caption">${credit(item)}</div></div>`);
    const wrap=modal.querySelector('.gw-scroll'), control=modal.querySelector('.gw-zoomtools button');
    function scale(fraction=.5){
      const large=wrap.classList.toggle('gw-bigger');
      control.setAttribute('aria-pressed',String(large));
      control.textContent=large?shrink:grow;
      wrap.scrollLeft=large ? fraction*wrap.scrollWidth-wrap.clientWidth/2 : 0;
      wrap.scrollTop=large ? (wrap.scrollHeight-wrap.clientHeight)/2 : 0;
    }
    control.onclick=()=>scale();
    wrap.querySelector('img').onclick=e=>scale(e.offsetX/e.target.clientWidth);
  }
  function init() {
    const root=document.querySelector('#works');
    if(!root || root.dataset.gwReady) return;
    root.dataset.gwReady='yes';
    const tabs=[...root.querySelectorAll('[role=tab]')], pane=root.querySelector('#gw-panel');
    if(!pane || !tabs.length)return;
    const announce=root.querySelector('.gw-announcement');
    function show(i,focus=false){
      index=(i+tabs.length)%tabs.length;
      tabs.forEach((tab,k)=>{tab.setAttribute('aria-selected',String(index===k));tab.tabIndex=index===k?0:-1});
      pane.setAttribute('aria-labelledby',tabs[index].id);
      pane.innerHTML=panel();
      if(focus) tabs[index].focus({preventScroll:true});
      const item=items()[index];
      announce.textContent=item.name+'. '+credit(item);
    }
    let start=null, lastSwipe=-Infinity;
    root.addEventListener('keydown',e=>{
      if(!e.target.matches('[role=tab]'))return;
      const dest={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:tabs.length-1}[e.key];
      if(typeof dest==='number'){ e.preventDefault(); show(dest,true); }
    });
    root.addEventListener('click',e=>{
      const button=e.target.closest('button');
      if(!button)return;
      if(button.hasAttribute('data-gw'))show(+button.dataset.gw);
      if(button.matches('.gw-original')){
        originals=!originals;
        show(index);
        pane.querySelector('.gw-original').focus({preventScroll:true});
      }
      if(button.matches('.gw-enlarge,.gw-photo') && performance.now()-lastSwipe>450)enlarge();
      if(button.matches('.gw-tariff'))tariff(items()[index].category);
      if(button.matches('.gw-consult'))consult('personal',items()[index].name);
    });
    pane.addEventListener('touchstart',e=>{
      start=e.touches.length===1 && e.target.closest('.gw-media') ? e.touches[0] : null;
    },{passive:true});
    pane.addEventListener('touchcancel',()=>start=null,{passive:true});
    pane.addEventListener('touchend',e=>{
      if(!start)return;
      const dx=e.changedTouches[0].clientX-start.clientX, dy=e.changedTouches[0].clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>45 && Math.abs(dx)>1.7*Math.abs(dy)){
        lastSwipe=performance.now();show(index+(dx<0?1:-1));
      }
    },{passive:true});
  }
  return {markup,init};
})();
function galleryMarkup(){return tiriWorks.markup()}
function initGallery(){tiriWorks.init()}
