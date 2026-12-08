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
    customs: "Alfândega de Ciudad del Este",
    customsTitle: "Vista da alfândega de Ciudad del Este",
    intersection: "Ruta Internacional · Ciudad del Este",
    intersectionTitle: "Trânsito no cruzamento da Ruta Internacional, no centro de Ciudad del Este",
    openPlayer: "Abrir esta câmera em nova aba",
    directStream: "Link direto da transmissão (M3U8)",
    external: "Player externo. Se a tela ficar preta, recarregue a câmera ou escolha outra.",
    waiting: "Aguardando imagens…",
    playing: "Imagens em reprodução.",
    framesOnly: "O player exibe novos quadros. Confira a imagem na tela.",
    unverified: "O navegador não consegue confirmar a atualização da imagem.",
    noFrames: "Ainda não há imagens em movimento. Tente novamente ou escolha outra câmera.",
    stalled: "A imagem parou de atualizar.",
    black: "O player recebe quadros, mas a imagem permanece escura.",
    tapPlay: "A reprodução está pausada. Toque para iniciar.",
    resume: "Reproduzir",
    alternativeBridge: "Ver a pista da ponte (CATVE)",
    alternativeCustoms: "Ver a alfândega paraguaia (Mega)",
    streamError: "Não foi possível reproduzir esta câmera.",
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
    customs: "Aduana de Ciudad del Este",
    customsTitle: "Vista de la aduana de Ciudad del Este",
    intersection: "Ruta Internacional · Ciudad del Este",
    intersectionTitle: "Tránsito en el cruce de la Ruta Internacional, en el centro de Ciudad del Este",
    openPlayer: "Abrir esta cámara en otra pestaña",
    directStream: "Enlace directo a la transmisión (M3U8)",
    external: "Reproductor externo. Si la pantalla queda negra, vuelve a cargar la cámara o elige otra.",
    waiting: "Esperando imágenes…",
    playing: "Imágenes en reproducción.",
    framesOnly: "El reproductor muestra nuevos fotogramas. Comprueba la imagen en pantalla.",
    unverified: "El navegador no puede confirmar si la imagen se actualiza.",
    noFrames: "Todavía no hay imágenes en movimiento. Reintenta o elige otra cámara.",
    stalled: "La imagen dejó de actualizarse.",
    black: "Llegan fotogramas, pero la imagen sigue oscura.",
    tapPlay: "La reproducción está en pausa. Pulsa para iniciar.",
    resume: "Reproducir",
    alternativeBridge: "Ver la calzada del puente (CATVE)",
    alternativeCustoms: "Ver la aduana paraguaya (Mega)",
    streamError: "No se pudo reproducir esta cámara.",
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
    customs: "東方市海關全景",
    customsTitle: "東方市海關與友誼橋入口車流",
    intersection: "東方市區 · Ruta Internacional 路口",
    intersectionTitle: "東方市中心 Ruta Internacional 路口車流",
    openPlayer: "在新分頁開啟這支鏡頭",
    directStream: "原始串流連結（M3U8）",
    external: "影像由外部播放器提供，App 無法確認畫面。若出現黑畫面，可重新載入或切換鏡頭。",
    waiting: "正在等待畫面…",
    playing: "畫面持續更新中。",
    framesOnly: "影格持續更新，請以播放器內的畫面確認現場狀況。",
    unverified: "這個瀏覽器無法確認影像是否持續更新。",
    noFrames: "尚未收到可連續顯示的影格。可重新播放或切換鏡頭。",
    stalled: "畫面已停止更新，可重新播放或切換鏡頭。",
    black: "收到的影格持續接近全黑，可重新播放或切換鏡頭。",
    tapPlay: "影片目前暫停，請點選播放。",
    resume: "播放",
    alternativeBridge: "改看友誼橋橋面（CATVE）",
    alternativeCustoms: "改看巴拉圭側海關（Mega）",
    streamError: "目前無法播放這支鏡頭的影像。",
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
const cameraLinks = Array.from(document.querySelectorAll("[data-camera]"));
const cameraTitle = document.querySelector("#cameraTitle");
const cameraPlayer = document.querySelector("#cameraPlayer");
const cameraSource = document.querySelector("#cameraSource");
const openPlayer = document.querySelector("#openPlayer");
const openPlayerLabel = document.querySelector("#openPlayerLabel");
const defaultCamera = document.querySelector('[data-camera][aria-current="true"]');
let streamVideo = document.querySelector("#streamVideo");
const streamProblem = document.querySelector("#streamProblem");
const playbackStatus = document.querySelector("#playbackStatus");
const retryStream = document.querySelector("#retryStream");
const alternateCamera = document.querySelector("#alternateCamera");
let playbackState = "external";
let stopWatching = null;
let activeCamera = defaultCamera;
let currentLanguage = "pt";
let activeHls = null;
let streamAttempt = 0;

