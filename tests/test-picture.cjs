const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { runInNewContext } = require("node:vm");

const source = readFileSync(join(__dirname, "..", "watch-picture.js"), "utf8");

function camera() {
  let now = 0, tick, shown = 0, brightness = 100, state;
  const video = new EventTarget();
  Object.assign(video, { paused: false, readyState: 4, videoWidth: 640, videoHeight: 360 });
  video.getVideoPlaybackQuality = () => ({ totalVideoFrames: shown, droppedVideoFrames: 0 });
  const document = new EventTarget();
  document.hidden = false;
  document.createElement = () => ({
    getContext: () => ({
      drawImage() {},
      getImageData() { return { data: [brightness, brightness, brightness, 255] }; }
    })
  });
  const monitor = runInNewContext(source + "\nwatchPicture", {
    document, performance: { now: () => now },
    setInterval(fn) { tick = fn; return 1; },
    clearInterval() { tick = null; }
  });
  const stop = monitor(video, next => { state = next; });
  return {
    video, document, stop,
    sample(seconds, totalFrames, level = 100) {
      now = seconds * 1000;
      shown = totalFrames;
      brightness = level;
      if (tick) tick();
      return state;
    }
  };
}

test("a running media clock without displayed frames times out", () => {
  const feed = camera();
  feed.video.currentTime = 22;
  feed.video.dispatchEvent(new Event("playing"));
  assert.equal(feed.sample(22, 0), "noFrames");
  assert.equal(feed.sample(23, 1), "noFrames");
  assert.equal(feed.sample(24, 5), "playing");
});

test("a frozen picture loses its playback status and can recover", () => {
  const feed = camera();
  assert.equal(feed.sample(2, 20), "playing");
  assert.equal(feed.sample(14, 20), "stalled");
  assert.equal(feed.sample(15, 21), "playing");
  feed.stop();
  assert.equal(feed.sample(40, 21), "playing");
});

test("continually decoded black frames remain distinct from a missing stream", () => {
  const feed = camera();
  assert.equal(feed.sample(1, 20, 0), "waiting");
  assert.equal(feed.sample(7, 150, 0), "black");
  assert.equal(feed.sample(8, 170, 100), "playing");
});

test("a paused video or a hidden tab does not report an outage", () => {
  const feed = camera();
  feed.sample(2, 10);
  feed.video.paused = true;
  assert.equal(feed.sample(60, 10), "tapPlay");
  feed.video.paused = false;
  feed.document.hidden = true;
  assert.equal(feed.sample(120, 10), "tapPlay");
  feed.document.hidden = false;
  feed.document.dispatchEvent(new Event("visibilitychange"));
  assert.equal(feed.sample(121, 10), "waiting");
  assert.equal(feed.sample(122, 15), "playing");
});

test("unsupported browsers do not confirm playback from metadata alone", () => {
  const feed = camera();
  delete feed.video.getVideoPlaybackQuality;
  assert.equal(feed.sample(25, 0), "unverified");
});
