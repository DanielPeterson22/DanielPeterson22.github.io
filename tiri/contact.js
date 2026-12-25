// Each draft lives only in this page's memory. No upload on file selection.
const consultDrafts = new Map();
function consult(mode,subject='') {
  const business = mode === 'business';
  const kind = business ? 'business' : 'personal';
  const address = 'info@tiri.lv', phone = '37126462035';
  const endpoint = location.protocol === 'https:' && document.documentElement.dataset.contact === 'enabled';
  subject = String(subject||'').trim().slice(0,200);
  const key = kind+'|'+subject;
  const draft = consultDrafts.get(key) || {town:'',street:'',extra:'',volume:'',frequency:'',company:'',reply:'',message:'',photos:[],consent:false,busy:false};
  if(subject && !consultDrafts.has(key)) draft.message=t('Vēlos konsultāciju. ','Нужна консультация. ','I would like advice about ')+subject;
  consultDrafts.set(key,draft);
  if (draft.busy && document.getElementById('consult') && modal.open) return;
  const track = channel => document.dispatchEvent(new CustomEvent('tiri:contact',{detail:{kind,channel}}));
  const title = business ? t('Uzņēmumiem','Для компаний','Business enquiry') : t('Konsultācija pēc foto','Консультация по фото','Photo consultation');
  const limits = t('Līdz 3 foto, kopā līdz 8 MB','До 3 фото, всего до 8 МБ','Up to 3 photos, 8 MB total');
  const manual = t('Pievienojiet foto WhatsApp vai e-pastā pirms nosūtīšanas.','Прикрепите фото в WhatsApp или письме перед отправкой.','Attach your photos in WhatsApp or your email app before sending.');
  const volume=t('Apjoms (kg mēnesī)','Объём (кг в месяц)','Volume (kg per month)');
  const frequency=t('Biežums','Частота','Frequency');
  const alternatives = `
    <div class="via">
      <p>${business?t('Nosūtiet pieprasījumu izvēlētajā lietotnē.','Отправьте запрос в выбранном приложении.','Send your enquiry in the app you choose.'):manual}</p>
      <div class="channels">
        <button type="button" class="btn" data-wa>WhatsApp</button>
        <button type="button" data-mail>${t('E-pasts','Эл. почта','Email')}</button>
      </div>
      <small><a href="tel:+${phone}">+371 26 462 035</a><a href="mailto:${address}">${address}</a></small>
    </div>`;
  let native=false;
  try {
    native=!endpoint && !!navigator.share && navigator.canShare?.({files:[new File(['test'],'test.jpg',{type:'image/jpeg'})]});
  } catch {}
  const picker=`<div>
        <div class="attachments">
          <label class="pick">${t('Pievienot foto','Добавить фото','Add photos')}<input type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" multiple></label>
          <small>${limits} · JPG, PNG, WebP, HEIC</small>
        </div>
        <div class="previews"></div>
        <div role="status" data-files></div>
      </div>
`;
  openPanel(`
    <form id="consult" method="post" autocomplete="off" novalidate>
      <h2>${title}</h2>
      <p>${business ? t('Piedāvājam individuālas cenas, pasūtījumu grafiku un transportu uzņēmumiem.','Для компаний предусмотрены индивидуальные цены, условия и транспорт.','We arrange individual rates, service terms and transport for businesses.') : t('Nofotografējiet visu lietu un bojāto vietu tuvplānā. Aptuvenu cenu pateiksim pēc foto, precīzu — pēc apskates darbnīcā.', 'Снимите вещь целиком и повреждение крупным планом. По фото оценим стоимость, точную цену назовём после осмотра в мастерской.', 'Take one photo of the whole item and a close-up of the affected area. We can estimate the cost from photos and confirm it after inspection at the workshop.')}</p>
      ${business ? `<label>${t('Uzņēmuma nosaukums','Название компании','Company name')}<input type="text" name="company" required maxlength="110" autocomplete="organization"></label>
        <div class="orderSpecs">
          <label>${t('Pilsēta vai novads','Город или край','Town or municipality')}<input type="text" name="town" autocomplete="address-level2" required maxlength="80"></label>
          <label>${t('Pakalpojuma adrese','Адрес обслуживания','Service address')}<input type="text" name="street" autocomplete="address-line1" required maxlength="160"></label>
        </div>
        <small>${t('Adrese vajadzīga transporta izmaksu aprēķinam.','По адресу рассчитаем стоимость перевозки.','We use the address to estimate transport costs.')}</small>
        <div class="orderSpecs">
          <label>${volume}<input type="text" name="volume" maxlength="48" placeholder="${t('50 kg mēnesī','50 кг в месяц','50 kg per month')}"></label>
          <label>${frequency}<input type="text" name="frequency" maxlength="64" placeholder="${t('Reizi nedēļā','Раз в неделю','Weekly')}"></label>
        </div>` : ''}
      ${endpoint || business ? `<label>${t('Tālrunis vai e-pasts','Телефон или почта','Phone or email')}<input type="text" name="reply" required maxlength="135" autocapitalize="off" spellcheck="false"></label>` : ''}
      <label>${business ? t('Pakalpojums','Услуга','Service') : t('Ziņa meistaram', 'Сообщение мастеру', 'Message for the specialist')}${endpoint || business ? '' : ' · '+t('pēc izvēles','по желанию','optional')}
        <textarea name="message" rows="2" maxlength="${business?520:700}" ${endpoint||business?'required':''} placeholder="${business ? t('Gultas veļas mazgāšana un gludināšana','Стирка и глажка постельного белья','Washing and pressing bed linen') : t('Piemēram, zamšādas jakai uz piedurknes ir traips.', 'Например, на рукаве замшевой куртки пятно.', 'For example, there’s a stain on my suede jacket sleeve.')}"></textarea>
      </label>
      ${business ? `<label>${t('Papildu informācija (pēc izvēles)','Дополнительно (по желанию)','Additional information (optional)')}<textarea name="extra" rows="2" maxlength="240"></textarea></label>` : ''}
      ${endpoint ? `<input type="text" name="website" tabindex="-1" aria-hidden="true" autocomplete="off" hidden>${picker}
      <label class="approval"><input type="checkbox" name="consent" required><span>${t('Piekrītu, ka Tīri.lv apstrādā manus datus un foto, lai atbildētu uz šo pieprasījumu.','Согласен на обработку моих данных и фото компанией Tīri.lv для ответа на запрос.','I agree to Tīri.lv using my details and photos to respond to this enquiry.')}</span></label>
      ` : alternatives}
      <div data-notice role="status" tabindex="-1"></div>
      ${endpoint ? `<div class="channels"><button class="btn" type="submit" data-send>${t('Nosūtīt pieprasījumu','Отправить заявку','Send enquiry')}</button></div>
        <details><summary>${t('Citas saziņas iespējas','Другие способы связи','Other ways to contact us')}</summary>${alternatives}</details>` : ''}
      ${native ? `<details class="shareOption">
        <summary>${t('Kopīgot foto un tekstu','Поделиться фото и текстом','Share photos and text')}</summary>
        <small>${t('Izvēlieties saņēmēju ierīces izvēlnē.','Выберите получателя в меню устройства.','Choose the recipient in the share menu.')} +371 26 462 035 · ${address}</small>
        ${picker}
        <div class="channels"><button class="btn" type="button" data-share hidden>${t('Atvērt kopīgošanas izvēlni','Открыть меню «Поделиться»','Open share menu')}</button></div>
      </details>` : ''}
      <div class="draft">
        <button type="button" class="privacy" data-privacy>${t('Privātums','Конфиденциальность','Privacy')}</button>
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
      back.onclick = () => consult(kind,subject);
      modal.append(back);
    }
  };
  function sync() {
    for(const name of ['message','company','reply','town','street','extra','volume','frequency']) if(fields[name]) draft[name] = fields[name].value;
    if(fields.consent) draft.consent = fields.consent.checked;
  }
  for(const name of ['message','company','reply','town','street','extra','volume','frequency']) if(fields[name]) fields[name].value = draft[name];
  if(fields.consent) fields.consent.checked = draft.consent;
  root.oninput = e => {draft.id=null;sync(); e.target.setCustomValidity?.(''); notice.textContent = '';};
  const description = () => [draft.message.trim(),draft.volume.trim() && volume+' '+draft.volume.trim(),draft.frequency.trim() && frequency+' '+draft.frequency.trim()].filter(Boolean).join('\n');
  const text = () => [title,draft.company.trim(),business && t('Adrese','Адрес','Address')+' · '+draft.town.trim()+', '+draft.street.trim(),draft.reply.trim(),description(),draft.extra.trim()].filter(Boolean).join('\n');
  const payload = () => ({files:draft.photos.map(p=>p.file),text:text()});
  const share = get('[data-share]');
  if(share) share.onclick=async()=>{
    if(!valid()) return;
    try {
      if(!navigator.canShare(payload())) throw new Error();
      await navigator.share(payload());
      track('share');
    }catch(error){if(error.name!=='AbortError') get('[data-files]').textContent=manual;}
  };
  function renderPhotos() {
    if(share) {
      share.hidden=!draft.photos.length;
      if(draft.photos.length) get('.shareOption').open=true;
    }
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
        if(/\.hei[cf]$/i.test(file.name)||/^image\/hei[cf]/.test(file.type)){
          image.remove();btn.prepend('HEIC');return;
        }
        btn.click();
        get('[data-files]').textContent=t('Neizdevās atvērt foto. Izvēlieties citu failu.','Фото не открылось. Выберите другой файл.','Could not display this photo. Choose another file.');
      };
      image.src = url;
      btn.onclick = () => {
        URL.revokeObjectURL(url);
        draft.id=null;draft.photos.splice(i,1);
        get('[data-files]').textContent='';
        renderPhotos();
        get('input[type=file]').focus();
      };
      list.append(btn);
    });
  }
  const input = get('input[type=file]');
  if(input) input.onchange = () => {
    const files = Array.from(input.files);
    input.value = '';
    const error = get('[data-files]');
    error.textContent='';
    if(!files.length) return;
    if(files.some(file=>!file.size || (!['image/jpeg','image/png','image/webp','image/heic','image/heif'].includes(file.type) && !/\.hei[cf]$/i.test(file.name)))) {
      error.textContent=t('Izvēlieties JPG, PNG, WebP vai HEIC foto.','Выберите фото JPG, PNG, WebP или HEIC.','Choose JPG, PNG, WebP or HEIC photos.');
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
    draft.id=null;for(const file of files) draft.photos.push({file,url:URL.createObjectURL(file)});
    renderPhotos();
  };
  if(input) renderPhotos();
  function valid() {
    sync();
    const required = t('Lūdzu, aizpildiet šo lauku.','Заполните это поле.','Please fill out this field.');
    for(const name of ['company','town','street','reply','message','consent']) {
      const field = fields[name];
      if(!field || !field.required) continue;
      let error = '';
      if(name==='consent') {
        if(!draft.consent) error = t('Nepieciešama piekrišana.','Подтвердите согласие.','Please confirm your consent.');
      } else if(!draft[name].trim()) error=required;
      else if(name==='reply' && !/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,63}$/.test(draft.reply.trim()) && !/^\+?[0-9]{7,15}$/.test(draft.reply.trim().replace(/[ ()-]/g,''))) {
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
  function clearDraft() {
    draft.photos.forEach(({url})=>URL.revokeObjectURL(url));
    consultDrafts.delete(key);
  }
  get('[data-clear]').onclick = () => {
    clearDraft();
    draft.message=draft.town=draft.street=draft.extra=draft.company=draft.reply=draft.frequency=draft.volume='';
    draft.photos=[];draft.consent=false;draft.id=null;
    consultDrafts.set(key,draft);
    consult(kind,subject);
    document.querySelector('#consult textarea').focus();
  };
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
    data.set('message',draft.message.trim());
    draft.id = draft.id || (crypto.randomUUID?.() || 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{
      const n=crypto.getRandomValues(new Uint8Array(1))[0]&15;
      return (c==='x'?n:(n&3)|8).toString(16);
    })); data.set('request_id',draft.id);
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
    const timer=setTimeout(()=>controller.abort(),60000);
    try {
      const response = await fetch('/api/contact',{method:'POST',body:data,mode:'same-origin',credentials:'omit',redirect:'error',signal:controller.signal});
      const result=await response.json();
      if(!response.ok || result.accepted !== true) throw Error(String(response.status));
      clearDraft();
      track('accepted');
      if(document.getElementById('consult')===root) {
        root.innerHTML=`<h2>${t('Paldies!','Спасибо!','Thank you!')}</h2><p role="status">${t('Jūsu pieprasījums pieņemts nosūtīšanai.','Заявка принята к отправке.','Your enquiry has been accepted for delivery.')}</p>`;
      }
    } catch (error) {
      notice.textContent=error.message==='429' ? t('Pārāk daudz pieprasījumu. Mēģiniet pēc 10 minūtēm vai sazinieties ar mums.','Слишком много попыток. Повторите через 10 минут или свяжитесь с нами.','Too many attempts. Try again in 10 minutes or contact us directly.') : error.message==='415' ? t('Neizdevās nolasīt foto. Izmēģiniet JPG.','Не удалось прочитать фото. Попробуйте JPG.','Cannot read the photo. Try JPG.') : t('Nosūtīšanu nevarēja apstiprināt. Izmantojiet WhatsApp vai e-pastu.', 'Не удалось подтвердить отправку. Напишите в WhatsApp или по почте.', 'We could not confirm submission. Please use WhatsApp or email.');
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
