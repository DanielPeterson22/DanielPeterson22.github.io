const tiriWorks = (() => {
  let index = 0;
  function items() {
    return [
      {
        tab:t('Soma','Сумка','Handbag'),
        name:t('Bēša Saint Laurent soma','Бежевая сумка Saint Laurent','Beige Saint Laurent handbag'),
        body:t('Gaišajā ādā redzamas lietošanas pēdas gar šuvēm. Arhīva foto tuvplānā redzama somas mala pēc apstrādes.','На сгибах и вдоль швов светлой сумки видны следы носки. На архивном фото можно рассмотреть край клапана после обработки.','The folds and seams show how the pale leather has worn. The archive photo shows the edge of the flap after treatment.'),
        key:'handbag', overview:'work-handbag.webp', source:'maza-somina.jpg', wide:true, category:2,
        rate:t('Somu krāsošana','Покраска сумок','Bag dyeing'), row:'Soma'
      },
      {
        tab:t('Mugursoma','Рюкзак','Backpack'),
        name:t('Ādas mugursoma','Кожаный рюкзак','Leather backpack'),
        body:t('Pirms krāsošanas uz priekšējās kabatas bija redzami tumši plankumi un nodilums. Pēc apstrādes āda ieguvusi vienmērīgāku brūno toni.','На переднем кармане были заметны потемнения и потёртости. После покраски коричневый оттенок кожи стал ровнее.','Dark patches and wear were visible on the front pocket. After dyeing, the brown leather has a more even tone.'),
        key:'backpack', overview:'work-backpack.webp', source:'bruna-soma.jpg', category:2,
        rate:t('Somu krāsošana','Покраска сумок','Bag dyeing'), row:'Soma'
      },
      {
        tab:t('Apavi','Обувь','Shoes'),
        name:t('Ādas kurpes','Кожаные туфли','Leather shoes'),
        body:t('Visvairāk bija nodiluši apavu purngali. Pēc krāsošanas kurpes ieguvušas tumšāku toni, saglabājot dabiskās ādas krokas.','Сильнее всего вытерлись носки туфель. После покраски кожа приобрела более тёмный оттенок, сохранив естественные складки.','The toes showed the most wear. The new, darker finish preserves the natural creases in the leather.'),
        key:'shoes', overview:'work-shoes.webp', source:'adas-kurpes.jpg', category:2,
        rate:t('Kurpju krāsošana','Покраска туфель','Shoe dyeing'), row:'Kurpes, balerinas, mokasīni'
      },
      {
        tab:t('Jaka','Куртка','Jacket'),
        name:t('Ādas jaka','Кожаная куртка','Leather jacket'),
        body:t('Uz gaiši brūnās ādas labi redzams nodilums locījumu vietās. Labajā pusē redzama jaka pēc apstrādes.','На светло-коричневой коже особенно заметны потёртости на сгибах. Справа куртка после обработки.','Wear is particularly visible along the folds in the tan leather. The photo on the right shows the jacket after treatment.'),
        key:'jacket', overview:'work-jacket.webp', source:'gallery-adas-jaka.webp', category:0,
        rate:t('Ādas jakas tīrīšana','Чистка кожаной куртки','Leather jacket cleaning'), row:'Ādas jaka — tīrīšana'
      },
      {
        tab:t('Dīvāns','Диван','Sofa'),
        name:t('Ādas dīvāns','Кожаный диван','Leather sofa'),
        body:t('Gaišā dīvāna sēdvieta un roku balsts pirms un pēc atjaunošanas. Apskatiet tuvplānā, kā mainījies ādas tonis uz roku balsta.','Сиденье и подлокотник светлого дивана до и после восстановления. На архивном снимке заметно, как изменился оттенок кожи на подлокотнике.','The seat and armrest of a light leather sofa before and after restoration. The archive photo shows the change in tone on the armrest.'),
        key:'sofa', overview:'work-sofa.webp', source:'gallery-balts-divans.webp', wide:true, category:10,
        rate:t('Divvietīga dīvāna krāsošana','Покраска двухместного дивана','Two-seater sofa dyeing'), row:'Divvietīgs dīvāns'
      }
    ];
  }
  const before = () => t('Pirms','До','Before');
  const after = () => t('Pēc','После','After');
  const credit = () => t('Foto no Tīri.lv arhīva','Фото из архива Tīri.lv','From the Tīri.lv archive');
  // The archive sheets remain available at full size in the zoom dialog.
  function pair(item) {
    return '<span class="gw-pair'+(item.wide?' gw-wide':'')+'">'+
      [before(),after()].map((label,i)=>`<span class="gw-side"><span class="gw-frame"><img src="${item.source}" width="1200" height="630" loading="lazy" decoding="async" draggable="false" alt="${label} — ${item.name}"></span><span class="gw-tag">${label}</span></span>`).join('')+'</span>';
  }
  function panel() {
    const item=items()[index];
    const value=prices[item.category]?.[1].find(row=>row[0]===item.row)?.[3];
    const price=value ? value.replaceAll('.00','').replaceAll('.',L===2?'.':',')+' €' : '';
    const zoom=t('Palielināt attēlu','Увеличить фото','Enlarge photos');
    return `
      <div class="gw-media">
        <button class="gw-photo" type="button" aria-label="${zoom} — ${item.name}">
          <span class="gw-pair">${[before(),after()].map((label,i)=>`<span class="gw-side"><img width="512" height="512" loading="lazy" src="detail-${item.key}-${i}.webp" alt="${label} — ${item.name}"><span class="gw-tag">${label}</span></span>`).join('')}</span>
        </button>
        <div class="gw-credit"><span>${t('AI rekonstrukcija pēc arhīva foto','ИИ-реконструкция по архивным фото','AI reconstruction from archive photos')}</span>
        <button class="gw-enlarge" type="button">${t('Arhīva foto','Открыть оригиналы','View originals')}</button></div>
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
      url.searchParams.set('work',item.key);
      if(update){
        url.hash='works';
        try {history.replaceState(history.state,'',url.href)} catch {}
      }
      document.querySelectorAll('.lang a').forEach(a=>{
        const link=new URL(a.href);
        link.searchParams.set('work',item.key);
        a.href=link.href;
      });
    }
    const chosen=items().findIndex(item=>item.key===new URL(location.href).searchParams.get('work'));
    show(Math.max(0,chosen),false,false);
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
