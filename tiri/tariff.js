// Stable URLs use service names, independent of the chosen display language.
const priceListUI = (() => {
  const keys = ['leather','shearling','dyeing','outerwear','clothing','bridal','home','laundry','ironing','car','furniture'];
  const families = [[0,2,1],[3,4,5,6],[7,8],[9,10]];
  const prefix = '#prices';
  const isPrice = () => /^#prices(?:[/?]|$)/.test(location.hash);
  let onLeave, lastQuery = '', lastKind = '', lastOrder = '', lastScope = -1;
  const plain = s => String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'');
  const words = s => plain(s).match(/[\p{L}\p{N}]+/gu) || [];
  const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  // Alias groups match word roots and inflections across LV, RU and EN.
  const groups = [
    /^(ugg|угг|уги$|угги|югг)/, /^(дублен|дублён|shearling|plikad)/,
    /^(куртк|курточ|кожанк|jacket|virsjak|jak[auo]|jak$)/, /^(пуховик|дутик|puffer)/,
    /^(пальт|полупальт|coat[s]?$|pusmetel|metel)/, /^(кожан|кож[аиуе]|кож$|leather|ad[au]s?$)/,
    /^(замш|suede|zams)/, /^(мех|шуб|полушуб|fur$|kazok|puskazok)/,
    /^(сум|дамск|handbag|purse|bag[s]?$|som[au]|rokassom)/, /^(рюкзак|backpack|mugursom)/,
    /^(ботин|полусапог|сапог|boot|puszabak|zabak)/, /^(обув|туф|shoe|footwear|apav|kurp)/,
    /^(химчист|химичес|чист|очист|почист|tiri|iztiri|clean|dry$|kimisk)/,
    /^(покра|перекра|окра|крас|покрас|kr[aā]so|parkras|dye|dying|recolo|colo[u]?r)/,
    /^(тон[и]|tint|tones|tonet)/, /^(пропит|водоот|waterproof|impregn|udensne)/,
    /^(стир|постир|laundry|wash|mazga)/, /^(глаж|поглад|гладк|утюж|iron|press|gludin)/,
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
    if(i===1 && /shearling/i.test(item)) tags.push('sheepskin овчина aitāda');
    if(i===1 && /ugg/i.test(item)) tags.push('sheepskin boots');
    if (i===4) tags.push('apģērbu одежда clothing');
    if (i===3) tags.push('virsdrēbes верхняя одежда outerwear');
    if (i===6) tags.push('mājas tekstils домашний текстиль household textile');
    if (i===5) tags.push('svētku наряды formal');
    if (/sleeping bag/i.test(item)) tags.push('sleeping');
    if (i===0 && !/suede/i.test(item)) tags.push('leather');
    if (i===2 && /boots|sandals/i.test(item)) tags.push('footwear');
    if (/down jacket/i.test(item)) tags.push('пуховик puffer');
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
  // Distinguish a quote for a sofa from a tariff for washing its loose cover.
  function queryFor(text) {
    // Strip just the price clause; keep garment words on either side.
    // Avoid interpreting dimensions and quantities as standalone prices.
    const normalized=plain(text);
    const price=normalized.match(/(?:^|\s)(?:(до|lidz|up\s+to|от|no|from|<=|>=|under|below|over|above|<|>|≤|≥)\s*)?(?:€\s*)?(\d+(?:[,.]\d{1,2})?)\s*(?:€|eur|евро|eiro|euros?)?(?=\s|$)/u);
    const query=tokens(price?normalized.replace(price[0],' '):normalized);
    const has=sample=>query.some(q=>aliases(q)===aliases(sample));
    const sofa=(has('sofa') || query.some(q=>['диван','дивана','divans'].some(w=>near(q,w)))) && !/чех|cover|parvalk/.test(plain(text));
    const cleaning=has('clean');
    const shoe=has('shoe') || /кроссов|sneaker|trainer|botas/.test(plain(text));
    const repair=/ремонт|пошив|почин|repair|remont|labosana/.test(plain(text));
    const generic=cleaning && query.every(q=>aliases(q)===aliases('clean')) && /хим|kimisk|dry/.test(plain(text));
    return {budget:price?.[1]?.replace(/\s+/g,' '),price:price?Number(price[2].replace(',','.')):null,query,sofa,cleaning,shoe,repair,generic,bag:has('bag')};
  }
  function numeric(value) {
    return !value || value.includes('%') ? null : parseFloat(value.replace(',','.'));
  }
  // Accept a single missing, inserted, swapped or substituted letter on long words.
  function near(a,b) {
    if(a.length<5 || Math.abs(a.length-b.length)>1 || /\d/.test(a))return false;
    let i=0;
    while(i<a.length && a[i]===b[i])i++;
    if(a.length===b.length)return a.slice(i+1)===b.slice(i+1) ||
      (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2));
    return a.length>b.length ? a.slice(i+1)===b.slice(i) : b.slice(i+1)===a.slice(i);
  }
  function score(criteria, [name,value,fields], id, approximate) {
    const {query,price,sofa,generic}=criteria;
    let result=0;
    if(price!==null){
      const min=numeric(value);
      const max=value && value.includes('–')?numeric(value.split('–')[1]):min;
      if(min===null)return -1;
      const op=criteria.budget;
      const inBudget = !op ? price>=min && price<=max :
        /^(до|lidz|up to|<=|≤)$/.test(op) ? max<=price :
        /^(under|below|<)$/.test(op) ? max<price :
        /^(over|above|>)$/.test(op) ? min>price : min>=price;
      if(!inBudget)return -1;
      result=!op && min===max?10:5;
      if(!query.length)return result;
    }
    if(criteria.repair || !query.length || (sofa && id===6) || (generic && ![3,4,5,6].includes(id)))return -1;
    if(generic)return id===4?10:5;
    const direct=words(name);
    for(const q of query){
      const alias=aliases(q);
      if(direct.includes(q))result+=12;
      else if(fields.includes(q))result+=9;
      else if(q.length>=2 && fields.some(field=>field.startsWith(q)))result+=7;
      else if(alias>=0 && fields.some(field=>aliases(field)===alias))result+=5;
      else if(approximate && fields.some(field=>near(q,field)))result++;
      else return -1;
    }
    // Prefer everyday cleaning to specialist leather work for unspecified garments.
    if([3,4].includes(id) && !query.some(q=>aliases(q)===aliases('leather')))result+=8;
    if(id===2 && criteria.shoe && /^(Туфли|Kurpes|Shoes)/i.test(name))result+=8;
    if(sofa && id===10)result+=20;
    // The short label “Leather jacket” in the dyeing section is not
    // a better match for an unqualified item than the plain cleaning rate.
    const dye=criteria.dye || query.some(q=>aliases(q)===aliases('dye'));
    if(id===2 && !dye && !criteria.shoe && !criteria.bag)result-=Math.min(4,result);
    if(id===2 && dye)result+=24;
    if(id===1 && query.includes('sheepskin') && fields.includes('shearling'))result+=18;
    const exact=direct.join(' ')===query.join(' ');
    return result+(exact && (id!==2 || dye)?20:0);
  }
  function suggestion({sofa,shoe,repair,cleaning,bag}){
    if(repair)return t('Par šūšanu un remontu jautājiet pieņemšanas punktā Kr. Barona ielā 29/2.','О пошиве и ремонте уточните в пункте на Kr. Barona iela 29/2.','Ask the team at Kr. Barona iela 29/2 about tailoring and repairs.');
    if(sofa)return t('Cenrādī ir ādas dīvānu krāsošana. Par tīrīšanu jautājiet meistaram.','В прайсе есть покраска кожаных диванов. Возможность чистки уточните у мастера.','We list dyeing for leather sofas. Please ask about cleaning separately.');
    if(shoe)return t('Apavu krāsošanai un UGG tīrīšanai ir atsevišķas cenas. Par citiem apaviem jautājiet meistaram.','Есть отдельные цены на покраску обуви и чистку угг. По другим видам ухода уточните у мастера.','We list shoe dyeing and UGG cleaning. Ask us about other types of care.');
    if(bag && cleaning)return t('Somas tīrīšanas cenu nosakām pēc apskates. Cenrādī norādīta tikai krāsošana.','Цену чистки сумки уточнит мастер после осмотра. В прайсе указана только покраска.','We quote bag cleaning after inspection. Only dyeing is listed.');
    return t('Meklējiet pēc izstrādājuma nosaukuma vai jautājiet meistaram.','Укажите название вещи или спросите мастера.','Try an item name or ask the workshop.');
  }
  function syncHash(hash) {
    try { history.replaceState(history.state,'',location.pathname+location.search+hash); } catch {}
  }
  function open(which=-1,fromLink=false) {
    if(onLeave) onLeave(true);
    if (!fromLink && !isPrice()) {
      const current=location.pathname+location.search+location.hash;
      // Reuse a previously dismissed price entry. Native Back still closes
      // the dialog; an explicit dismiss never starts async history travel.
      const method=history.state?.tiriClosed===current?'replaceState':'pushState';
      try {history[method]({tiriPrice:true,returnHash:location.hash},'',prefix)}catch{}
    }
    const restore=which===-1 && (!fromLink || (history.state?.tiriPrice && location.hash===prefix));
    if(restore)which=lastScope;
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
              placeholder="${t('Prece vai cena, €','Вещь или цена, €','Item or price, €')}">
            <button type="button" class="pt-reset" hidden>${t('Notīrīt','Сбросить','Clear')}</button>
          </div>
        </div>
        <div class="pt-body" tabindex="0" role="region" aria-label="${title}">
          <div class="pt-card"><strong>${escape(document.body.dataset.cardLine)}</strong><small>${escape(document.body.dataset.cardNote)}</small></div>
          <details class="pt-info">
            <summary>${t('Piemaksas līdz 50%, atlaides un termiņi','Доплаты до 50%, скидки и сроки','Surcharges up to 50%, discounts and timing')}</summary>
            <ul>${notes[L].split(/\.\s+/).map(line=>'<li>'+escape(line.replace(/\.$/,''))+'.</li>').join('')}</ul>
          </details>
          <div class="pt-filters">
            <select class="pt-kind" aria-label="${t('Pakalpojums','Вид обработки','Treatment')}">
              <option value="">${t('Visi pakalpojumi','Все услуги','All services')}</option>
              ${['clean','dye','laundry','iron','waterproof'].map((v,i)=>'<option value="'+v+'">'+t(['Tīrīšana','Krāsošana','Mazgāšana','Gludināšana','Impregnēšana'],['Чистка','Покраска','Стирка','Глажка','Пропитка'],['Cleaning','Dyeing','Laundry','Pressing','Waterproofing'])[i]+'</option>').join('')}
            </select>
            <select class="pt-order" aria-label="${t('Kārtot','Сортировка','Sort')}">
              <option value="">${t('Pēc atbilstības','По соответствию','Best match')}</option>
              <option value="1">${t('Lētākie vispirms','Сначала дешевле','Lowest price')}</option>
              <option value="-1">${t('Dārgākie vispirms','Сначала дороже','Highest price')}</option>
            </select>
          </div>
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
    let path='',timer,active=selected,matching=[],criteria;
    const kind=get('.pt-kind'),order=get('.pt-order');
    const leave=(replacing=false)=>{
      clearTimeout(timer);
      modal.removeEventListener('close',leave);
      if(label)modal.setAttribute('aria-labelledby',label);
      else modal.removeAttribute('aria-labelledby');
      if(replacing!==true && isPrice()){
        const dest=location.pathname+location.search+(history.state?.returnHash||'');
        try {history.replaceState({tiriClosed:dest},'',dest)}catch{syncHash('')}
      }
      onLeave=null;
    };
    onLeave=leave;
    modal.addEventListener('close',leave);
    const setPath=slug=>{
      path=prefix+slug;
      clearTimeout(timer);
      share.textContent=copy;
      if(!slug.includes('?'))syncHash(path);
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
    function askItem(subject){
      leave();consult('personal',subject)
    }
    get('.pt-ask').onclick=()=>{
      if(criteria.price!==null){
        if(matching.length===1)return askItem(matching[0]);
        if(matching.length>1){
          const hint=get('.pt-choice');
          hint.hidden=false;
          body.scrollTop=0;
          hint.focus({preventScroll:true});
          return;
        }
        // No real item can be inferred from a price without a matching quote.
        if(!criteria.query.length)return askItem(catalog[active]?.name||'');
      }
      const subject=[kind.value?kind.selectedOptions[0].textContent:'',input.value.trim()||catalog[active]?.name].filter(Boolean).join(' · ');
      askItem(subject)
    };
    function draw(){
      const text=input.value.trim();
      const search=!!(text||kind.value||order.value);
      criteria=queryFor(text);
      const filter=kind.value;
      if(filter==='clean')criteria.cleaning=true;
      if(filter==='dye')criteria.dye=true;
      const family=families.find(set=>set.includes(selected))||[];
      const ids=selected<0 ? catalog.map(c=>c.id) : search ? [selected] : [selected,...family.filter(i=>i!==selected)];
      const collect=approx=>ids.map(id=>{
        const category=catalog[id];
        const items=category.items.filter(row=>!filter || row[2].some(field=>aliases(field)===aliases(filter)))
          .map(row=>({row,rank:text?score(criteria,row,id,approx):0}))
          .filter(v=>v.rank>=0).sort((a,b)=>b.rank-a.rank);
        return {...category,rank:items[0]?.rank,items:items.map(v=>v.row)};
      }).filter(c=>c.items.length);
      let subset=collect(false);
      const fuzzy=!subset.length && criteria.query.some(q=>q.length>=5) && !criteria.repair;
      if(fuzzy)subset=collect(true);
      if(search)subset.sort((a,b)=>b.rank-a.rank);
      active=selected;
      if(search || selected<0){
        lastQuery=text;
        lastKind=filter;
        lastOrder=order.value;
        lastScope=selected;
      }
      const count=subset.reduce((n,c)=>n+c.items.length,0);
      reset.hidden=!search;
      get('.pt-summary').textContent=search ? (count?(fuzzy?t('Līdzīgi rezultāti','Похожие результаты','Similar matches'):t('Atrasti pakalpojumi','Найдено услуг','Matching services'))+' · '+count:t('Precīza tarifa nav','Точного тарифа нет','No exact price listed')):'';
      get('.pt-related').innerHTML=selected>=0?
        (search?'<b>'+escape(catalog[selected].name)+'</b>':'')+
        '<button type="button" data-pt="-1">'+all+'</button>'+family.filter(i=>i!==selected).map(i=>'<button type="button" data-pt="'+i+'">'+escape(catalog[i].name)+'</button>').join(''):'';
      matching=[];
      const rowHTML=([name,value],category,label='')=>{
        const item=matching.push(category+' · '+name+(value?' · '+value:''))-1;
        const desc='<span>'+(label?'<small>'+escape(label)+'</small>':'')+'<span class="pt-name">'+escape(name)+'</span></span>';
        if(value===null)return '<div class="row">'+desc+'<button type="button" class="pt-confirm" data-for="'+item+'">'+t('Precizēt','Уточнить','Ask us')+'</button></div>';
        const content=desc+'<strong>'+escape(value)+'</strong>';
        return criteria.price!==null?'<button type="button" class="row pt-item" data-for="'+item+'">'+content+'</button>':'<div class="row">'+content+'</div>';
      };
      rows.innerHTML=(order.value ? subset.flatMap(c=>c.items.map(row=>({row,label:c.name,n:numeric(row[1])})))
        .sort((a,b)=>a.n===null?Number(b.n!==null):b.n===null?-1:(a.n-b.n)*Number(order.value))
        .map(r=>rowHTML(r.row,r.label,r.label)).join('') : subset.map(c=>`
        <details id="cat${c.id}" data-cat="${c.id}" ${search||c.id===selected?'open':''}>
          <summary>${escape(c.name)}</summary>
          ${c.items.map(row=>rowHTML(row,c.name)).join('')}
        </details>`).join('')) || `
        <p class="pt-empty">${text && !criteria.query.length && criteria.price===null?t('Ievadiet izstrādājumu vai summu eiro.','Введите название вещи или сумму в евро.','Enter an item or an amount in euros.'):suggestion(criteria)}</p>
        <button type="button" class="pt-all" data-pt="-1">${all}</button>`;
      if(criteria.price!==null && count>1){
        const hint=document.createElement('p');
        hint.className='pt-choice';
        hint.tabIndex=-1;
        hint.textContent=t('Lai jautātu meistaram, izvēlieties konkrētu rindu.','Для консультации выберите нужную услугу из списка.','Select a service below to ask the workshop about it.');
        rows.prepend(hint);
      }
      body.scrollTop=0;
      const params=new URLSearchParams();
      if(text)params.set('q',text);
      if(filter)params.set('kind',filter);
      if(order.value)params.set('order',order.value);
      setPath((selected>=0?'/'+keys[selected]:'')+(search?'?'+params:''));
    }
    body.onclick=event=>{
      const pick=event.target.closest('button[data-pt]');
      if(pick){
        selected=Number(pick.dataset.pt);
        if(pick.matches('.pt-all') && selected<0)input.value=kind.value=order.value='';
        draw();
        (get('#cat'+selected+' summary')||get('#rows summary')||body).focus({preventScroll:true});
      }else if(event.target.closest('[data-for]')){
        askItem(matching[Number(event.target.closest('[data-for]').dataset.for)]);
      }
      const summary=event.target.closest('#rows summary');
      if(summary && !input.value.trim() && !kind.value){
        const item=summary.parentElement;
        active=item.open?-1:Number(item.dataset.cat);
        selected=active;
        setPath(item.open?'':'/'+keys[active]);
      }
    };
    kind.onchange=order.onchange=input.oninput=draw;
    input.onkeydown=e=>{if(e.key==='Enter')input.blur();if(e.key==='Escape'){e.preventDefault();modal.close()}};
    reset.onclick=()=>{input.value=kind.value=order.value='';draw();input.focus()};
    if(restore){
      input.value=lastQuery;
      kind.value=lastKind;
      order.value=lastOrder;
    }else if(fromLink){
      const params=new URLSearchParams(location.hash.split('?')[1]||'');
      input.value=(params.get('q')||'').slice(0,100);
      kind.value=params.get('kind')||'';
      order.value=params.get('order')||'';
    }

    draw();
  }
  function route(){
    if(!isPrice()){
      if(modal.open && modal.querySelector('#tariff'))modal.close();
      return false;
    }
    const slug=location.hash.slice(prefix.length).split('?')[0];
    open(keys.indexOf(slug.slice(1)),true);
    return true;
  }
  return {open,route};
})();
function tariff(idx=-1){priceListUI.open(idx)}
function priceRoute(){return priceListUI.route()}
