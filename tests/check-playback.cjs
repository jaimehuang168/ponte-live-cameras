const { chromium } = require('playwright-core');
const { createServer } = require('node:http');
const {PNG} = require('pngjs');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');

const wanted = ['customs','intersection','bridgeDeck','brazilAccess'];
async function describeSource(page, key) {
  const frames=[];
  for(const f of page.frames()){
    try{
      const snapshot=await f.evaluate(()=>({
        url:location.origin+location.pathname, text:document.body.innerText.slice(0,300),
        media:[...document.querySelectorAll('video,img,canvas,iframe,object')].slice(0,14).map(e=>{
          const rect=e.getBoundingClientRect(), src=e.currentSrc||e.src||'';
          return {tag:e.localName,url:src.startsWith('data:')?src.slice(0,30):src.split('?')[0],width:Math.round(rect.width),height:Math.round(rect.height),natural:e.naturalWidth,complete:e.complete};
        })
      }));
      frames.push(snapshot);
    }catch{}
  }
  console.log('DOM',key,JSON.stringify(frames));
  const element=page.locator('#cameraPlayer:visible,#streamVideo:visible').first();
  const img=PNG.sync.read(await element.screenshot({timeout:5000}));
  const small=new PNG({width:160,height:90});
  for(let y=0;y<90;y++)for(let x=0;x<160;x++){
    const src=4*(Math.min(img.height-1,Math.floor(y*img.height/90))*img.width+Math.min(img.width-1,Math.floor(x*img.width/160)));
    img.data.copy(small.data,(y*160+x)*4,src,src+4);
  }
  console.log('CAM_THUMB',key,PNG.sync.write(small,{colorType:2}).toString('base64'));
}

(async () => {
  const server = createServer(async (req, res) => {
    const file = ({'/':'index.html','/app.js':'app.js','/styles.css':'styles.css','/ponte-logo.svg':'ponte-logo.svg'})[req.url.split('?')[0]];
    if (!file) { res.writeHead(404).end(); return; }
    const type = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml'}[path.extname(file)];
    res.setHeader('Content-Type', type);
    res.end(await fs.readFile(file));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true});
    const origin = 'http://127.0.0.1:' + server.address().port;
    const context = await browser.newContext();
    await Promise.all(['customs','intersection','bridgeDeck','brazilAccess'].map(async key => {
      const page = await context.newPage();
      const network = new Set();
      page.on('response', r => {
        const u = new URL(r.url());
        if (/m3u8|(?:\.ts|\.m4s)$|whep|webrtc|\.mp4|netlify\.app|videoplayback/i.test(u.host + u.pathname) && network.size < 12)
          network.add(r.status()+' '+u.origin+u.pathname);
      });
      page.on('requestfailed', r => { const u = new URL(r.url()); if (!u.host.includes('127.0.0.1') && network.size < 14) network.add(r.failure().errorText+' '+u.origin+u.pathname); });
      const readings=[];
      try {
        await page.goto(origin, {waitUntil:'domcontentloaded', timeout:22000});
        await page.locator('[data-camera="'+key+'"]').click({timeout:5000});
        for (let i=0;i<2;i++) {
          await page.waitForTimeout(i===0 ? 10000:4500);
          const rows=[];
          for(const frame of page.frames()){
            try {
              const d=await frame.evaluate(()=>[...document.querySelectorAll('video')].filter(v=>v.getBoundingClientRect().width).map(v=>({
                t:+v.currentTime.toFixed(2),w:v.videoWidth,h:v.videoHeight,frames:v.getVideoPlaybackQuality?.().totalVideoFrames,error:v.error?.code,
                paused:v.paused,ready:v.readyState
              })));
              if(d.length)rows.push({host:new URL(frame.url()).host,video:d});
            } catch{}
          }
          readings.push(rows);
        }
        console.log('SOURCE', key,JSON.stringify({readings,network:[...network]}));
        await describeSource(page,key);
      } catch (e) {console.log('SOURCE',key,String(e));}
      finally{await page.close();}
    }));
    await context.close();
    const empty = await browser.newContext();
    // Exercise the actual UI when a provider accepts a request without delivering a video frame.
    await empty.route(/\.m3u8(?:$|\?)/, () => {});
    await empty.route(/https:\/\/(megaeletronicosponte|megacruzamento)\.netlify\.app\//, route =>
      route.fulfill({contentType:'text/html',body:'<p>Player loaded</p>'}));
    const page=await empty.newPage();
    await page.goto(origin, {waitUntil:'domcontentloaded'});
    await page.locator('[data-lang="zh-Hant"]').click();
    await page.locator('[data-camera="bridgeDeck"]').click();
    await page.waitForTimeout(21000);
    const outcome=await page.locator('#streamProblem').innerText();
    const visible=await page.locator('#streamProblem').isVisible();
    console.log('NO FRAMES', {visible,outcome});
    assert.ok(visible && /影格|畫面|影像/.test(outcome),'A silent HLS source must show a visible no-picture message');
    await empty.close();
  } finally { if(browser) await browser.close();server.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
