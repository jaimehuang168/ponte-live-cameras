const { chromium } = require('playwright-core');
const { createServer } = require('node:http');
const {PNG} = require('pngjs');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');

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

async function checkPublished(browser) {
  const context=await browser.newContext({viewport:{width:390,height:844}});
  try {
    await Promise.all(['customs','intersection','bridgeDeck','brazilAccess'].map(async key=>{
      const page=await context.newPage();
      try {
        await page.goto('https://jaimehuang168.github.io/ponte-live-cameras/',{waitUntil:'domcontentloaded',timeout:25000});
        await page.locator('[data-camera="'+key+'"]').click({timeout:7000});
        const view=page.locator('#streamVideo:visible,#cameraPlayer:visible').first();
        const sample=async()=>{
          const png=PNG.sync.read(await view.screenshot({timeout:4000}));
          const points=[];
          for(let y=2;y<16;y++)for(let x=3;x<29;x++){
            const k=4*(Math.floor(y*png.height/18)*png.width+Math.floor(x*png.width/32));
            points.push(Math.round((png.data[k]+png.data[k+1]+png.data[k+2])/3));
          }
          return points;
        };
        let prev=[],changed=0,range=0;
        for(let i=0;i<9;i++){
          await page.waitForTimeout(2000);
          const s=await sample();range=Math.max(...s)-Math.min(...s);
          changed=prev.length?s.filter((v,j)=>Math.abs(v-prev[j])>6).length:0;
          if(range>25 && prev.length && Math.max(...prev)-Math.min(...prev)>25 && changed>=3)break;
          prev=s;
        }
        console.log('PUBLISHED',key,JSON.stringify({range,changed,site:page.url()}));
      }catch(e){console.log('PUBLISHED',key,e.message.slice(0,220));}
      finally{await page.close();}
    }));
  }finally{await context.close();}
}

(async () => {
  const server = createServer(async (req, res) => {
    const file = ({'/':'index.html','/app.js':'app.js','/watch-picture.js':'watch-picture.js','/styles.css':'styles.css','/ponte-logo.svg':'ponte-logo.svg'})[req.url.split('?')[0]];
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
    const published = checkPublished(browser);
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
    await page.waitForFunction(() => ['noFrames','streamError'].includes(document.querySelector('#streamProblem').dataset.state), undefined, {timeout:30000});
    const outcome=await page.locator('#streamProblem').innerText();
    const visible=await page.locator('#streamProblem').isVisible();
    console.log('NO FRAMES', {visible,outcome});
    assert.ok(visible && /尚未收到/.test(outcome),'A silent HLS source must show a visible no-picture message');
    await page.locator('#retryStream').click();
    assert.equal(await page.locator('#streamProblem').getAttribute('data-state'),'waiting');
    await page.locator('[data-camera="intersection"]').click();
    assert.equal(await page.locator('#streamProblem').getAttribute('data-state'),'external');
    const refreshed=page.waitForRequest(r=>r.url()==='https://megacruzamento.netlify.app/');
    await page.locator('#retryStream').click();
    await refreshed;
    assert.equal(await page.locator('#streamProblem').getAttribute('data-state'),'external');
    await page.locator('#alternateCamera').click();
    assert.equal(new URL(page.url()).hash,'#bridge');
    await page.locator('[data-camera="bridgeDeck"][aria-current="true"]').waitFor({timeout:4000});
    await page.locator('[data-camera="customs"]').click();
    await page.waitForTimeout(1500);
    assert.equal(await page.locator('#streamProblem').getAttribute('data-state'),'external');
    console.log('PASS silent stream, retry, source switching and neutral external-player status');
    await empty.close();
    const mobile=await browser.newContext({viewport:{width:390,height:844}});
    await mobile.route(/https:\/\/cdn\.jsdelivr\.net\/npm\/hls\.js@[^/]+\/dist\/hls\.light[^/]*\.mjs/,r=>r.fulfill({contentType:'text/javascript',body:"export default class TestHls {\n  static Events = {MANIFEST_PARSED:'ready',ERROR:'error'};\n  static isSupported(){return true}\n  loadSource(){}\n  once(_,fn){this.ready=fn;}\n  on(){}\n  attachMedia(video){\n    const canvas=document.createElement('canvas');canvas.width=160;canvas.height=90;\n    const brush=canvas.getContext('2d');\n    const stream=canvas.captureStream(0);\n    this.video=video;this.stream=stream;video.srcObject=stream;\n    let i=0;\n    const draw=()=>{\n      if(window.feedMode==='freeze')return;\n      brush.fillStyle=window.feedMode==='black'?'black':(++i%2?'#298859':'#f2ab53');\n      brush.fillRect(0,0,160,90);stream.getVideoTracks()[0].requestFrame();\n    };\n    draw();this.timer=setInterval(draw,80);this.ready();\n  }\n  destroy(){clearInterval(this.timer);this.stream?.getTracks().forEach(t=>t.stop());if(this.video)this.video.srcObject=null}\n}"}));
    await mobile.route(/https:\/\/(megaeletronicosponte|megacruzamento)\.netlify\.app\//,r=>r.fulfill({contentType:'text/html',body:'<canvas></canvas>'}));
    const screen=await mobile.newPage();
    await screen.goto(origin+'/#aduana',{waitUntil:'domcontentloaded'});
    const state=(name,timeout=16000)=>screen.waitForFunction(n=>document.querySelector('#streamProblem').dataset.state===n,name,{timeout});
    await state('playing');
    await screen.evaluate(()=>{window.feedMode='black'});
    await state('black');
    await screen.evaluate(()=>{window.feedMode='color'});
    await state('playing');
    await screen.evaluate(()=>{window.feedMode='freeze'});
    await state('stalled');
    await screen.evaluate(()=>{window.feedMode='color'});
    await state('playing');
    await screen.locator('[data-lang="es"]').click();
    assert.equal(await screen.locator('#playbackStatus').innerText(),'Imágenes en reproducción.');
    await screen.locator('video').evaluate(v=>v.pause());
    await state('tapPlay');
    await screen.locator('#retryStream').click();
    await state('playing');
    assert.ok(await screen.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await screen.locator('[data-camera="customs"]').click();
    await state('external');
    console.log('PASS mobile viewport, live decoded picture, black frames, frozen video, recovery, pause and resume');
    await mobile.close();
    await published;
  } finally { if(browser) await browser.close();server.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
