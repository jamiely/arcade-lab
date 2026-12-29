const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),path=require('node:path');
const dir=__dirname, screenshotDir=process.env.SCREENSHOT_DIR;
(async()=>{
 const options={headless:true};
 if(process.env.CHROMIUM_EXECUTABLE_PATH){options.executablePath=process.env.CHROMIUM_EXECUTABLE_PATH;options.args=['--no-sandbox'];}
 const browser=await chromium.launch(options);
 const errors=[];
 const screenshot=async(p,name)=>{if(screenshotDir)await p.screenshot({path:path.join(screenshotDir,name)});};
 const instrument=()=>{Date.now=()=>17;Math.random=()=>0;let cb,now=1000;
   window.requestAnimationFrame=f=>{cb=f;return 1};Object.defineProperty(performance,'now',{value:()=>now});
   window.__frame=(count=1)=>{for(let i=0;i<count;i++){const f=cb;cb=null;now+=100;f?.(now)}};
   let R;Object.defineProperty(window,'SignalJunction',{configurable:true,get:()=>R,set:r=>{R=r;const fn=r.newGame;r.newGame=(seed)=>{window.__game=fn(seed);return window.__game}}});
   window.__perfect=(frames)=>{for(let i=0;i<frames;i++){const g=window.__game;if(g?.phase==='playing'){const t=g.trains.find(t=>t.locked===null);if(t){for(let n=0;g.route!==t.target&&n<3;n++){window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));window.dispatchEvent(new KeyboardEvent('keyup',{code:'Space'}));}}}window.__frame();}};
 };
 const ctx=await browser.newContext({viewport:{width:1050,height:1680},offline:true});
 const page=await ctx.newPage();page.on('pageerror',e=>errors.push(String(e)));await page.addInitScript(instrument);
 await page.goto(pathToFileURL(path.join(dir,'index.html')).href);await page.evaluate(()=>__frame(1));
 await screenshot(page,'juice-title.png');
 await page.keyboard.press('Space');await page.evaluate(()=>__frame(1));assert.match(await page.locator('#control').innerText(),/SWITCH/);
 const route=()=>page.evaluate(()=>__game.route);
 assert.equal(await route(),0);await page.keyboard.down('Space');await page.keyboard.down('Space');assert.equal(await route(),1);await page.keyboard.up('Space');
 await page.locator('#control').click();assert.equal(await route(),2);
 await page.keyboard.down('Space');assert.equal(await route(),0);await page.evaluate(()=>window.dispatchEvent(new Event('blur')));await page.keyboard.up('Space');assert.equal(await route(),0);
 // First regular delivery, then first express, driven through the same input listener using deterministic timing.
 await page.evaluate(()=>__perfect(55));
 let g=await page.evaluate(()=>({time:__game.time,score:__game.score,delivered:__game.delivered}));assert.equal(g.delivered,1);assert.equal(g.score,100);await screenshot(page,'juice-first-hit.png');
 for(let i=0;i<5;i++)await page.evaluate(()=>__perfect(31));
 g=await page.evaluate(()=>({time:__game.time,score:__game.score,delivered:__game.delivered,misses:__game.misses}));assert.equal(g.delivered,7);assert.equal(g.misses,0);await screenshot(page,'juice-express.png');
 for(let i=0;i<18;i++)await page.evaluate(()=>__perfect(30));
 g=await page.evaluate(()=>({phase:__game.phase,score:__game.score,delivered:__game.delivered,misses:__game.misses}));assert.deepEqual(g,{phase:'over',score:9120,delivered:32,misses:0});
 assert.match(await page.locator('#control').innerText(),/LOCK/);await screenshot(page,'juice-end.png');
 await page.evaluate(()=>__frame(110));assert.match(await page.locator('#control').innerText(),/PLAY AGAIN/);assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('signal-junction.scores'))[0].score),9120);
 await page.keyboard.press('Space');assert.match(await page.locator('#control').innerText(),/SWITCH/);await page.keyboard.press('m');assert.equal(await page.evaluate(()=>localStorage.getItem('signal-junction.muted')),'1');
 await ctx.close();
 const mobile=await browser.newContext({viewport:{width:393,height:852},isMobile:true,hasTouch:true,reducedMotion:'reduce',offline:true,deviceScaleFactor:1});const p=await mobile.newPage();p.on('pageerror',e=>errors.push(String(e)));await p.addInitScript(instrument);await p.goto(pathToFileURL(path.join(dir,'index.html')).href);await p.evaluate(()=>__frame(1));await p.locator('#control').tap();await p.locator('#control').tap();assert.equal(await p.evaluate(()=>__game.route),1);await p.evaluate(()=>__perfect(56));await screenshot(p,'juice-mobile-reduced.png');assert.equal(await p.evaluate(()=>__game.delivered),1);
 assert.deepEqual(errors,[]);await browser.close();console.log('Portrait offline: start, keyboard repeat guard, button click, blur, perfect seed 17 9,120, initials auto-save and retry, mute; mobile reduced-motion tap and first delivery; no browser errors.');
})().catch(e=>{console.error(e);process.exit(1)});
