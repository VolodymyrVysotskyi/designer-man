#!/usr/bin/env node
// Драйвер станів для повного проходу портфоліо (не частина скіла; скіл власник — інша сесія).
// Те, чого не вміє capture.mjs: палітра Harbour, реальна анімація сцен, кліки по кнопках сцен, перетягування,
// Tab/фокус, hover, збільшення 200 % і reflow 320.
//   node drive.mjs scenes   → states/scene-<name>-<vp>-<state>.png + states/scenes.json
//   node drive.mjs harbour  → states/harbour-<page>-<vp>.png + measure json
//   node drive.mjs focus    → states/focus-*.png + states/focus.json
//   node drive.mjs zoom     → states/zoom-*.png + states/zoom.json
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SKILL = join(HERE, "../../agent/skills/design-review");
const MEASURE = readFileSync(join(SKILL, "measure.js"), "utf8");
const OUT = process.env.OUT || join(HERE, "states"); mkdirSync(OUT, { recursive: true });
const B = process.env.BASE || "https://volodya-portfolio.vercel.app";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const sleep = ms => new Promise(r => setTimeout(r, ms));
const VP = {
  desktop: { width: 1440, height: 900, mobile: false, dsf: 1 },
  mobile: { width: 390, height: 844, mobile: true, dsf: 2 },
};
const SCENES = { ecosystem: "code/design-lab", corridor: "market/wizzpay", wallet: "market/in1", migrate: "research/bank-relaunch",
  feeds: "research/research-agent", funnel: "research/testing-platform", onboard: "design/international-neobank",
  release: "market/muscreators", tower: "design/swiss-business-banking" };
const PAGES = { home: "/", homeuk: "/uk/", case: "/research/testing-platform/" };

async function launch() {
  const profile = mkdtempSync(join(tmpdir(), "dm-drive-"));
  const proc = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--no-first-run", "--hide-scrollbars", "about:blank"], { stdio: "ignore", detached: true });
  let wsUrl;
  for (let i = 0; i < 100 && !wsUrl; i++) { const f = join(profile, "DevToolsActivePort"); if (existsSync(f)) { const [port, path] = readFileSync(f, "utf8").trim().split("\n"); if (path) wsUrl = `ws://127.0.0.1:${port}${path}`; } if (!wsUrl) await sleep(150); }
  const ws = new WebSocket(wsUrl); await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(), ls = [];
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { const { res, rej } = pending.get(m.id); pending.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); } else if (m.method) ls.forEach(l => l(m)); };
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => { const mid = ++id; pending.set(mid, { res, rej }); ws.send(JSON.stringify({ id: mid, method, params, sessionId })); });
  return { send, on: l => ls.push(l), close: async () => { await Promise.race([send("Browser.close").catch(() => {}), sleep(3000)]); try { ws.close(); } catch {} try { process.kill(-proc.pid); } catch {} await sleep(300); try { rmSync(profile, { recursive: true, force: true }); } catch {} } };
}

