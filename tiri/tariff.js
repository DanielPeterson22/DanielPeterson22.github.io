// Stable URLs use service names, independent of the chosen display language.
const priceListUI = (() => {
  const keys = ['leather','shearling','dyeing','outerwear','clothing','bridal','home','laundry','ironing','car','furniture'];
  const families = [[0,2,1],[3,4,5,6],[7,8],[9,10]];
  const prefix = '#prices';
  const isPrice = () => /^#prices(?:[/?]|$)/.test(location.hash);
  let onLeave, previousHash = '';
  const plain = s => String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
  const words = s => plain(s).match(/[\p{L}\p{N}]+/gu) || [];
  const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  // Alias groups match word roots and inflections across LV, RU and EN.
  const groups = [
    /^(ugg|угг|уги$|угги|югг)/, /^(дублен|дублён|shearling|plikad)/,
    /^(куртк|курточ|кожанк|jacket|virsjak|jak[auo]|jak$)/, /^(пуховик|дутик|puffer)/,
    /^(пальто|полупальто|coat[s]?$|pusmetel|metel)/, /^(кожан|кож[аиуе]|кож$|leather|ad[au]s?$)/,
    /^(замш|suede|zams)/, /^(мех|шуб|полушуб|fur$|kazok|puskazok)/,
    /^(сум|дамск|handbag|purse|bag[s]?$|som[au]|rokassom)/, /^(рюкзак|backpack|mugursom)/,
    /^(ботин|полусапог|сапог|boot|puszabak|zabak)/, /^(обув|туф|shoe|footwear|apav|kurp)/,
    /^(химчист|химичес|чист|очист|почист|tiri|iztiri|clean|dry$|kimisk)/,
    /^(покра|перекра|окра|крас|покрас|kr[aā]so|parkras|dye|dying|recolo|colo[u]?r)/,
    /^(тон[и]|tint|tones|tonet)/, /^(пропит|водоот|waterproof|impregn|udensne)/,
    /^(стир|постир|laundry|wash|mazga)/, /^(глаж|поглад|гладк|iron|press|gludin)/,
    /^(свад|bridal|wedding|kazu)/, /^(плать|dress|gown|kleit|vakarkleit)/, /^(вечер|evening|vakarkleit)/,
    /^(брюк|штан|trouser|pants|biks)/, /^(рубаш|сороч|shirt|krekl)/,
    /^(лыж|горнолыж|ski$|skiing|slepos)/, /^(штор|curtain|aizkar)/,
    /^(постель|gult|bed$)/, /^(бель|linen|vel[au])/,
    /^(одеял|blanket|duvet|seg[au])/, /^(плед|throw|pled)/,
    /^(диван|sofa|couch|divan)/, /^(мебел|furniture|mebel)/, /^(кресл|armchair)/,
    /^(авто|машин|car$|auto|салон)/, /^(рул|steering|stur[ei])/, /^(сиден|seat|sedekl)/,
    /^(жилет|vest|waistcoat|vest[ei])/, /^(юбк|skirt|svark)/, /^(костюм|suit$|kostim)/,
    /^(пиджак|blazer|zaket)/, /^(мото|moto)/, /^(свитер|джемпер|jumper|sweater|dzemper)/
  ];
  const aliases = token => groups.findIndex(rule => rule.test(token));
  const stop = /^(как|сколько|стоит|цен[ауы]?|стоимость|на|для|из|и|в|за|с|у|мне|можно|ли|cenas?|maksa|cik|par|un|no|ar|a|the|of|to|is|how|much|does|costs?|prices?|for|with|and|my)$/;
  const tokens = s => words(s.replace(/sleeping\s+bags?/ig,'sleepingbag')).filter(x=>!stop.test(x));
  const metadata = ['','','leather dyeing','dry cleaning','dry cleaning','dry cleaning','dry cleaning','laundry','ironing','car leather dyeing','leather furniture dyeing'];
  function record(row, i) {
    const item = row.slice(0,3).join(' ');
    const tags = [metadata[i]];
    if (i===4) tags.push('apģērbu одежда clothing');
    if (i===3) tags.push('virsdrēbes верхняя одежда outerwear');
    if (i===6) tags.push('mājas tekstils домашний текстиль household textile');
    if (i===5) tags.push('svētku наряды formal');
    if (/sleeping bag/i.test(item)) tags.push('sleeping');
    if (i===0 && !/suede/i.test(item)) tags.push('leather');
    if (i===2 && /boots|sandals/i.test(item)) tags.push('footwear');
    if (/down (jacket|coat)/i.test(item)) tags.push('пуховик');
    if (/смена цвета/.test(item)) tags.push('dyeing');
    if (/Ski jacket or trousers/i.test(item)) return [t('Kalnu slēpošanas bikses','Горнолыжные брюки','Ski trousers'), amount(row[3]), words('ski trousers горнолыжные брюки kalnu slēpošanas bikses dry cleaning')];
    const value = /Ski jacket$/i.test(row[2]) ? null : amount(row[3]);
    const searchText = /sleeping bag/i.test(item) ? item.replace(/sleeping bag/i,'sleepingbag') : item;
    return [row[L],value,words(searchText+' '+tags.join(' '))];
  }
  function amount(value) {
    const raw=String(value);
    if(raw.includes('%'))return raw;
    const formatted=raw.replace(/\.00\b/g,'').replaceAll('.',L===2?'.':',');
    return formatted+' €';
  }
  function match(query, fields) {
    return query.every(q => {
      const alias=aliases(q);
      return fields.some(field => field===q || (q.length>=2 && field.startsWith(q)) || (alias>=0 && aliases(field)===alias));
    });
  }
  function syncHash(hash) {
    try { history.replaceState(history.state,'',location.pathname+location.search+hash); } catch {}
  }
  function open(which=-1) {
    if(onLeave) onLeave();
    if (!isPrice()) previousHash=location.hash;
    let selected = Number.isInteger(which) && keys[which] ? which : -1;
    const catalog=prices.map(([name,items],i)=>({id:i,name:name[L],items:items.map(item=>record(item,i))}));
    const title=t('Cenrādis','Прайс-лист','Price list');
    const all=t('Visas kategorijas','Все категории','All categories');
    const ask=t('Jautāt meistaram','Спросить мастера','Ask the workshop');
    const copy=t('Kopēt saiti','Скопировать ссылку','Copy link');
    openPanel(`
      <div id="tariff">
        <div class="pt-top">
          <h2 id="pt-title">${title}</h2>
          <div class="pt-search">
            <input id="query" type="search" enterkeyhint="search" maxlength="100" autocomplete="off" spellcheck="false"
              aria-label="${t('Meklēt pakalpojumu','Поиск по прайсу','Search prices')}" aria-controls="rows"
              placeholder="${t('Piemēram, UGG vai ādas jaka','Например, угги или куртка','Try UGG or leather jacket')}">
            <button type="button" class="pt-reset" hidden>${t('Notīrīt','Сбросить','Clear')}</button>
          </div>
        </div>
        <div class="pt-body" tabindex="0" role="region" aria-label="${title}">
          <details class="pt-info">
            <summary>${t('Piemaksas, atlaides un termiņi','Доплаты, скидки и сроки','Surcharges, discounts and timing')}</summary>
            <ul>${notes[L].split(/\.\s+/).map(line=>'<li>'+escape(line.replace(/\.$/,''))+'.</li>').join('')}</ul>
          </details>
          <div class="pt-summary" aria-live="polite" aria-atomic="true"></div>
          <div class="pt-related"></div>
          <div id="rows"></div>
        </div>
        <div class="pt-footer">
          <button type="button" class="pt-copy" aria-live="polite">${copy}</button>
          <button type="button" class="btn pt-ask">${ask}</button>
        </div>
      </div>`);
    const root=modal.querySelector('#tariff');
    const get=selector=>root.querySelector(selector);
    const input=get('#query'), body=get('.pt-body'), rows=get('#rows'), reset=get('.pt-reset'), share=get('.pt-copy');
    const label=modal.getAttribute('aria-labelledby');
    modal.setAttribute('aria-labelledby','pt-title');
    const close=modal.querySelector('.close');
    if(close){get('.pt-top').append(close);close.focus({preventScroll:true});}
    let path='',timer;
    const leave=()=>{
      clearTimeout(timer);
      modal.removeEventListener('close',leave);
      if(label)modal.setAttribute('aria-labelledby',label);
      else modal.removeAttribute('aria-labelledby');
      if(isPrice())syncHash(previousHash);
      onLeave=null;
    };
    onLeave=leave;
    modal.addEventListener('close',leave);
    const setPath=slug=>{
      path=prefix+slug;
      clearTimeout(timer);
      share.textContent=copy;
      if(!slug.startsWith('?'))syncHash(path);
      else if(location.hash!==path)syncHash(prefix);
    };
    share.onclick=async()=>{
      const u=new URL(location.href);
      u.hash=path;
      try{
        await navigator.clipboard.writeText(u.href);
        share.textContent=t('Saite nokopēta','Ссылка скопирована','Copied');
        timer=setTimeout(()=>{share.textContent=copy},2300);
      }catch{window.prompt(copy,u.href)}
    };
    get('.pt-ask').onclick=()=>{
      const subject=input.value.trim()||get('#rows details[open] summary')?.textContent||'';
      leave();consult('personal',subject)
    };
    function draw(){
      const text=input.value.trim(),query=tokens(text),search=!!text;
      const family=families.find(set=>set.includes(selected))||[];
      const ids=selected>=0&&!search ? [selected,...family.filter(i=>i!==selected)] : catalog.map(c=>c.id);
      const subset=ids.map(i=>catalog[i]).map(c=>({...c,items:search ? c.items.filter(r=>match(query,r[2])) : c.items})).filter(c=>c.items.length);
      const count=subset.reduce((n,c)=>n+c.items.length,0);
      reset.hidden=!search;
      get('.pt-summary').textContent=search ? (count?t('Atrasti pakalpojumi','Найдено услуг','Matching services')+' · '+count:t('Precīza tarifa nav','Точного тарифа нет','No exact price listed')):'';
      get('.pt-related').innerHTML=selected>=0&&!search?
        '<button type="button" data-pt="-1">'+all+'</button>'+family.filter(i=>i!==selected).map(i=>'<button type="button" data-pt="'+i+'">'+escape(catalog[i].name)+'</button>').join(''):'';
      const noBagPrice=query.some(q=>aliases(q)===aliases('bag')) && query.some(q=>aliases(q)===aliases('clean'));
      rows.innerHTML=subset.map(c=>`
        <details id="cat${c.id}" data-cat="${c.id}" ${search||c.id===selected?'open':''}>
          <summary>${escape(c.name)}</summary>
          ${c.items.map(([name,value])=>`
            <div class="row"><span>${escape(name)}</span>${value===null?
              '<button type="button" class="pt-confirm">'+t('Precizēt','Уточнить','Ask us')+'</button>':
              '<strong>'+escape(value)+'</strong>'}</div>`).join('')}
        </details>`).join('') || `
        <p class="pt-empty">${noBagPrice ?
          t('Somas tīrīšanas cenu nosakām pēc apskates. Cenrādī norādīta tikai krāsošana.','Цену чистки сумки уточнит мастер после осмотра. В прайсе указана только покраска.','We quote bag cleaning after inspection. Only dyeing is listed.') :
          t('Mēģiniet meklēt pēc izstrādājuma nosaukuma vai nosūtiet foto aptuvenam vērtējumam.','Попробуйте название вещи или отправьте фото для предварительной оценки.','Try an item name or send a photo for an estimate.')}</p>
        <button type="button" class="pt-all" data-pt="-1">${all}</button>`;
      body.scrollTop=0;
      setPath(search?'?q='+encodeURIComponent(text):selected>=0?'/'+keys[selected]:'');
    }
    body.onclick=event=>{
      const pick=event.target.closest('button[data-pt]');
      if(pick){
        selected=Number(pick.dataset.pt);
        input.value='';
        draw();
        (get('#cat'+selected+' summary')||get('#rows summary')).focus({preventScroll:true});
      }else if(event.target.closest('.pt-confirm')){const name=event.target.closest('.row').querySelector('span').textContent;leave();consult('personal',name)}
      const summary=event.target.closest('#rows summary');
      if(summary && !input.value.trim()){
        const item=summary.parentElement;
        setPath(item.open?'':'/'+keys[item.dataset.cat]);
      }
    };
    input.oninput=draw;
    input.onkeydown=e=>{if(e.key==='Enter') input.blur()};
    reset.onclick=()=>{input.value='';selected=-1;draw();input.focus()};
    if(typeof which==='string')input.value=which.slice(0,100);
    draw();
  }
  function route(){
    if(!isPrice()){
      if(modal.open && modal.querySelector('#tariff'))modal.close();
      return false;
    }
    const [slug,query]=location.hash.slice(prefix.length).split('?');
    const q=new URLSearchParams(query).get('q');
    open(q||keys.indexOf(slug.slice(1)));
    return true;
  }
  return {open,route};
})();
function tariff(idx=-1){priceListUI.open(idx)}
function priceRoute(){return priceListUI.route()}
