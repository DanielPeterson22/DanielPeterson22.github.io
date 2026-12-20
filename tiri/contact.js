// Each draft lives only in this page's memory. No upload on file selection.
const consultDrafts = new Map();
function consult(mode,subject='') {
  const business = mode === 'business';
  const kind = business ? 'business' : 'personal';
  const address = 'info@tiri.lv', phone = '37126462035';
  const endpoint = location.protocol === 'https:' && document.documentElement.dataset.contact === 'enabled';
  const draft = consultDrafts.get(kind) || {company:'',reply:'',message:'',photos:[],consent:false,busy:false};
  if(subject && !draft.message.trim()) draft.message=t('Vēlos konsultāciju. ','Нужна консультация. ','I would like advice about ')+subject;
  consultDrafts.set(kind,draft);
  if (draft.busy && document.getElementById('consult') && modal.open) return;
  const track = channel => document.dispatchEvent(new CustomEvent('tiri:contact',{detail:{kind,channel}}));
  const title = business ? t('Uzņēmumiem','Для компаний','Business enquiry') : t('Konsultācija pēc foto','Консультация по фото','Photo consultation');
  const limits = t('Līdz 3 foto, kopā līdz 8 MB','До 3 фото, всего до 8 МБ','Up to 3 photos, 8 MB total');
  const manual = t('WhatsApp un e-pasta saites atver tikai tekstu. Pievienojiet foto pašā lietotnē un nospiediet “Sūtīt”.','Ссылки открывают только текст. Прикрепите фото в WhatsApp или почте и нажмите «Отправить».','These links open text only. Attach photos in WhatsApp or your email app and press Send.');
  const alternatives = `
    <small>${manual}</small>
    <div class="channels">
      <button type="button" class="btn" data-wa>WhatsApp</button>
      <button type="button" data-mail>${t('E-pasts','Эл. почта','Email')}</button>
    </div>
    <small>+371 26 462 035 · ${address}</small>`;
  openPanel(`
    <form id="consult" autocomplete="off" novalidate>
      <h2>${title}</h2>
      <p>${business ? t('Piedāvājam individuālas cenas, pasūtījumu grafiku un transportu uzņēmumiem.','Для компаний предусмотрены индивидуальные цены, условия и транспорт.','We arrange individual rates, service terms and transport for businesses.') : t('Pēc foto varam nosaukt aptuvenu cenu. Precīzu cenu noteiksim pēc apskates darbnīcā.', 'По фото назовём ориентировочную цену. Точную стоимость определим после осмотра в мастерской.', 'Photos help us estimate the cost. We confirm the price after inspecting the item in our workshop.')}</p>
      ${business ? `<label>${t('Uzņēmuma nosaukums','Название компании','Company name')}<input type="text" name="company" required maxlength="110" autocomplete="organization"></label>` : ''}
      ${business || endpoint ? `<label>${t('Tālrunis vai e-pasts','Телефон или почта','Phone or email')}<input type="text" name="reply" required maxlength="135" autocapitalize="off" spellcheck="false"></label>` : ''}
      <label>${business ? t('Pakalpojums, apjoms un biežums','Услуга, объём и частота','Service, volume and frequency') : t('Ko vēlaties tīrīt vai atjaunot?', 'Что нужно почистить или восстановить?', 'What would you like cleaned or restored?')}
        <textarea name="message" rows="3" maxlength="700" required placeholder="${business ? t('Piemēram, 50 kg gultas veļas divreiz nedēļā.','Например, 50 кг постельного белья дважды в неделю.','For example, 50 kg of bed linen twice a week.') : t('Piemēram, zamšādas jakai uz piedurknes ir traips.', 'Например, на рукаве замшевой куртки пятно.', 'For example, there’s a stain on my suede jacket sleeve.')}"></textarea>
      </label>
      <div>
        <div class="attachments">
          <label class="pick">${t('Pievienot foto','Добавить фото','Add photos')}<input type="file" accept="image/jpeg,image/png,image/webp" multiple></label>
          <small>${limits} · JPG, PNG, WebP</small>
        </div>
        <div class="previews"></div>
        <div role="status" data-files></div>
      </div>
      <label class="approval"><input type="checkbox" name="consent" required><span>${t('Piekrītu, ka Tīri.lv apstrādā manus datus un foto, lai atbildētu uz šo pieprasījumu.','Согласен на обработку моих данных и фото компанией Tīri.lv для ответа на запрос.','I agree to Tīri.lv using my details and photos to respond to this enquiry.')}</span></label>
      <button type="button" class="privacy" data-privacy>${t('Kā izmantojam jūsu datus','Как мы используем ваши данные','How we use your data')}</button>
      <div data-notice role="status" tabindex="-1"></div>
      ${endpoint ? `<div class="channels"><button class="btn" type="submit" data-send>${t('Nosūtīt pieprasījumu','Отправить заявку','Send enquiry')}</button></div>` : ''}
      <div data-native hidden>
        <div class="channels"><button class="btn" type="button" data-share>${t('Kopīgot foto un tekstu','Поделиться фото и текстом','Share photos and text')}</button></div>
        <small>${t('Izvēlieties WhatsApp (+371 26 462 035) vai e-pastu', 'Выберите WhatsApp (+371 26 462 035) или почту', 'Choose WhatsApp (+371 26 462 035) or email')} (${address}). ${t('Pirms nosūtīšanas pārbaudiet tekstu un foto.', 'Проверьте текст и фото перед отправкой.', 'Check the text and photos before sending.')}</small>
      </div>
      ${endpoint ? `<details><summary>${t('Citas saziņas iespējas','Другие способы связи','Other ways to contact us')}</summary>${alternatives}</details>` : alternatives}
      <div class="draft"><small>${t('Melnraksts saglabājas, līdz pārlādējat lapu vai aizverat cilni.','Черновик хранится до обновления страницы или закрытия вкладки.','The draft stays here until you refresh or close this tab.')}</small>
        <button type="button" data-clear>${t('Dzēst melnrakstu','Очистить черновик','Clear draft')}</button>
      </div>
    </form>`);
  const root = document.getElementById('consult');
  const get = selector => root.querySelector(selector);
  const notice = get('[data-notice]');
  const fields = root.elements;
  get('[data-privacy]').onclick = () => {
    sync();
    privacy();
    if (modal.open && !root.isConnected) {
      const back = document.createElement('button');
      back.type = 'button';
      back.className = 'btn';
      back.textContent = t('Atgriezties pie pieteikuma','Вернуться к заявке','Back to enquiry');
      back.onclick = () => consult(kind);
      modal.append(back);
    }
  };
  function sync() {
    for(const name of ['message','company','reply']) if(fields[name]) draft[name] = fields[name].value;
    draft.consent = fields.consent.checked;
  }
  for(const name of ['message','company','reply']) if(fields[name]) fields[name].value = draft[name];
  fields.consent.checked = draft.consent;
  root.oninput = e => {sync(); e.target.setCustomValidity?.(''); notice.textContent = '';};
  const text = () => [title,draft.company.trim(),draft.reply.trim(),draft.message.trim()].filter(Boolean).join('\n');
  const payload = () => ({files:draft.photos.map(p=>p.file),text:text()});
  function renderPhotos() {
    const list = get('.previews');
    list.replaceChildren();
    draft.photos.forEach(({file,url},i)=>{
      const btn = document.createElement('button');
      btn.type='button';
      btn.setAttribute('aria-label', t('Noņemt foto','Удалить фото','Remove photo')+' '+(i+1)+' '+file.name);
      btn.innerHTML='<img alt=""><span aria-hidden="true">×</span>';
      const image = btn.querySelector('img');
      image.alt=t('Foto','Фото','Photo')+' '+(i+1);
      image.onerror=()=>{
        if (!btn.isConnected) return;
        btn.click();
        get('[data-files]').textContent=t('Neizdevās atvērt foto. Izvēlieties citu failu.','Фото не открылось. Выберите другой файл.','Could not display this photo. Choose another file.');
      };
      image.src = url;
      btn.onclick = () => {
        URL.revokeObjectURL(url);
        draft.photos.splice(i,1);
        get('[data-files]').textContent='';
        renderPhotos();
        get('input[type=file]').focus();
      };
      list.append(btn);
    });
    let enabled = false;
    try { enabled = !!(draft.photos.length && navigator.share && navigator.canShare?.(payload())); } catch {}
    get('[data-native]').hidden = !enabled;
  }
  const input = get('input[type=file]');
  input.onchange = () => {
    const files = Array.from(input.files);
    input.value = '';
    const error = get('[data-files]');
    error.textContent='';
    if(!files.length) return;
    if(files.some(file=>!file.size || !['image/jpeg','image/png','image/webp'].includes(file.type))) {
      error.textContent=t('Izvēlieties JPG, PNG vai WebP foto.','Выберите фото JPG, PNG или WebP.','Choose JPG, PNG or WebP photos.');
      return;
    }
    const all = [...draft.photos.map(p=>p.file), ...files];
    if(all.length>3 || all.reduce((n,f)=>n+f.size,0)>8000000) {
      error.textContent=t('Foto nav pievienoti. ','Фото не добавлены. ','Photos were not added. ')+limits+'.';
      return;
    }
    if(files.some((f,i)=>[...draft.photos.map(p=>p.file),...files.slice(0,i)].some(p=>p.name===f.name && p.size===f.size && p.lastModified===f.lastModified))) {
      error.textContent=t('Foto jau ir pievienots. Izvēlieties citus foto.','Фото уже добавлено. Выберите другие фотографии.','Photo already added. Select different photos.');
      return;
    }
    for(const file of files) draft.photos.push({file,url:URL.createObjectURL(file)});
    renderPhotos();
  };
  renderPhotos();
  function valid() {
    sync();
    const required = t('Lūdzu, aizpildiet šo lauku.','Заполните это поле.','Please fill out this field.');
    for(const name of ['company','reply','message','consent']) {
      const field = fields[name];
      if(!field) continue;
      let error = '';
      if(name==='consent') {
        if(!draft.consent) error = t('Nepieciešama piekrišana.','Подтвердите согласие.','Please confirm your consent.');
      } else if(!draft[name].trim()) error=required;
      else if(name==='reply' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.reply.trim()) && !/^\+?[0-9]{7,15}$/.test(draft.reply.replace(/[ ()-]/g,''))) {
        error=t('Pārbaudiet tālruni vai e-pastu.','Проверьте телефон или почту.','Check your phone number or email.');
      }
      field.setCustomValidity(error);
      if(error) {field.reportValidity();return false;}
    }
    return true;
  }
  get('[data-wa]').onclick = () => {
    if(!valid()) return;
    track('whatsapp');
    window.open('https://wa.me/'+phone+'?text='+encodeURIComponent(text()),'_blank','noopener,noreferrer');
  };
  get('[data-mail]').onclick = () => {
    if(!valid()) return;
    track('email');
    location.href='mailto:'+address+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(text());
  };
  get('[data-share]').onclick = async () => {
    if(!valid()) return;
    try { await navigator.share(payload()); track('share'); }
    catch (error) { if (error.name !== 'AbortError') notice.textContent = manual; }
  };
  function clearDraft() {
    draft.photos.forEach(({url})=>URL.revokeObjectURL(url));
    consultDrafts.delete(kind);
  }
  get('[data-clear]').onclick = () => {clearDraft();consult(kind);};
  function lock(value) {
    draft.busy = value;
    for(const field of fields) field.disabled=value;
  }
  lock(draft.busy);
  root.onsubmit = async event => {
    event.preventDefault();
    if (draft.busy) return;
    if (!endpoint) { get('[data-wa]').click(); return; }
    if (!valid()) return;
    const data = new FormData(root);
    data.set('kind',kind);
    data.set('lang',t('lv','ru','en'));
    for(const {file} of draft.photos) data.append('photos[]',file);
    lock(true);
    function preventClose(e) { e.preventDefault(); }
    modal.addEventListener('cancel',preventClose);
    const closeButton = modal.querySelector('.close');
    if(closeButton) closeButton.disabled=true;
    const backdrop=modal.onclick;
    modal.onclick=null;
    notice.textContent=t('Nosūtām…','Отправляем…','Sending…');
    const controller = new AbortController();
    const timer=setTimeout(()=>controller.abort(),30000);
    try {
      const response = await fetch('/contact.php',{method:'POST',body:data,mode:'same-origin',credentials:'omit',redirect:'error',signal:controller.signal});
      if(!response.ok || (await response.json()).accepted !== true) throw Error();
      clearDraft();
      track('accepted');
      if(document.getElementById('consult')===root) {
        root.innerHTML=`<h2>${t('Paldies!','Спасибо!','Thank you!')}</h2><p role="status">${t('Jūsu pieprasījums pieņemts nosūtīšanai.','Заявка принята к отправке.','Your enquiry has been accepted for delivery.')}</p>`;
      }
    } catch {
      notice.textContent=t('Nosūtīšanu nevarēja apstiprināt. Izmantojiet WhatsApp vai e-pastu.', 'Не удалось подтвердить отправку. Напишите в WhatsApp или по почте.', 'We could not confirm submission. Please use WhatsApp or email.');
      get('details').open=true;
      notice.focus();
    } finally {
      clearTimeout(timer);
      lock(false);
      modal.removeEventListener('cancel',preventClose);
      if(closeButton) closeButton.disabled=false;
      modal.onclick=backdrop;
    }
  };
}