// opts: { vp, palette, lang, reduced, width (override CSS px), zoomText }
async function open(b, url, o = {}) {
  const vp = { ...VP[o.vp || "desktop"] }; if (o.width) vp.width = o.width; if (o.height) vp.height = o.height;
  const { targetId } = await b.send("Target.createTarget", { url: "about:blank" });
  const { sessionId: s } = await b.send("Target.attachToTarget", { targetId, flatten: true });
  const S = (m, p) => b.send(m, p, s);
  await S("Page.enable"); await S("Runtime.enable");
  await S("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: vp.dsf, mobile: vp.mobile });
  if (vp.mobile) await S("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await S("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: o.reduced ? "reduce" : "no-preference" }] });
  if (o.palette) await S("Page.addScriptToEvaluateOnNewDocument", { source: `try{localStorage.setItem('look', JSON.stringify({palette:${JSON.stringify(o.palette)}}))}catch(e){}` });
  const loaded = new Promise(res => { b.on(m => { if (m.sessionId === s && m.method === "Page.loadEventFired") res(); }); setTimeout(res, 20000); });
  await S("Page.navigate", { url: url.startsWith("http") ? url : B + url });
  await loaded;
  await Promise.race([S("Runtime.evaluate", { expression: "document.fonts.ready.then(()=>1)", awaitPromise: true }), sleep(8000)]);
  await sleep(2500);
  const ev = async e => { const r = await S("Runtime.evaluate", { expression: e, returnByValue: true, awaitPromise: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + " " + (r.exceptionDetails.exception?.description || "")); return r.result.value; };
  const shot = async (clip, beyond = true) => Buffer.from((await S("Page.captureScreenshot", { format: "png", ...(clip ? { clip: { ...clip, scale: 1 }, captureBeyondViewport: beyond } : {}) })).data, "base64");
  const rectOf = async sel => ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;e.scrollIntoView({block:"center",behavior:"instant"});const r=e.getBoundingClientRect();return{x:r.left+scrollX,y:r.top+scrollY,width:r.width,height:r.height}})()`);
  // beyondViewport=false: with true, Chrome resizes the viewport while capturing and the scene re-lays itself out smaller (svh), which made scenes look half-size in earlier reviews.
  const shotEl = async sel => { const r = await rectOf(sel); await sleep(250); return r ? shot(r, false) : null; };
  const mouse = (type, x, y, extra = {}) => S("Input.dispatchMouseEvent", { type, x, y, button: "left", buttons: type === "mouseReleased" ? 0 : 1, clickCount: 1, ...extra });
  const touchMove = (x, y) => S("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
  const key = async (k, code, vk) => { await S("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: vk }); await S("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk }); };
  return { S, ev, shot, shotEl, rectOf, mouse, touchMove, key, close: () => b.send("Target.closeTarget", { targetId }) };
}

const save = (name, buf) => { if (buf) writeFileSync(join(OUT, name), buf); return buf ? name : null; };
const mode = process.argv[2];
const b = await launch();
try {
  if (mode === "scenes") {
    const report = {};
    for (const [name, path] of Object.entries(SCENES)) {
      if (process.env.ONLY && process.env.ONLY !== name) continue;
      for (const vpn of ["desktop", "mobile"]) {
        const p = await open(b, "/" + path + "/", { vp: vpn });
        const r = { files: [] }; const k = `scene-${name}-${vpn}`;
        const has = await p.ev(`!!document.querySelector('section.scene canvas')`);
        if (!has) { r.error = "no scene"; report[k] = r; await p.close(); continue; }
        r.info = await p.ev(`(()=>{const s=document.querySelector('section.scene');const c=s.querySelector('canvas');const cr=c.getBoundingClientRect(); const fine=s.querySelector('.fine'); const hint=s.querySelector('.hint');
          const q=e=>{if(!e)return null;const cs=getComputedStyle(e);return{fs:cs.fontSize,op:cs.opacity,color:cs.color,bg:cs.backgroundColor}};
          return{canvas:[Math.round(cr.width),Math.round(cr.height)],aria:s.getAttribute('aria-label'),canvasAria:c.getAttribute('aria-hidden'),canvasTab:c.getAttribute('tabindex'),fine:q(fine),hint:q(hint),
           btns:[...s.querySelectorAll('button')].map(x=>{const r=x.getBoundingClientRect();return{t:x.textContent.trim(),w:Math.round(r.width),h:Math.round(r.height)}}), live:hint&&hint.getAttribute('aria-live')}})()`);
        r.files.push(save(`${k}-idle1.png`, await p.shotEl("section.scene")));
        await sleep(3500); r.files.push(save(`${k}-idle2.png`, await p.shotEl("section.scene")));
        // кнопки дій
        const nBtn = await p.ev(`document.querySelectorAll('section.scene button').length`);
        for (let i = 0; i < nBtn; i++) {
          const c = await p.ev(`(()=>{const e=document.querySelectorAll('section.scene button')[${i}];e.scrollIntoView({block:"center",behavior:"instant"});const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,e.textContent.trim()]})()`);
          await p.touchMove(c[0], c[1]); await sleep(300);
          if (i === 0) r.files.push(save(`${k}-hover.png`, await p.shotEl("section.scene")));
          { const c2 = await p.ev(`(()=>{const e=document.querySelectorAll('section.scene button')[${i}];e.scrollIntoView({block:"center",behavior:"instant"});const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})()`); c[0] = c2[0]; c[1] = c2[1]; } /* recompute: the hover screenshot scrolls the page, the old coordinates then missed the button */ await p.touchMove(c[0], c[1]); await p.mouse("mousePressed", c[0], c[1]); await p.mouse("mouseReleased", c[0], c[1]); await sleep(2200);
          r.files.push(save(`${k}-act${i}.png`, await p.shotEl("section.scene")));
          r[`act${i}`] = { label: c[2], hint: await p.ev(`document.querySelector('section.scene [data-note]').textContent`) };
        }
        // перетягування по центру канвасу
        const cc = await p.ev(`(()=>{const c=document.querySelector('section.scene canvas');c.scrollIntoView({block:"center",behavior:"instant"});const r=c.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width]})()`);
        await p.mouse("mousePressed", cc[0], cc[1]); for (let i = 1; i <= 8; i++) { await p.touchMove(cc[0] + i * 12, cc[1] + i * 5); await sleep(40); }
        await sleep(300); r.files.push(save(`${k}-drag.png`, await p.shotEl("section.scene")));
        await p.mouse("mouseReleased", cc[0] + 96, cc[1] + 40); await sleep(1200);
        // мінімальний контраст/читабельність підписів: розмір шрифту, який малює сцена (з коду), не у DOM → оцінюється візуально
        report[k] = r; await p.close(); console.log("✓", k);
      }
    }
    writeFileSync(join(OUT, "scenes.json"), JSON.stringify(report, null, 2));
  }

  if (mode === "harbour") {
    const rep = {};
    for (const [pn, path] of Object.entries(PAGES)) for (const vpn of ["desktop", "mobile"]) {
      const p = await open(b, path, { vp: vpn, palette: "harbour", reduced: true });
      const pal = await p.ev(`document.documentElement.dataset.palette`);
      const h = Math.min(8000, await p.ev(`Math.max(document.documentElement.scrollHeight,document.body.scrollHeight)`));
      const k = `harbour-${pn}-${vpn}`;
      save(`${k}.png`, await p.shot()); save(`${k}-full.png`, await p.shot({ x: 0, y: 0, width: VP[vpn].width, height: h }));
      writeFileSync(join(OUT, `${k}.json`), JSON.stringify(await p.ev(MEASURE), null, 2));
      rep[k] = { palette: pal, height: h }; await p.close(); console.log("✓", k, pal);
    }
    writeFileSync(join(OUT, "harbour.json"), JSON.stringify(rep, null, 2));
  }

  if (mode === "focus") {
    const rep = {};
    for (const [pn, path] of Object.entries(PAGES)) {
      const p = await open(b, path, { vp: "desktop", reduced: true });
      const seq = [];
      for (let i = 0; i < 24; i++) {
        await p.key("Tab", "Tab", 9); await sleep(120);
        const a = await p.ev(`(()=>{const e=document.activeElement;if(!e||e===document.body)return null;const r=e.getBoundingClientRect();const cs=getComputedStyle(e);const s=getComputedStyle(e,null);
          return{tag:e.tagName.toLowerCase(),text:(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,40),href:e.getAttribute('href'),r:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)],outline:cs.outlineStyle+' '+cs.outlineWidth+' '+cs.outlineColor,outlineOffset:cs.outlineOffset,boxShadow:cs.boxShadow==='none'?null:cs.boxShadow,vis:r.bottom>0&&r.top<innerHeight}})()`);
        if (!a) break; seq.push(a);
        if ([0, 1, 2, 5, 9].includes(i)) save(`focus-${pn}-${i}.png`, await p.shot());
      }
      rep[pn] = seq; await p.close(); console.log("✓ focus", pn, seq.length);
    }
    writeFileSync(join(OUT, "focus.json"), JSON.stringify(rep, null, 2));
  }

  if (mode === "zoom") {
    const rep = {};
    for (const [pn, path] of Object.entries(PAGES)) for (const [tag, w] of [["z200", 720], ["w320", 320]]) {
      const p = await open(b, path, { vp: "desktop", width: w, height: 450, reduced: true });
      const m = await p.ev(`(()=>{const de=document.documentElement;const over=[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&getComputedStyle(e).position!=='fixed'}).slice(0,8).map(e=>e.tagName.toLowerCase()+'.'+(e.className&&e.className.baseVal===undefined?e.className:'')+' right='+Math.round(e.getBoundingClientRect().right));
        return{scrollW:de.scrollWidth,clientW:de.clientWidth,hscroll:de.scrollWidth>de.clientWidth+1,over}})()`);
      const h = Math.min(6000, await p.ev(`document.documentElement.scrollHeight`));
      save(`zoom-${pn}-${tag}.png`, await p.shot({ x: 0, y: 0, width: w, height: h }));
      rep[`${pn}-${tag}`] = m; await p.close(); console.log("✓ zoom", pn, tag, m.hscroll);
    }
    writeFileSync(join(OUT, "zoom.json"), JSON.stringify(rep, null, 2));
  }

  if (mode === "contrast") {
    // Ефективний контраст з урахуванням opacity предків і кольору фону з усіх шарів (measure.js opacity не враховує)
    const FN = `(()=>{
      const cv=document.createElement('canvas');cv.width=cv.height=1;const cx=cv.getContext('2d',{willReadFrequently:true});
      const rgba=s=>{cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillStyle=s;cx.fillRect(0,0,1,1);const d=cx.getImageData(0,0,1,1).data;
        // fillStyle з прозорістю: alpha у d[3], колір до-множений — відновлюємо через два фони
        cx.clearRect(0,0,1,1);cx.fillStyle='#fff';cx.fillRect(0,0,1,1);cx.fillStyle=s;cx.fillRect(0,0,1,1);const w=cx.getImageData(0,0,1,1).data;
        cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillRect(0,0,1,1);cx.fillStyle=s;cx.fillRect(0,0,1,1);const k=cx.getImageData(0,0,1,1).data;
        const a=1-(w[0]-k[0])/255; return a<=0.001?[0,0,0,0]:[k[0]/a,k[1]/a,k[2]/a,a];};
      const over=(f,b)=>[f[0]*f[3]+b[0]*(1-f[3]),f[1]*f[3]+b[1]*(1-f[3]),f[2]*f[3]+b[2]*(1-f[3]),1];
      const lum=c=>{const l=v=>{v/=255;return v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4};return 0.2126*l(c[0])+0.7152*l(c[1])+0.0722*l(c[2])};
      const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)};
      const bgOf=el=>{const layers=[];for(let n=el;n&&n.nodeType===1;n=n.parentElement){const c=rgba(getComputedStyle(n).backgroundColor);if(c[3]>0)layers.push(c);if(c[3]>=0.999)break;}
        let b=[255,255,255,1];for(let i=layers.length-1;i>=0;i--)b=over(layers[i],b);return b};
      const opOf=el=>{let o=1;for(let n=el;n&&n.nodeType===1;n=n.parentElement)o*=parseFloat(getComputedStyle(n).opacity);return o};
      const out=[];
      for(const el of document.querySelectorAll('body *')){
        if(!(el.childNodes&&[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())))continue;
        const cs=getComputedStyle(el);const r=el.getBoundingClientRect();
        if(r.width<2||r.height<2||cs.visibility==='hidden'||cs.display==='none')continue;
        const op=opOf(el);if(op<0.01)continue;
        // hidden via ancestors (hidden attr / inert closed band): skip zero-size
        const bg=bgOf(el);const fg0=rgba(cs.color);const fg=over([fg0[0],fg0[1],fg0[2],fg0[3]*op],bg);
        const fs=parseFloat(cs.fontSize),fw=parseInt(cs.fontWeight);const large=fs>=24||(fs>=18.66&&fw>=700);
        const rr=ratio(fg,bg);
        out.push({t:el.textContent.trim().slice(0,30),cls:(el.className&&el.className.baseVal===undefined?el.className:'').toString().slice(0,30),tag:el.tagName.toLowerCase(),fs,fw,op:+op.toFixed(2),ratio:+rr.toFixed(2),need:large?3:4.5,pass:rr>=(large?3:4.5),x:Math.round(r.left),y:Math.round(r.top+scrollY)});
      }
      return out;})()`;
    const rep = {};
    for (const [pal, label] of [[null, "snow"], ["harbour", "harbour"]]) for (const [pn, path] of Object.entries(PAGES)) for (const vpn of ["desktop", "mobile"]) {
      const p = await open(b, path, { vp: vpn, palette: pal || undefined, reduced: true });
      if (pn === "home" && vpn === "desktop") { // відкрити hover-картку першого кейса
        const c = await p.ev(`(()=>{const a=document.querySelector('.cs a');if(!a)return null;const r=a.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})()`);
        if (c) { await p.touchMove(c[0], c[1]); await sleep(500); save(`hover-home-card-${label}.png`, await p.shot()); }
      }
      const res = await p.ev(FN);
      rep[`${label}-${pn}-${vpn}`] = { total: res.length, fail: res.filter(x => !x.pass), min: res.reduce((m, x) => Math.min(m, x.ratio), 99) };
      await p.close(); console.log("✓ contrast", label, pn, vpn, rep[`${label}-${pn}-${vpn}`].fail.length);
    }
    writeFileSync(join(OUT, "contrast.json"), JSON.stringify(rep, null, 2));
  }

  if (mode === "probe") {
    for (const [name, path] of [["funnel","research/testing-platform"],["migrate","research/bank-relaunch"],["ecosystem","code/design-lab"],["wallet","market/in1"]]) {
      const p = await open(b, "/" + path + "/", { vp: "desktop" });
      const c = await p.ev(`(()=>{const e=document.querySelector('section.scene button');e.scrollIntoView({block:"center",behavior:"instant"});const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})()`);
      const hint0 = await p.ev(`document.querySelector('section.scene [data-note]').textContent`);
      await p.touchMove(c[0], c[1]); await p.mouse("mousePressed", c[0], c[1]); await p.mouse("mouseReleased", c[0], c[1]);
      const log = [];
      for (const t of [300, 900, 1800, 3500]) { await sleep(t - (log.length ? [300,900,1800,3500][log.length-1] : 0)); log.push(await p.ev(`document.querySelector('section.scene [data-note]').textContent`)); save(`probe-${name}-${t}.png`, await p.shotEl("section.scene")); }
      console.log(name, JSON.stringify({ hint0, log })); await p.close();
    }
  }

  if (mode === "targets") {
    const out = {};
    for (const [pn, path] of Object.entries(PAGES)) {
      const p = await open(b, path, { vp: "mobile", reduced: true });
      out[pn] = await p.ev(`[...document.querySelectorAll('a[href],button,[role=button],input,select,textarea,summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'}).map(e=>{const r=e.getBoundingClientRect();return{sel:e.tagName.toLowerCase()+(e.className&&typeof e.className==='string'?'.'+e.className.split(' ')[0]:''),t:(e.getAttribute('aria-label')||e.textContent).trim().slice(0,25),w:Math.round(r.width),h:Math.round(r.height)}}).filter(x=>x.w<44||x.h<44)`);
      await p.close();
    }
    console.log(JSON.stringify(out));
  }

  if (mode === "dbg") {
    const p = await open(b, process.env.PAGEPATH, { vp: process.env.VP || "desktop" });
    for (const step of JSON.parse(process.env.STEPS)) {
      if (step.wait) await sleep(step.wait);
      if (step.click !== undefined) await p.ev(`document.querySelectorAll('section.scene button')[${step.click}].click()`);
      if (step.eval) console.log(JSON.stringify(await p.ev(step.eval)));
      if (step.shot) save(step.shot + ".png", await p.shotEl("section.scene"));
    }
    await p.close();
  }

  if (mode === "act") {
    // usage: ONLY=<scene> BTN=<index,index> VP=desktop|mobile node drive.mjs act  -> OUT/act-<scene>-<vp>-<btnseq>-<ms>.png + printed hints
    const name = process.env.ONLY, path = SCENES[name], vpn = process.env.VP || "desktop", seq = (process.env.BTN || "0").split(",").map(Number);
    const p = await open(b, "/" + path + "/", { vp: vpn });
    await sleep(1500);
    for (const bi of seq) {
      const c = await p.ev(`(()=>{const e=document.querySelectorAll('section.scene button')[${bi}];e.scrollIntoView({block:"center",behavior:"instant"});const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})()`);
      await p.mouse("mousePressed", c[0], c[1]); await p.mouse("mouseReleased", c[0], c[1]);
      if (process.env.DET) { // deterministic: step the simulation instead of waiting
        for (const n of [6, 60, 150, 420]) { await p.ev(`(()=>{const x=document.querySelector('section.scene').__w3;x.step(${n === 6 ? 6 : n - (n === 60 ? 6 : n === 150 ? 60 : 150)});x.render()})()`); save(`act-${name}-${vpn}-b${bi}-s${n}.png`, await p.shotEl('section.scene')); console.log(bi, 's' + n, await p.ev(`document.querySelector('section.scene [data-note]').textContent`)); }
        continue;
      }
      let last = 0;
      for (const t of [150, 500, 1100, 2200]) { await sleep(t - last); last = t; const h = await p.ev(`document.querySelector('section.scene [data-note]').textContent`); save(`act-${name}-${vpn}-b${bi}-${t}.png`, await p.shotEl("section.scene")); console.log(bi, t, h); }
    }
    await p.close();
  }
} finally { await b.close(); }
