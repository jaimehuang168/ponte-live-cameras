"use strict";

const translations = {
  pt: {
    htmlLang: "pt-BR",
    documentTitle: "Ponte da Amizade ao vivo",
    title: "Ponte da Amizade",
    language: "Idioma",
    closeWindow: "Fechar janela",
    closeHint: "O navegador bloqueou o fechamento automático. Saindo desta tela...",
    customs: "Alfândega de Ciudad del Este",
    playerTitle: "Vista da alfândega de Ciudad del Este",
    openPlayer: "Abrir esta câmera em nova aba",
    other: "Outras câmeras",
    bridge: "Vista giratória da ponte",
    brasil: "Sentido Brasil · Portal da Cidade",
    paraguai: "Sentido Paraguai · Portal da Cidade",
    providerNote: "Se o Portal da Cidade mostrar “VOLTAMOS EM INSTANTES”, a câmera está temporariamente sem imagem. Consulte a vista da alfândega ou a câmera giratória."
  },
  es: {
    htmlLang: "es",
    documentTitle: "Puente de la Amistad en vivo",
    title: "Puente de la Amistad",
    language: "Idioma",
    closeWindow: "Cerrar ventana",
    closeHint: "El navegador bloqueó el cierre automático. Saliendo de esta pantalla...",
    customs: "Aduana de Ciudad del Este",
    playerTitle: "Vista de la aduana de Ciudad del Este",
    openPlayer: "Abrir esta cámara en otra pestaña",
    other: "Otras cámaras",
    bridge: "Cámara giratoria del puente",
    brasil: "Hacia Brasil · Portal da Cidade",
    paraguai: "Hacia Paraguay · Portal da Cidade",
    providerNote: "Si el Portal da Cidade muestra «VOLTAMOS EM INSTANTES», esa cámara está temporalmente sin imagen. Puedes ver la aduana o la cámara giratoria."
  },
  "zh-Hant": {
    htmlLang: "zh-Hant",
    documentTitle: "友誼橋即時影像",
    title: "友誼橋",
    language: "介面語言",
    closeWindow: "關閉視窗",
    closeHint: "瀏覽器阻擋了自動關閉。正在離開此畫面...",
    customs: "東方市海關全景",
    playerTitle: "東方市海關與友誼橋入口車流",
    openPlayer: "在新分頁開啟海關鏡頭",
    other: "其他鏡頭",
    bridge: "橋面旋轉鏡頭",
    brasil: "往巴西 · Portal da Cidade",
    paraguai: "往巴拉圭 · Portal da Cidade",
    providerNote: "如果 Portal da Cidade 顯示「VOLTAMOS EM INSTANTES」（稍後恢復），該方向暫無畫面。可查看上方海關全景或橋面旋轉鏡頭。"
  }
};

const closeWindow = document.querySelector("#closeWindow");
const closeHint = document.querySelector("#closeHint");
const languageButtons = document.querySelectorAll(".language-button");

function applyLanguage(lang) {
  const language = Object.hasOwn(translations, lang) ? lang : "pt";
  const copy = translations[language];
  document.documentElement.lang = copy.htmlLang;
  document.title = copy.documentTitle;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", copy[element.dataset.i18nAria]);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = copy[element.dataset.i18nTitle];
  });

  closeWindow.setAttribute("aria-label", copy.closeWindow);
  closeWindow.title = copy.closeWindow;
  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === language;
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