function updateCameraLabels() {
  const copy = translations[currentLanguage];
  cameraTitle.textContent = copy[activeCamera.dataset.camera];
  cameraPlayer.title = copy[activeCamera.dataset.playerTitle];
  cameraSource.textContent = activeCamera.querySelector("small").textContent;
  openPlayerLabel.textContent = activeCamera.dataset.stream ? copy.directStream : copy.openPlayer;
}

function renderPlayback() {
  const copy = translations[currentLanguage];
  const direct = Boolean(activeCamera.dataset.stream);
  streamProblem.dataset.state = playbackState;
  playbackStatus.textContent = copy[playbackState];
  retryStream.textContent = playbackState === "tapPlay" ? copy.resume : copy.retry;
  alternateCamera.href = direct ? "#customs" : "#bridge";
  alternateCamera.textContent = direct ? copy.alternativeCustoms : copy.alternativeBridge;
  const needsAction = playbackState !== "playing" && playbackState !== "waiting";
  retryStream.hidden = !needsAction;
  alternateCamera.hidden = !needsAction;
}

function setPlayback(state) {
  if (playbackState === state) return;
  playbackState = state;
  renderPlayback();
}

function stopStream() {
  streamAttempt += 1;
  if (stopWatching) {
    stopWatching();
    stopWatching = null;
  }
  if (activeHls) {
    const hls = activeHls;
    activeHls = null;
    hls.destroy();
  }
  if (streamVideo.hasAttribute("src")) {
    streamVideo.pause();
    streamVideo.removeAttribute("src");
    streamVideo.load();
  }
}

function failStream() {
  stopStream();
  setPlayback("streamError");
}

function requestPlay(video) {
  const attempt = streamAttempt;
  video.play().catch((error) => {
    if (attempt === streamAttempt && video === streamVideo && error.name === "NotAllowedError") {
      setPlayback("tapPlay");
    }
  });
}

async function playStream(source) {
  stopStream();
  const attempt = streamAttempt;
  // Late events from the previous camera must not update this camera's status.
  const video = streamVideo.cloneNode(false);
  streamVideo.replaceWith(video);
  streamVideo = video;
  setPlayback("waiting");
  stopWatching = watchPicture(video, setPlayback);
  video.addEventListener("error", () => {
    if (attempt === streamAttempt && video.error && !activeHls) failStream();
  });
  const nativeHls = video.canPlayType("application/vnd.apple.mpegurl");
  function useNative() {
    video.src = source;
    requestPlay(video);
  }
  if (nativeHls && ("ManagedMediaSource" in window || !("MediaSource" in window))) {
    useNative();
    return;
  }

  let Hls;
  try {
    ({ default: Hls } = await import("https://cdn.jsdelivr.net/npm/hls.js@1.7.4/dist/hls.light.min.mjs"));
  } catch {
    // Native HLS can still work without the JavaScript player.
  }
  if (attempt !== streamAttempt) return;
  if (Hls?.isSupported()) {
    const hls = new Hls();
    activeHls = hls;
    hls.once(Hls.Events.MANIFEST_PARSED, () => {
      if (activeHls === hls) requestPlay(video);
    });
    hls.on(Hls.Events.ERROR, (_, error) => {
      if (error.fatal && activeHls === hls) failStream();
    });
    hls.loadSource(source);
    hls.attachMedia(video);
  } else if (nativeHls) {
    useNative();
  } else {
    failStream();
  }
}

retryStream.addEventListener("click", () => {
  if (!activeCamera.dataset.stream) {
    cameraPlayer.src = activeCamera.href;
  } else if (playbackState === "tapPlay") {
    requestPlay(streamVideo);
  } else {
    playStream(activeCamera.href);
  }
});

function selectCamera(link) {
  if (activeCamera === link) return;
  activeCamera.removeAttribute("aria-current");
  activeCamera = link;
  activeCamera.setAttribute("aria-current", "true");
  updateCameraLabels();
  openPlayer.href = link.href;

  const showVideo = Boolean(link.dataset.stream);
  streamVideo.hidden = !showVideo;
  cameraPlayer.hidden = showVideo;
  if (showVideo) {
    cameraPlayer.removeAttribute("src");
    playStream(link.href);
  } else {
    stopStream();
    setPlayback("external");
    cameraPlayer.src = link.href;
  }
}

function selectLinkedCamera() {
  const fragment = window.location.hash.slice(1);
  selectCamera(cameraLinks.find(link => link.dataset.stream === fragment || link.dataset.camera === fragment) || defaultCamera);
}

function chooseCamera(event, link) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  selectCamera(link);
  const url = new URL(window.location.href);
  url.hash = link.dataset.stream || (link === defaultCamera ? "" : link.dataset.camera);
  window.history.replaceState(window.history.state, "", url);
}

cameraLinks.forEach(link => link.addEventListener("click", event => chooseCamera(event, link)));
alternateCamera.addEventListener("click", event => {
  const bridge = cameraLinks.find(link => link.dataset.stream === "bridge");
  chooseCamera(event, activeCamera.dataset.stream ? defaultCamera : bridge);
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
  renderPlayback();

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
