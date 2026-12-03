(() => {
  const KEY="orbit-scout-offers-v1";
  const dictionaries={
    uk:{back:"← До головної",eyebrow:"МОДУЛЬ ПОШУКУ ТА ОБЛІКУ",intro:"Зберігай пропозиції, порівнюй ціни та фіксуй власні рішення.",newOffer:"НОВА ПРОПОЗИЦІЯ",addOffer:"Додати пропозицію",title:"Назва *",titlePlaceholder:"Наприклад, шина 385/65 R22.5",price:"Ціна",currency:"Валюта",url:"Посилання",note:"Примітка",notePlaceholder:"Стан, місто, продавець...",save:"Зберегти пропозицію",yourOffers:"ТВОЇ ЗНАХІДКИ",offers:"Пропозиції",allStatuses:"Усі статуси",interesting:"Цікаво",bought:"Куплено",rejected:"Відхилено",newest:"Спочатку нові",priceAsc:"Ціна: від дешевих",priceDesc:"Ціна: від дорогих",searchPlaceholder:"Пошук за назвою або приміткою",empty:"Поки немає пропозицій. Додай першу вище.",localOnly:"Дані зберігаються лише на цьому пристрої.",saved:"Пропозицію збережено.",invalidUrl:"Введи коректне посилання, яке починається з https:// або http://.",delete:"Видалити",open:"Відкрити оголошення",status:"Статус",confirmDelete:"Видалити цю пропозицію?",noPrice:"Ціна не вказана",date:"Додано"},
    ru:{back:"← На главную",eyebrow:"МОДУЛЬ ПОИСКА И УЧЁТА",intro:"Сохраняй предложения, сравнивай цены и фиксируй собственные решения.",newOffer:"НОВОЕ ПРЕДЛОЖЕНИЕ",addOffer:"Добавить предложение",title:"Название *",titlePlaceholder:"Например, шина 385/65 R22.5",price:"Цена",currency:"Валюта",url:"Ссылка",note:"Примечание",notePlaceholder:"Состояние, город, продавец...",save:"Сохранить предложение",yourOffers:"ТВОИ НАХОДКИ",offers:"Предложения",allStatuses:"Все статусы",interesting:"Интересно",bought:"Куплено",rejected:"Отклонено",newest:"Сначала новые",priceAsc:"Цена: сначала дешёвые",priceDesc:"Цена: сначала дорогие",searchPlaceholder:"Поиск по названию или примечанию",empty:"Пока нет предложений. Добавь первое выше.",localOnly:"Данные хранятся только на этом устройстве.",saved:"Предложение сохранено.",invalidUrl:"Введи корректную ссылку, начинающуюся с https:// или http://.",delete:"Удалить",open:"Открыть объявление",status:"Статус",confirmDelete:"Удалить это предложение?",noPrice:"Цена не указана",date:"Добавлено"}
  };
  const $=id=>document.getElementById(id);
  let lang="uk";
  try{lang=localStorage.getItem("orbit-language")==="ru"?"ru":"uk"}catch(e){}
  let offers=[];
  try{const parsed=JSON.parse(localStorage.getItem(KEY)||"[]");if(Array.isArray(parsed))offers=parsed.filter(x=>x&&typeof x.title==="string"&&typeof x.id==="string");}catch(e){console.warn("SCOUT storage read failed",e);}
  const t=key=>dictionaries[lang][key]||key;
  const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function applyLanguage(){document.documentElement.lang=lang;document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;el.textContent=t(key)});document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));$("language-switch").textContent=lang==="uk"?"RU":"UA";render();}
  function persist(){try{localStorage.setItem(KEY,JSON.stringify(offers));return true}catch(e){console.error("SCOUT storage write failed",e);return false}}
  function render(){
    const query=$("search").value.trim().toLocaleLowerCase();const status=$("status-filter").value;const sort=$("sort").value;
    let rows=offers.filter(o=>(status==="all"||o.status===status)&&(!query||(o.title+" "+(o.note||"")).toLocaleLowerCase().includes(query)));
    rows.sort((a,b)=>sort==="newest"?b.createdAt-a.createdAt:sort==="priceAsc"?(a.price??Infinity)-(b.price??Infinity):(b.price??-Infinity)-(a.price??-Infinity));
    $("offer-count").textContent=String(offers.length);$("empty-state").classList.toggle("hidden",rows.length>0);
    $("offers-list").innerHTML=rows.map(o=>{
      const price=o.price===null?t("noPrice"):(new Intl.NumberFormat(lang==="uk"?"uk-UA":"ru-RU",{maximumFractionDigits:2}).format(o.price)+" "+o.currency);
      const date=new Date(o.createdAt).toLocaleDateString(lang==="uk"?"uk-UA":"ru-RU");
      const safeUrl=o.url&&/^https?:\/\//i.test(o.url)?o.url:"";
      return '<article class="offer-card"><div class="offer-top"><h3 class="offer-title">'+escapeHtml(o.title)+'</h3></div><p class="offer-price">'+escapeHtml(price)+'</p>'+(o.note?'<p class="offer-note">'+escapeHtml(o.note)+'</p>':"")+(safeUrl?'<a class="offer-link" href="'+escapeHtml(safeUrl)+'" target="_blank" rel="noopener noreferrer">'+t("open")+' ↗</a>':"")+'<p class="offer-meta">'+t("date")+": "+date+'</p><div class="offer-actions"><select data-status-id="'+escapeHtml(o.id)+'" aria-label="'+t("status")+'"><option value="interesting" '+(o.status==="interesting"?"selected":"")+'>'+t("interesting")+'</option><option value="bought" '+(o.status==="bought"?"selected":"")+'>'+t("bought")+'</option><option value="rejected" '+(o.status==="rejected"?"selected":"")+'>'+t("rejected")+'</option></select><button class="delete" type="button" data-delete-id="'+escapeHtml(o.id)+'">'+t("delete")+'</button></div></article>';
    }).join("");
    document.querySelectorAll("[data-status-id]").forEach(el=>el.addEventListener("change",()=>{const item=offers.find(x=>x.id===el.dataset.statusId);if(item){item.status=el.value;persist();}}));
    document.querySelectorAll("[data-delete-id]").forEach(el=>el.addEventListener("click",()=>{if(confirm(t("confirmDelete"))){offers=offers.filter(x=>x.id!==el.dataset.deleteId);persist();render();}}));
  }
  $("language-switch").addEventListener("click",()=>{lang=lang==="uk"?"ru":"uk";try{localStorage.setItem("orbit-language",lang)}catch(e){}applyLanguage();});
  $("offer-form").addEventListener("submit",event=>{
    event.preventDefault();const title=$("offer-title").value.trim();const rawPrice=$("offer-price").value;const price=rawPrice===""?null:Number(rawPrice);const url=$("offer-url").value.trim();
    if(!title|| (rawPrice!==""&&(!Number.isFinite(price)||price<0)))return;
    if(url&&!/^https?:\/\//i.test(url)){$("form-message").textContent=t("invalidUrl");return;}
    offers.unshift({id:typeof crypto!=="undefined"&&crypto.randomUUID?crypto.randomUUID():String(Date.now())+"-"+Math.random().toString(36).slice(2),title,price,currency:$("offer-currency").value,url,note:$("offer-note").value.trim(),status:"interesting",createdAt:Date.now()});
    if(persist()){$("offer-form").reset();$("form-message").textContent=t("saved");}else{$("form-message").textContent=lang==="uk"?"Не вдалося зберегти дані в пам’яті браузера. Перевір налаштування Safari.":"Не удалось сохранить данные в памяти браузера. Проверь настройки Safari.";}render();
  });
  ["search","status-filter","sort"].forEach(id=>$(id).addEventListener(id==="search"?"input":"change",render));
  applyLanguage();
})();