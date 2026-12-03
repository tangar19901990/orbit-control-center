(() => {
  const status = document.getElementById("app-status");
  if (status) status.textContent = "Інтерфейс завантажено. Дані та AI ще не підключені.";

  if ("serviceWorker" in navigator && window.isSecureContext) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.warn("ORBIT offline support could not be registered:", error);
      });
    });
  }
})();