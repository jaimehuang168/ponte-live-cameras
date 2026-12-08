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
    directStream: "Link direto da transmissão (M3U8)",
    streamError: "Não foi possível reproduzir a câmera da ponte.",
    retry: "Tentar novamente",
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
    directStream: "Enlace directo a la transmisión (M3U8)",
    streamError: "No se pudo reproducir la cámara del puente.",
    retry: "Volver a intentar",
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
    directStream: "原始串流連結（M3U8）",
    streamError: "目前無法播放橋面影像。",
    retry: "重新播放",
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
const cameraSource = document.querySelector("#cameraSource");
const openPlayer = document.querySelector("#openPlayer");
const openPlayerLabel = document.querySelector("#openPlayerLabel");
const defaultCamera = document.querySelector('[data-camera][aria-current="true"]');
const bridgeCamera = document.querySelector('[data-camera="bridgeDeck"]');
const bridgeVideo = document.querySelector("#bridgeVideo");
const streamProblem = document.querySelector("#streamProblem");
let activeCamera = defaultCamera;
let currentLanguage = "pt";
let bridgeHls = null;
let bridgeAttempt = 0;

function updateCameraLabels() {
  const copy = translations[currentLanguage];
  cameraTitle.textContent = copy[activeCamera.dataset.camera];
  cameraPlayer.title = copy[activeCamera.dataset.playerTitle];
  cameraSource.textContent = activeCamera.querySelector("small").textContent;
  openPlayerLabel.textContent = activeCamera === bridgeCamera ? copy.directStream : copy.openPlayer;
}

function stopBridge() {
  bridgeAttempt += 1;
  if (bridgeHls) {
    const hls = bridgeHls;
    bridgeHls = null;
    hls.destroy();
  }
  if (bridgeVideo.hasAttribute("src")) {
    bridgeVideo.pause();
    bridgeVideo.removeAttribute("src");
    bridgeVideo.load();
  }
  streamProblem.hidden = true;
}

async function playBridge() {
  stopBridge();
  const attempt = bridgeAttempt;
  const nativeHls = bridgeVideo.canPlayType("application/vnd.apple.mpegurl");
  if (nativeHls && ("ManagedMediaSource" in window || !("MediaSource" in window))) {
    bridgeVideo.src = bridgeCamera.href;
    return;
  }

  let Hls;
  try {
    ({ default: Hls } = await import("https://cdn.jsdelivr.net/npm/hls.js@1.7.4/dist/hls.light.mjs"));
  } catch {
    // The browser can still use native HLS if the library is unavailable.
  }
  if (attempt !== bridgeAttempt) return;

  if (Hls?.isSupported()) {
    const hls = new Hls();
    bridgeHls = hls;
    hls.on(Hls.Events.ERROR, (_, error) => {
      if (error.fatal && bridgeHls === hls) {
        stopBridge();
        streamProblem.hidden = false;
      }
    });
    hls.loadSource(bridgeCamera.href);
    hls.attachMedia(bridgeVideo);
  } else if (nativeHls) {
    bridgeVideo.src = bridgeCamera.href;
  } else {
    streamProblem.hidden = false;
  }
}

bridgeVideo.addEventListener("error", () => {
  if (activeCamera === bridgeCamera && !bridgeHls && bridgeVideo.error) streamProblem.hidden = false;
});
bridgeVideo.addEventListener("playing", () => { streamProblem.hidden = true; });
document.querySelector("#retryStream").addEventListener("click", playBridge);

function selectCamera(link) {
  if (activeCamera === link) return;
  if (activeCamera === bridgeCamera) stopBridge();
  activeCamera.removeAttribute("aria-current");
  activeCamera = link;
  activeCamera.setAttribute("aria-current", "true");
  updateCameraLabels();
  openPlayer.href = link.href;

  const showBridge = link === bridgeCamera;
  bridgeVideo.hidden = !showBridge;
  cameraPlayer.hidden = showBridge;
  if (showBridge) {
    cameraPlayer.removeAttribute("src");
    playBridge();
  } else {
    cameraPlayer.src = link.href;
  }
}

function selectLinkedCamera() {
  selectCamera(window.location.hash === "#bridge" ? bridgeCamera : defaultCamera);
}

cameraLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectCamera(link);
    if (link === bridgeCamera || window.location.hash === "#bridge") {
      const url = new URL(window.location.href);
      url.hash = link === bridgeCamera ? "bridge" : "";
      window.history.replaceState(window.history.state, "", url);
    }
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
window.addEventListener("hashchange", selectLinkedCamera);
selectLinkedCamera();
