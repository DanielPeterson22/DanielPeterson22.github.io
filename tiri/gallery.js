const tiriWorks = (() => {
  let index = 0;
  const keys=['backpack','shoes','handbag','jacket','sofa'];
  function items() {
    return [
      {
        tab:t('Mugursoma','Рюкзак','Backpack'),
        name:t('Ādas mugursoma','Кожаный рюкзак','Leather backpack'),
        body:t('Pirms krāsošanas uz priekšējās kabatas bija redzami tumši plankumi un nodilums. Pēc apstrādes āda ieguvusi vienmērīgāku brūno toni.','На переднем кармане были заметны потемнения и потёртости. После покраски коричневый оттенок кожи стал ровнее.','Dark patches and wear were visible on the front pocket. After dyeing, the brown leather has a more even tone.'),
        source:'bruna-soma.jpg', category:2,
        rate:t('Somu krāsošana','Покраска сумок','Bag dyeing'), row:'Soma'
      },
      {
        tab:t('Apavi','Обувь','Shoes'),
        name:t('Ādas kurpes','Кожаные туфли','Leather shoes'),
        body:t('Visvairāk bija nodiluši apavu purngali. Pēc krāsošanas kurpes ieguvušas tumšāku toni, saglabājot dabiskās ādas krokas.','Сильнее всего вытерлись носки туфель. После покраски кожа приобрела более тёмный оттенок, сохранив естественные складки.','The toes showed the most wear. The new, darker finish preserves the natural creases in the leather.'),
        source:'adas-kurpes.jpg', category:2,
        rate:t('Kurpju krāsošana','Покраска туфель','Shoe dyeing'), row:'Kurpes, balerinas, mokasīni'
      },
      {
        tab:t('Soma','Сумка','Handbag'),
        name:t('Gaiša ādas soma','Светлая сумка','Ivory handbag'),
        body:t('Gaišajā ādā redzamas lietošanas pēdas gar šuvēm. Otrajā foto tuvplānā redzama somas mala pēc apstrādes.','На сгибах и вдоль швов светлой сумки видны следы носки. На втором снимке можно рассмотреть край клапана после обработки.','The folds and seams show how the pale leather has worn. The second image shows the edge of the flap after treatment.'),
        source:'maza-somina.jpg', wide:true, category:2,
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
        source:'gallery-balts-divans.webp', wide:true, category:10,
        rate:t('Divvietīga dīvāna krāsošana','Покраска двухместного дивана','Two-seater sofa dyeing'), row:'Divvietīgs dīvāns'
      }
    ];
  }
  const before = () => t('Pirms','До','Before');
  const after = () => t('Pēc','После','After');
  const credit = () => t('Foto no Tīri.lv arhīva','Фото из архива Tīri.lv','From the Tīri.lv archive');
  // The originals are 1200×630 contact sheets. Clip just the two photo
  // rectangles in CSS. Both sides share the same mild light adjustment. Scuffs are untouched.
  function pair(item) {
    const index=items().findIndex(x=>x.source===item.source);
    return '<span class="gw-pair'+(item.wide?' gw-wide':'')+'">'+
      [before(),after()].map((label,i)=>`<span class="gw-side"><span class="gw-frame" ${index<2?`style="clip-path:url(#edge${index*2+i})"`:""}><img src="${item.source}" width="1200" height="630" loading="lazy" decoding="async" draggable="false" alt="${label} — ${item.name}"></span><span class="gw-tag">${label}</span></span>`).join('')+'</span>';
  }
  function panel() {
    const item=items()[index];
    const value=prices[item.category]?.[1].find(row=>row[0]===item.row)?.[3];
    const price=value ? value.replaceAll('.00','').replaceAll('.',L===2?'.':',')+' €' : '';
    const zoom=t('Palielināt attēlu','Увеличить фото','Enlarge photos');
    return `
      <div class="gw-media">
        <button class="gw-photo" type="button" aria-label="${zoom} — ${item.name}">${pair(item)}</button>
        <div class="gw-credit"><span>${credit()}</span>
        <button class="gw-enlarge" type="button">${zoom}</button></div>
      </div>
      <div class="gw-story">
        <h3>${item.name}</h3>
        <p>${item.body}</p>
        ${price?`<div class="gw-price"><div>${t('Piemērs no cenrāža','Пример из прайса','Sample price')}</div>
          <div><span>${item.rate}</span><b>${price}</b></div></div>`:''}
        <div class="gw-links"><button class="link gw-tariff" type="button">${t('Cenrādis','Прайс-лист','Price list')}</button>
        <button class="link gw-consult" type="button">${t('Konsultācija','Консультация','Consultation')}</button></div>
      </div>`;
  }
  function markup() {
    const title=t('Pirms un pēc','До и после','Before &amp; after');
    return `<section id="works" aria-labelledby="gw-title"><svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs><clipPath id="edge0" clipPathUnits="objectBoundingBox"><path transform="scale(0.003597122 0.002840909) translate(-74 -41)" d="M74 151L82 140Q82 115 102 95L126 70L142 60Q153 49 177 52L275 56L289 66Q316 71 316 98L326 154L340 204Q359 244 338 241Q345 321 333 346Q326 360 74 338Z"/></clipPath><clipPath id="edge1" clipPathUnits="objectBoundingBox"><path transform="scale(0.003584229 0.002840909) translate(-491 -41)" d="M499 243Q505 192 519 175L534 125L547 99Q551 91 591 78Q652 37 703 69L708 79Q737 81 747 112L770 198L770 328L763 359L757 364L728 365L744 393H733L722 365L617 360L605 393H567L574 360L543 358L532 393H517L535 357L510 352Q491 344 511 235Z"/></clipPath><clipPath id="edge2" clipPathUnits="objectBoundingBox"><path transform="scale(0.004568296 0.003621876) translate(-58.3 -32.45)" d="M58 32H105Q149 73 190 68Q198 71 215 145Q218 159 277 242L277 292Q243 303 158 250Q119 229 84 159L58 132Z"/></clipPath><clipPath id="edge3" clipPathUnits="objectBoundingBox"><path transform="scale(0.004568296 0.003621876) translate(-385.55 -32.45)" d="M392 236Q388 161 411 126L427 77Q451 13 483 51Q497 72 486 138Q482 212 454 260Q441 284 410 275Q394 270 392 236ZM516 142Q516 32 547 37Q573 29 585 92Q606 190 584 250Q578 284 543 277Q500 268 516 142Z"/></clipPath></defs></svg>
      <div class="gw-top"><h2 id="gw-title">${title}</h2>
      <div class="gw-tabs" role="tablist" aria-labelledby="gw-title">${items().map((item,i)=>`<button type="button" id="gw-tab-${i}" role="tab" data-gw="${i}" aria-selected="${i===index}" aria-controls="gw-panel" tabindex="${index===i?0:-1}">${item.tab}</button>`).join('')}</div></div>
      <div id="gw-panel" role="tabpanel" aria-labelledby="gw-tab-${index}" tabindex="0">${panel()}</div>
      <div class="gw-announcement" role="status"></div>
    </section>`;
  }
  function enlarge() {
    const item=items()[index], shrink=t('Samazināt','Уменьшить','Zoom out'), grow=t('Palielināt','Увеличить','Zoom in');
    openPanel(`<div id="gw-view"><h2>${item.name}</h2>
      <div class="gw-zoomtools"><a class="gw-source" href="${item.source}" target="_blank" rel="noopener">${t("Oriģinālfoto","Оригинал","Original photo")}</a><button type="button" aria-pressed="false">${grow}</button></div>
      <div class="gw-scroll" tabindex="0">${pair(item)}</div>
      <div class="gw-caption">${credit()}</div></div>`);
    const wrap=modal.querySelector('.gw-scroll'), control=modal.querySelector('.gw-zoomtools button');
    function scale(fraction=.5){
      const large=wrap.classList.toggle('gw-bigger');
      control.setAttribute('aria-pressed',String(large));
      control.textContent=large?shrink:grow;
      wrap.scrollLeft=large ? fraction*wrap.scrollWidth-wrap.clientWidth/2 : 0;
      wrap.scrollTop=large ? (wrap.scrollHeight-wrap.clientHeight)/2 : 0;
    }
    control.onclick=()=>scale();
    const frame=wrap.querySelector('.gw-pair');
    frame.onclick=e=>{
      const rect=frame.getBoundingClientRect();
      scale((e.clientX-rect.left)/rect.width);
    };
  }
  function init() {
    const root=document.querySelector('#works');
    if(!root || root.dataset.gwReady) return;
    root.dataset.gwReady='yes';
    const tabs=[...root.querySelectorAll('[role=tab]')], pane=root.querySelector('#gw-panel');
    if(!pane || !tabs.length)return;
    const announce=root.querySelector('.gw-announcement');
    function show(i,focus=false,update=true){
      index=(i+tabs.length)%tabs.length;
      tabs.forEach((tab,k)=>{tab.setAttribute('aria-selected',String(index===k));tab.tabIndex=index===k?0:-1});
      pane.setAttribute('aria-labelledby',tabs[index].id);
      pane.innerHTML=panel();
      if(focus) tabs[index].focus({preventScroll:true});
      const item=items()[index];
      announce.textContent=item.name+'. '+credit();
      const url=new URL(location.href);
      url.searchParams.set('work',keys[index]);
      if(update){
        url.hash='works';
        try {history.replaceState(history.state,'',url.href)} catch {}
      }
      document.querySelectorAll('.lang a').forEach(a=>{
        const link=new URL(a.href);
        link.searchParams.set('work',keys[index]);
        a.href=link.href;
      });
    }
    const chosen=keys.indexOf(new URL(location.href).searchParams.get('work'));
    if(chosen>=0)show(chosen,false,false);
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
