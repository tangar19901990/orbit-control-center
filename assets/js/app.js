(() => {
  const modules = {
    agents: {title:"AI-агенти",description:"Створення, налаштування та контроль спеціалізованих агентів.",features:["Профілі агентів та їхні ролі","Вибір AI-моделі й доступних інструментів","Дозволи, автономність і ліміти","Журнал запусків та результатів"]},
    orchestrator: {title:"Оркестратор",description:"Центральний координатор, який розподілятиме завдання між агентами.",features:["Розбиття запиту на підзавдання","Побудова послідовностей виконання","Призначення агентів і моделей","Контроль результатів та помилок"]},
    browser: {title:"Хмарний браузер",description:"Віддалений браузер для контрольованої роботи з вебсайтами.",features:["Запуск ізольованої браузерної сесії","Вкладки, навігація та читання сторінок","Кліки, введення тексту й прокручування","Скріншоти та журнал браузерних дій"]},
    models: {title:"AI-моделі",description:"Єдина точка підключення та вибору AI-провайдерів.",features:["Підключення API-провайдерів","Ручний та автоматичний вибір моделі","Резервні моделі й обробка помилок","Ліміти, токени та контроль вартості"]},
    memory: {title:"Пам’ять і база",description:"Зберігання контексту, налаштувань і робочих даних ATLAS.",features:["Профіль і довготривала пам’ять","Пошук та керування записами","Історія змін і походження даних","Резервне копіювання та відновлення"]},
    tasks: {title:"Завдання та історія",description:"Єдина черга робіт і журнал виконання.",features:["Черга та пріоритети завдань","Стани виконання й прогрес","Результати, помилки та повторний запуск","Фільтри й пошук по історії"]},
    security: {title:"Безпека та підтвердження",description:"Контроль дозволів, секретів і критичних операцій.",features:["Підтвердження небезпечних дій","Керування доступом агентів","Безпечне зберігання API-ключів","Аудит дій та аварійна зупинка"]},
    analytics: {title:"Аналітика та витрати",description:"Прозорий облік використання моделей і хмарних ресурсів.",features:["Фактичні витрати за провайдерами","Використання токенів і лімітів","Історія ресурсного навантаження","Попередження про перевищення бюджету"]},
    settings: {title:"Налаштування",description:"Керування профілем, виглядом і підключеннями ATLAS.",features:["Тема інтерфейсу та мова","Профіль і параметри робочого простору","Підключення сервісів","Експорт налаштувань і діагностика"]}
  };
  const labels = {dashboard:"Головна",agents:"AI-агенти",orchestrator:"Оркестратор",browser:"Хмарний браузер",models:"AI-моделі",memory:"Пам’ять і база",tasks:"Завдання та історія",security:"Безпека",analytics:"Аналітика та витрати",settings:"Налаштування"};
  const navButtons = [...document.querySelectorAll("[data-page]")];
  const dashboardView = document.getElementById("page-dashboard");
  const placeholderView = document.getElementById("page-placeholder");
  const sidebar = document.getElementById("sidebar");
  const toast = document.getElementById("toast");
  let toastTimer;
  function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);}
  function openPage(page,updateHistory=true){
    const isDashboard=page==="dashboard";
    dashboardView.classList.toggle("active",isDashboard);
    placeholderView.classList.toggle("active",!isDashboard);
    if(!isDashboard){
      const data=modules[page]||modules.settings;
      document.getElementById("module-title").textContent=data.title;
      document.getElementById("module-description").textContent=data.description;
      document.getElementById("module-features").replaceChildren(...data.features.map(item=>{const li=document.createElement("li");li.textContent=item;return li;}));
    }
    document.getElementById("breadcrumb-current").textContent=labels[page]||"Головна";
    navButtons.forEach(button=>button.classList.toggle("active",button.dataset.page===page));
    sidebar.classList.remove("open");
    if(updateHistory&&location.hash!=="#"+page)history.pushState({page},"","#"+page);
    window.scrollTo({top:0,behavior:"smooth"});
  }
  navButtons.forEach(button=>button.addEventListener("click",()=>openPage(button.dataset.page)));
  document.querySelectorAll("[data-go]").forEach(button=>button.addEventListener("click",()=>openPage(button.dataset.go)));
  document.getElementById("menu-toggle").addEventListener("click",()=>sidebar.classList.toggle("open"));
  document.addEventListener("click",event=>{if(sidebar.classList.contains("open")&&!sidebar.contains(event.target)&&!event.target.closest("#menu-toggle"))sidebar.classList.remove("open");});
  const themeButton=document.getElementById("theme-toggle");
  function setTheme(theme){document.documentElement.dataset.theme=theme;themeButton.textContent=theme==="dark"?"☼":"☾";try{localStorage.setItem("atlas-theme",theme);}catch(_){}}
  let savedTheme="dark";try{savedTheme=localStorage.getItem("atlas-theme")||"dark";}catch(_){}setTheme(savedTheme==="light"?"light":"dark");
  themeButton.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));

  const roadmap = [
    {title:"Підготовка проєкту та резервування",status:"done",detail:"Окрема робоча гілка, резервна копія, аудит GCP. Основний проєкт збережено."},
    {title:"Інтерфейс ATLAS CLOUD",status:"done",detail:"Графітово-жовта тема, модулі, адаптивність iPhone/ПК, локальні чернетки та навігація."},
    {title:"Пульт прогресу ATLAS",status:"done",detail:"Віджет додано на сайт, адаптовано для мобільного та ПК, збірка й публікація пройшли успішно."},
    {title:"Firebase Authentication + Firestore",status:"active",detail:"Підготовлено firestore.rules.candidate, матрицю тестів і контракт даних Firestore. У фронтенді Firebase ще не реалізовано. Далі: налаштувати Firebase Emulator та перевірити правила; чинний firestore.rules і GCP не змінювалися."},
    {title:"Backend API на Cloud Run",status:"next",detail:"Підготувати FastAPI, конфігурацію, health-check та безпечний обмін із фронтендом."},
    {title:"Оркестратор і AI-агенти",status:"next",detail:"Черга завдань, розподіл роботи, ролі агентів, контроль результатів і повторні спроби."},
    {title:"Хмарний браузер",status:"next",detail:"Ізольовані браузерні сесії, Playwright/Chromium, навігація та контрольовані дії."},
    {title:"AI Model Router",status:"next",detail:"Підключення провайдерів, перемикання моделей, резервні маршрути та ліміти."},
    {title:"Пам’ять, безпека та підтвердження",status:"next",detail:"Пам’ять, Secret Manager, дозволи, підтвердження критичних дій та журнал аудиту."},
    {title:"Аналітика, витрати й запуск",status:"next",detail:"Облік використання, бюджетні обмеження, інтеграційні тести, резервування та приймання."}
  ];
  function renderRoadmap(){
    const done=roadmap.filter(item=>item.status==="done").length;
    const percent=Math.round(done/roadmap.length*100);
    const active=roadmap.find(item=>item.status==="active");
    const countText=done+" з "+roadmap.length+" етапів завершено";
    document.getElementById("progress-total-percent").textContent=percent+"%";
    document.getElementById("progress-launcher-percent").textContent=percent+"%";
    document.getElementById("progress-total-count").textContent=countText;
    document.getElementById("progress-track-fill").style.width=percent+"%";
    document.getElementById("progress-launcher-status").textContent=active?"В роботі: "+active.title:"Усі етапи завершено";
    const list=document.getElementById("progress-list");
    list.replaceChildren(...roadmap.map((item,index)=>{
      const article=document.createElement("article");
      article.className="progress-phase";
      article.dataset.status=item.status;
      const top=document.createElement("div");top.className="progress-phase-top";
      const marker=document.createElement("span");marker.className="progress-phase-marker";marker.textContent=item.status==="done"?"✓":String(index+1);
      const copy=document.createElement("div");copy.className="progress-phase-copy";
      const title=document.createElement("strong");title.textContent=item.title;
      const detail=document.createElement("small");detail.textContent=item.detail;
      copy.append(title,detail);
      const status=document.createElement("span");status.className="progress-status";status.textContent=item.status==="done"?"ЗРОБЛЕНО":item.status==="active"?"В РОБОТІ":"ПОПЕРЕДУ";
      top.append(marker,copy,status);article.appendChild(top);return article;
    }));
  }
  const progressToggle=document.getElementById("progress-toggle");
  const progressWidget=document.getElementById("progress-widget");
  function setProgressOpen(open){progressWidget.hidden=!open;progressToggle.setAttribute("aria-expanded",String(open));}
  progressToggle.addEventListener("click",()=>setProgressOpen(progressWidget.hidden));
  document.getElementById("progress-close").addEventListener("click",()=>setProgressOpen(false));
  document.addEventListener("keydown",event=>{if(event.key==="Escape")setProgressOpen(false);});
  renderRoadmap();

  const draftsKey="atlas-local-drafts-v1";
  function readDrafts(){try{return JSON.parse(localStorage.getItem(draftsKey)||"[]");}catch(_){return[];}}
  function renderDrafts(){
    const drafts=readDrafts();const panel=document.getElementById("drafts-panel");const list=document.getElementById("draft-list");
    panel.hidden=drafts.length===0;list.replaceChildren();
    drafts.slice().reverse().forEach(draft=>{const li=document.createElement("li");li.textContent=draft.text;const small=document.createElement("small");small.textContent="Локальна чернетка · "+new Date(draft.createdAt).toLocaleString("uk-UA");li.appendChild(small);list.appendChild(li);});
  }
  document.getElementById("draft-form").addEventListener("submit",event=>{
    event.preventDefault();const input=document.getElementById("task-input");const text=input.value.trim();if(!text)return;
    const drafts=readDrafts();drafts.push({text,createdAt:new Date().toISOString()});
    try{localStorage.setItem(draftsKey,JSON.stringify(drafts.slice(-30)));input.value="";renderDrafts();notify("Чернетку збережено лише на цьому пристрої.");}
    catch(_){notify("Не вдалося зберегти чернетку в локальному сховищі.");}
  });
  document.getElementById("clear-drafts").addEventListener("click",()=>{try{localStorage.removeItem(draftsKey);}catch(_){}renderDrafts();notify("Локальні чернетки очищено.");});
  renderDrafts();
  const initial=location.hash.slice(1);openPage(labels[initial]?initial:"dashboard",false);
  window.addEventListener("popstate",()=>{const page=location.hash.slice(1);openPage(labels[page]?page:"dashboard",false);});
  if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
})();