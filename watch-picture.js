// Monitor the pictures a video element presents, including streams that never raise an error.
function watchPicture(video, report) {
  const startupMs = 20000;
  const stallMs = 10000;
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 18;
  let pixels = canvas.getContext("2d", { willReadFrequently: true });
  let frameRequest = null;
  let presented = 0;
  let previous = 0;
  let hasPlayed = false;
  let lastChange = performance.now();
  let blackSince = null;

  function onFrame(_, metadata) {
    presented = metadata.presentedFrames;
    frameRequest = video.requestVideoFrameCallback(onFrame);
  }
  if (video.requestVideoFrameCallback) frameRequest = video.requestVideoFrameCallback(onFrame);

  function pictureIsBlack() {
    if (!pixels) return null;
    try {
      const w = video.videoWidth, h = video.videoHeight;
      // Ignore player borders and corner overlays. Only classify a nearly black picture.
      pixels.drawImage(video, w * 0.1, h * 0.1, w * 0.8, h * 0.8, 0, 0, canvas.width, canvas.height);
      const data = pixels.getImageData(0, 0, canvas.width, canvas.height).data;
      for (let i = 0; i < data.length; i += 4) {
        if (Math.max(data[i], data[i + 1], data[i + 2]) > 10) return false;
      }
      return true;
    } catch (error) {
      if (error.name === "SecurityError") pixels = null;
      return null;
    }
  }

  function frameCount() {
    if (frameRequest !== null) return presented;
    const quality = video.getVideoPlaybackQuality?.();
    return quality ? quality.totalVideoFrames - quality.droppedVideoFrames : null;
  }

  function resetGrace() {
    previous = frameCount() || 0;
    lastChange = performance.now();
    blackSince = null;
    report("waiting");
  }

  function check() {
    if (document.hidden) return;
    if (video.ended) { report("stalled"); return; }
    const hasVideo = video.videoWidth > 0 && video.videoHeight > 0;
    if (hasVideo && video.paused && video.readyState >= 2) {
      report("tapPlay");
      return;
    }

    const now = performance.now();
    const count = frameCount();
    if (hasVideo && !video.paused && count === null && video.readyState >= 2) {
      report("unverified");
      return;
    }
    if (hasVideo && !video.paused && count >= 2 && count > previous) {
      previous = count;
      hasPlayed = true;
      lastChange = now;
      const black = pictureIsBlack();
      if (black) {
        if (blackSince === null) blackSince = now;
        report(now - blackSince >= 5000 ? "black" : "waiting");
      } else {
        blackSince = null;
        report(black === null ? "framesOnly" : "playing");
      }
      return;
    }
    if (now - lastChange >= (hasPlayed ? stallMs : startupMs)) {
      report(hasPlayed ? "stalled" : "noFrames");
    }
  }

  function onVisibility() { if (!document.hidden) resetGrace(); }
  function onWaiting() { if (hasPlayed && !video.paused) report("waiting"); }
  video.addEventListener("play", resetGrace);
  video.addEventListener("waiting", onWaiting);
  document.addEventListener("visibilitychange", onVisibility);
  const timer = setInterval(check, 1000);
  return () => {
    clearInterval(timer);
    if (frameRequest !== null) video.cancelVideoFrameCallback(frameRequest);
    video.removeEventListener("play", resetGrace);
    video.removeEventListener("waiting", onWaiting);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
