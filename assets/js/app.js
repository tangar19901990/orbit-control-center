(() => {
  const translations = {
    uk: {
      localShell: "ЛОКАЛЬНА ОБОЛОНКА",
      eyebrow: "ПЕРСОНАЛЬНИЙ КОМАНДНИЙ ЦЕНТР",
      heroLine1: "Твій простір для",
      heroLine2: "великих задач.",
      intro: "Єдина точка керування дослідженнями, ідеями та робочими процесами.",
      systemStatus: "СТАН СИСТЕМИ",
      systemStatusTitle: "Стан ATLAS",
      shellReady: "Оболонка готова",
      status: "Інтерфейс завантажено. Дані та AI ще не підключені.",
      notConnected: "Це початкова оболонка. Хмарна пам’ять, база даних та AI ще не підключені.",
      workspace: "РОБОЧИЙ ПРОСТІР",
      modules: "Робочі модулі",
      orchestratorDescription: "Керування задачами та AI-агентами",
      browserAgent: "Browser Agent",
      browserDescription: "Хмарний браузер для контрольованих дій",
      planned: "Планується",
      otherModules: "Інші модулі",
      laterDescription: "Підключатимуться окремими етапами",
      later: "Пізніше",
      footerNote: "Твої рішення — останнє слово.",
      switchLabel: "Переключить на русский"
    },
    ru: {
      localShell: "ЛОКАЛЬНАЯ ОБОЛОЧКА",
      eyebrow: "ПЕРСОНАЛЬНЫЙ КОМАНДНЫЙ ЦЕНТР",
      heroLine1: "Твоё пространство для",
      heroLine2: "больших задач.",
      intro: "Единая точка управления исследованиями, идеями и рабочими процессами.",
      systemStatus: "СОСТОЯНИЕ СИСТЕМЫ",
      systemStatusTitle: "Состояние ATLAS",
      shellReady: "Оболочка готова",
      status: "Интерфейс загружен. Данные и AI ещё не подключены.",
      notConnected: "Это начальная оболочка. Облачная память, база данных и AI ещё не подключены.",
      workspace: "РАБОЧЕЕ ПРОСТРАНСТВО",
      modules: "Рабочие модули",
      orchestratorDescription: "Управление задачами и AI-агентами",
      browserAgent: "Browser Agent",
      browserDescription: "Облачный браузер для контролируемых действий",
      planned: "Планируется",
      otherModules: "Другие модули",
      laterDescription: "Будут подключаться отдельными этапами",
      later: "Позже",
      footerNote: "Последнее слово всегда за тобой.",
      switchLabel: "Переключить на украинский"
    }
  };

  const status = document.getElementById("app-status");
  const languageButton = document.getElementById("language-switch");
  let language = "uk";

  try {
    const saved = localStorage.getItem("atlas-language");
    if (saved === "uk" || saved === "ru") language = saved;
  } catch (_) {}

  function applyLanguage() {
    const dictionary = translations[language];
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.textContent = dictionary[key];
    });
    if (status) status.textContent = dictionary.status;
    if (languageButton) {
      languageButton.textContent = language === "uk" ? "RU" : "UA";
      languageButton.setAttribute("aria-label", dictionary.switchLabel);
      languageButton.setAttribute("title", dictionary.switchLabel);
    }
  }

  if (languageButton) {
    languageButton.addEventListener("click", () => {
      language = language === "uk" ? "ru" : "uk";
      try { localStorage.setItem("atlas-language", language); } catch (_) {}
      applyLanguage();
    });
  }

  applyLanguage();

  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.warn("ATLAS offline support could not be registered:", error);
      });
    });
  }
})();