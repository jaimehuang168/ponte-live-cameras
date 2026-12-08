"use strict";

const translations = {
  pt: {
    htmlLang: "pt-BR",
    documentTitle: "Ponte da Amizade ao vivo",
    title: "Ponte da Amizade",
    language: "Idioma",
    closeWindow: "Fechar janela",
    closeHint: "O navegador bloqueou o fechamento automático. Saindo desta tela...",
    chooseCamera: "Escolher câmera",
    customsLink: "Alfândega paraguaia",
    intersectionLink: "Cruzamento no centro de CDE",
    bridgeDeck: "Pista da Ponte da Amizade",
    brazilAccess: "Acesso à aduana de Foz",
    catveSite: "Site da CATVE",
    customs: "Alfândega de Ciudad del Este",
    customsTitle: "Vista da alfândega de Ciudad del Este",
    intersection: "Ruta Internacional · Ciudad del Este",
    intersectionTitle: "Trânsito no cruzamento da Ruta Internacional, no centro de Ciudad del Este",
    openPlayer: "Abrir esta câmera em nova aba",
    other: "Outras câmeras",
    bridge: "Vista giratória da ponte",
    brasil: "Sentido Brasil · Portal da Cidade",
    paraguai: "Sentido Paraguai · Portal da Cidade",
    providerNote: "Se o Portal da Cidade mostrar “VOLTAMOS EM INSTANTES”, a transmissão está interrompida. A CATVE também mostra a pista da ponte."
  },
  es: {
    htmlLang: "es",
    documentTitle: "Puente de la Amistad en vivo",
    title: "Puente de la Amistad",
    language: "Idioma",
    closeWindow: "Cerrar ventana",
    closeHint: "El navegador bloqueó el cierre automático. Saliendo de esta pantalla...",
    chooseCamera: "Elegir cámara",
    customsLink: "Aduana paraguaya",
    intersectionLink: "Cruce del centro de CDE",
    bridgeDeck: "Calzada del Puente de la Amistad",
    brazilAccess: "Acceso a la aduana de Foz",
    catveSite: "Sitio de CATVE",
    customs: "Aduana de Ciudad del Este",
    customsTitle: "Vista de la aduana de Ciudad del Este",
    intersection: "Ruta Internacional · Ciudad del Este",
    intersectionTitle: "Tránsito en el cruce de la Ruta Internacional, en el centro de Ciudad del Este",
    openPlayer: "Abrir esta cámara en otra pestaña",
    other: "Otras cámaras",
    bridge: "Cámara giratoria del puente",
    brasil: "Hacia Brasil · Portal da Cidade",
    paraguai: "Hacia Paraguay · Portal da Cidade",
    providerNote: "Si el Portal da Cidade muestra «VOLTAMOS EM INSTANTES», la transmisión está interrumpida. CATVE también muestra la calzada del puente."
  },
  "zh-Hant": {
    htmlLang: "zh-Hant",
    documentTitle: "友誼橋即時影像",
    title: "友誼橋",
    language: "介面語言",
    closeWindow: "關閉視窗",
    closeHint: "瀏覽器阻擋了自動關閉。正在離開此畫面...",
    chooseCamera: "選擇鏡頭",
    customsLink: "巴拉圭側海關",
    intersectionLink: "東方市區路口",
    bridgeDeck: "友誼橋橋面",
    brazilAccess: "巴西側海關聯外道路",
    catveSite: "前往 CATVE 官網",
    customs: "東方市海關全景",
    customsTitle: "東方市海關與友誼橋入口車流",
    intersection: "東方市區 · Ruta Internacional 路口",
    intersectionTitle: "東方市中心 Ruta Internacional 路口車流",
    openPlayer: "在新分頁開啟這支鏡頭",
    other: "其他鏡頭",
    bridge: "橋面旋轉鏡頭",
    brasil: "往巴西 · Portal da Cidade",
    paraguai: "往巴拉圭 · Portal da Cidade",
    providerNote: "如果 Portal da Cidade 顯示「VOLTAMOS EM INSTANTES」（稍後恢復），表示該鏡頭暫停播送。可點選上方 CATVE 的「友誼橋橋面」查看車流。"
  }
};

const closeWindow = document.querySelector("#closeWindow");
const closeHint = document.querySelector("#closeHint");
const languageButtons = document.querySelectorAll(".language-button");
const cameraLinks = document.querySelectorAll("[data-camera]");
const cameraTitle = document.querySelector("#cameraTitle");
const cameraPlayer = document.querySelector("#cameraPlayer");
const openPlayer = document.querySelector("#openPlayer");
let activeCamera = document.querySelector('[data-camera][aria-current="true"]');
let currentLanguage = "pt";

function updateCameraLabels() {
  const copy = translations[currentLanguage];
  cameraTitle.textContent = copy[activeCamera.dataset.camera];
  cameraPlayer.title = copy[activeCamera.dataset.playerTitle];
}

cameraLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (activeCamera === link) return;

    activeCamera.removeAttribute("aria-current");
    activeCamera = link;
    activeCamera.setAttribute("aria-current", "true");
    updateCameraLabels();
    openPlayer.href = link.href;
    cameraPlayer.src = link.href;
  });
});

function applyLanguage(lang) {
  currentLanguage = Object.hasOwn(translations, lang) ? lang : "pt";
  const copy = translations[currentLanguage];
  document.documentElement.lang = copy.htmlLang;
  document.title = copy.documentTitle;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", copy[element.dataset.i18nAria]);
  });
  updateCameraLabels();

  closeWindow.setAttribute("aria-label", copy.closeWindow);
  closeWindow.title = copy.closeWindow;
  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === currentLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
    try {
      localStorage.setItem("ponte-language", button.dataset.lang);
    } catch {
      // The current page still honors the selection when storage is unavailable.
    }
  });
});

closeWindow.addEventListener("click", () => {
  closeHint.hidden = false;
  window.close();

  setTimeout(() => {
    if (window.closed) {
      return;
    }

    if (window.history.length > 1) {
      window.history.back();
      return;
    }

    window.location.replace("about:blank");
  }, 220);
});

let savedLanguage = "pt";
try {
  savedLanguage = localStorage.getItem("ponte-language") || "pt";
} catch {
  // Browsers may disable local storage.
}
applyLanguage(savedLanguage);
