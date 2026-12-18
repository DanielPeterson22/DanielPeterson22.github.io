function consult() {
  const email = 'tiri@info.lv';
  const phone = '37126462035';
  const attach = t('Pievienojiet foto pašā vēstulē vai WhatsApp sarakstē.', 'Прикрепите фото в письме или в чате WhatsApp.', 'Attach photos in the email or WhatsApp chat.');
  const native = !!(navigator.share && navigator.canShare);
  const title = t('Konsultācija pēc foto','Консультация по фото','Photo consultation');
  openPanel(`
    <style>
      #consult{display:grid;gap:18px;text-align:left;min-width:0}
      #consult :is(h2,p){margin:0}
      #consult :is(label,small){font:inherit;font-size:14px;line-height:1.55}
      #consult small{display:block;color:#62564d;font-size:13px;overflow-wrap:anywhere}
      #consult textarea{display:block;width:100%;margin-top:7px;box-sizing:border-box;font:inherit;font-size:16px;line-height:1.45;color:inherit;background:transparent;border:1px solid #bdb1a5;border-radius:0;padding:14px;resize:vertical}
      #consult .photos{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
      #consult .pick{position:relative;cursor:pointer;padding:9px 14px;border:1px solid currentColor}
      #consult .pick:focus-within{outline:2px solid currentColor;outline-offset:3px}
      #consult input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}
      #consult .channels{display:flex;gap:12px 25px;flex-wrap:wrap;align-items:center;border-top:1px solid #d5ccc2;padding-top:13px}
      #consult a{display:inline-flex;align-items:center;min-height:44px;color:inherit;text-decoration:underline;text-underline-offset:5px;font-size:15px}
      #consult .photos button{font-size:14px;text-decoration:underline;text-underline-offset:4px}
      #consult [hidden]{display:none}
    </style>
    <div id="consult">
      <h2>${title}</h2>
      <p>${t('Pēc foto varam nosaukt aptuvenu cenu. Precīzu cenu noteiksim pēc apskates darbnīcā.', 'По фото назовём ориентировочную цену. Точную стоимость определим после осмотра в мастерской.', 'Photos help us estimate the cost. We confirm the price after inspecting the item in our workshop.')}</p>
      <label>${t('Ko vēlaties tīrīt vai atjaunot?', 'Что нужно почистить или восстановить?', 'What would you like cleaned or restored?')}
        <textarea rows="3" maxlength="850" placeholder="${t('Piemēram, zamšādas jakai uz piedurknes ir traips.', 'Например, на рукаве замшевой куртки пятно.', 'For example, there’s a stain on my suede jacket sleeve.')}"></textarea>
      </label>
      ${native ? `
        <div class="photos">
          <label class="pick">+ ${t('Pievienot foto','Добавить фото','Add photos')}<input type="file" accept="image/*" multiple></label>
          <button type="button" data-clear hidden>${t('Noņemt foto','Убрать фото','Remove photos')}</button>
        </div>
        <small aria-live="polite" data-info>${t('Pievienojiet kopskatu un bojājumu tuvplānā.', 'Покажите вещь целиком и повреждение крупным планом.', 'Include the whole item and a close-up of the damage.')}</small>
        <button type="button" class="btn" data-share hidden>${t('Kopīgot foto un tekstu','Поделиться фото и текстом','Share photos and text')}</button>
        <small data-help hidden>${t('Izvēlieties WhatsApp (+371 26 462 035) vai e-pastu', 'Выберите WhatsApp (+371 26 462 035) или почту', 'Choose WhatsApp (+371 26 462 035) or email')} (${email}). ${t('Pirms nosūtīšanas pārbaudiet tekstu un foto.', 'Проверьте текст и фото перед отправкой.', 'Check the text and photos before sending.')}</small>
      ` : ''}
      <div class="channels">
        <a data-wa target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a data-mail>${email}</a>
      </div>
      <small>${t('Šīs saites pārnes tikai tekstu.', 'Ссылки переносят только текст.', 'These links transfer text only.')} ${attach}</small>
    </div>`);
  const root = document.getElementById('consult');
  const get = selector => root.querySelector(selector);
  const field = get('textarea');
  const text = () => field.value.trim() || t('Labdien! Vēlos uzzināt aptuvenās izmaksas.', 'Здравствуйте! Хотелось бы узнать примерную стоимость.', 'Hello, could you give me an estimate?');
  function links() {
    const body = encodeURIComponent(text());
    get('[data-wa]').href = 'https://wa.me/' + phone + '?text=' + body;
    get('[data-mail]').href = 'mailto:' + email + '?subject=' + encodeURIComponent(title) + '&body=' + body;
  }
  links();
  field.oninput = links;
  if (!native) return;
  const input = get('input'), clear = get('[data-clear]'), share = get('[data-share]'), info = get('[data-info]');
  const hint = info.textContent;
  const payload = () => ({files: Array.from(input.files), text: text()});
  function refresh() {
    const files = Array.from(input.files);
    const ok = files.length && files.every(f => f.type.startsWith('image/')) && navigator.canShare(payload());
    clear.hidden = !files.length;
    get('[data-help]').hidden = share.hidden = !ok;
    info.textContent = !files.length ? hint : ok ? files.map(f => f.name).join(' · ') : attach;
  }
  input.onchange = refresh;
  clear.onclick = () => { input.value = ''; refresh(); input.focus(); };
  share.onclick = async () => {
    try { await navigator.share(payload()); }
    catch (error) { if (error.name !== 'AbortError') info.textContent = attach; }
  };
}
