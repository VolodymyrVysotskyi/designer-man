#!/usr/bin/env node
// Designer Man · захоплення екранів для design review. Без залежностей: Node ≥ 22 + Google Chrome (CDP).
//
//   node capture.mjs shots --out <dir> <url|file> [<url|file> …]
//       Кожен екран флоу × (desktop 1440×900, mobile 390×844):
//       NN-<vp>.png (перший екран), NN-<vp>-full.png (вся сторінка), NN-<vp>.json (measure.js)
//
//   node capture.mjs fix --out <dir> --name F1 --css <file.css> [--selector <css>] [--mobile] <url|file>
//       Скриншот «до» і «після» інʼєкції CSS, обрізаний по елементу: F1-before.png, F1-after.png
//
//   node capture.mjs boxes reviews/<id>/review.json
//       Дописує box {x,y,w,h} (CSS px від верху сторінки) у кожен where з selector — для кропів і маркерів звіту
import { spawn } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, realpathSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const MEASURE = readFileSync(join(HERE, "measure.js"), "utf8");
const CHROME = [
  process.env.CHROME_PATH,
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/usr/bin/google-chrome",
].find(p => p && existsSync(p));
const VIEWPORTS = {
  desktop: { width: 1440, height: 900, mobile: false, deviceScaleFactor: 1 },
  mobile: { width: 390, height: 844, mobile: true, deviceScaleFactor: 2,
    ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" },
};
const MAX_FULL = 8000;

const BOOL = new Set(["mobile"]);
function parseArgs(argv) {
  const [cmd, ...rest] = argv, opts = { targets: [] };
  for (let i = 0; i < rest.length; i++) {
    const a = rest[i];
    if (a.startsWith("--")) { const k = a.slice(2); opts[k] = BOOL.has(k) || rest[i + 1] == null || rest[i + 1].startsWith("--") ? true : rest[++i]; }
    else opts.targets.push(a);
  }
  return { cmd, opts };
}
const toUrl = t => /^[a-z]+:\/\//i.test(t) ? t : pathToFileURL(resolve(t)).href;
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function launch() {
  if (!CHROME) throw new Error("Chrome не знайдено (задай CHROME_PATH)");
  const profile = mkdtempSync(join(tmpdir(), "dm-chrome-"));
  const proc = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`,
    "--no-first-run", "--no-default-browser-check", "--hide-scrollbars",
    // CHROME_FLAGS — додаткові прапорці через пробіл (у Linux-контейнері від root: --no-sandbox)
    ...(process.env.CHROME_FLAGS || "").split(" ").filter(Boolean), "about:blank"], { stdio: "ignore", detached: true });
  // Chrome записує порт і шлях у DevToolsActivePort — надійніше, ніж парсити stderr
  let wsUrl;
  for (let i = 0; i < 100 && !wsUrl; i++) {
    const f = join(profile, "DevToolsActivePort");
    if (existsSync(f)) { const [port, path] = readFileSync(f, "utf8").trim().split("\n"); if (path) wsUrl = `ws://127.0.0.1:${port}${path}`; }
    if (!wsUrl) await sleep(150);
  }
  if (!wsUrl) { try { process.kill(-proc.pid); } catch {} throw new Error("Chrome не відповів"); }
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map(), listeners = [];
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id); msg.error ? rej(new Error(msg.error.message)) : res(msg.result); }
    else if (msg.method) listeners.forEach(l => l(msg));
  };
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    const mid = ++id; pending.set(mid, { res, rej }); ws.send(JSON.stringify({ id: mid, method, params, sessionId }));
  });
  const close = async () => {
    await Promise.race([send("Browser.close").catch(() => {}), sleep(3000)]);
    try { ws.close(); } catch {}
    try { process.kill(-proc.pid); } catch {}
    await sleep(300);
    try { rmSync(profile, { recursive: true, force: true }); } catch {}
  };
  return { send, on: l => listeners.push(l), close };
}

async function openPage(b, url, vp) {
  const { targetId } = await b.send("Target.createTarget", { url: "about:blank" });
  const { sessionId: s } = await b.send("Target.attachToTarget", { targetId, flatten: true });
  const S = (m, p) => b.send(m, p, s);
  await S("Page.enable"); await S("Runtime.enable");
  await S("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: vp.deviceScaleFactor, mobile: vp.mobile });
  if (vp.mobile) { await S("Emulation.setUserAgentOverride", { userAgent: vp.ua }); await S("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 }); }
  // Багато сайтів проявляють контент анімацією; reduced-motion показує його одразу
  await S("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  const loaded = new Promise(res => { b.on(m => { if (m.sessionId === s && m.method === "Page.loadEventFired") res(); }); setTimeout(res, 20000); });
  await S("Page.navigate", { url });
  await loaded;
  // Запобіжник: жоден крок підготовки не чекає довше за ліміт (інакше сторінка з догрузкою вішає весь прогін)
  const within = (p, ms) => Promise.race([p.catch(() => {}), sleep(ms)]);
  await within(S("Runtime.evaluate", { expression: "document.fonts && document.fonts.ready.then(() => 1)", awaitPromise: true }), 10000);
  // Прокрутка до низу, щоб спрацював lazy-load картинок і відео; далі чекаємо їх (≤ 8 с) і вертаємось нагору
  await within(S("Runtime.evaluate", { awaitPromise: true, expression: `(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    // ≤ 80 кроків: на сторінках з нескінченною догрузкою scrollHeight росте безкінечно
    for (let y = 0, i = 0; y < document.documentElement.scrollHeight && i < 80; y += innerHeight * 0.8, i++) { scrollTo(0, y); await wait(150); }
    scrollTo(0, document.documentElement.scrollHeight); await wait(300);
    const t0 = Date.now();
    while (Date.now() - t0 < 8000) {
      const imgs = [...document.images].every(i => i.complete);
      const vids = [...document.querySelectorAll("video")].every(v => v.readyState >= 2 || v.error);
      if (imgs && vids) break;
      await wait(200);
    }
    scrollTo(0, 0); return 1;
  })()` }), 30000);
  await sleep(1000);
  // Інтро-анімації: чекаємо (≤ 12 с), поки текст першого екрана стане видимим (opacity ≥ 0.95 з предками, не зсунутий за межі екрана),
  // і ще 700 мс на завершення переходів. Фіксований sleep знімав сторінку до появи hero-тексту.
  await within(S("Runtime.evaluate", { awaitPromise: true, expression: `(async () => {
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const visible = el => {
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.height < 1 || r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth) return false;
      for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
        const cs = getComputedStyle(n);
        if (cs.visibility === "hidden" || cs.display === "none" || parseFloat(cs.opacity) < 0.95) return false;
      }
      return true;
    };
    const ready = () => {
      const heads = [...document.querySelectorAll("h1, h2, main p")].filter(e => e.textContent.trim());
      const inFold = heads.filter(e => { const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0 && r.width > 0; });
      return !inFold.length ? true : inFold.every(visible);
    };
    // Плавна прокрутка (Lenis тощо) повертається вгору повільно: тиснемо scrollTo, поки не опинимось нагорі
    const t1 = Date.now();
    while (Date.now() - t1 < 6000 && scrollY > 1) { document.documentElement.style.scrollBehavior = "auto"; scrollTo({ top: 0, behavior: "instant" }); await wait(200); }
    const t0 = Date.now();
    while (Date.now() - t0 < 12000 && !ready()) await wait(250);
    await wait(700); return 1;
  })()` }), 15000);
  const evalJs = async expr => (await S("Runtime.evaluate", { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
  const shot = async clip => Buffer.from((await S("Page.captureScreenshot", { format: "png", ...(clip ? { clip: { ...clip, scale: 1 }, captureBeyondViewport: true } : {}) })).data, "base64");
  return { S, evalJs, shot, close: () => b.send("Target.closeTarget", { targetId }) };
}

async function shots(opts) {
  const out = resolve(opts.out || "."); mkdirSync(out, { recursive: true });
  const b = await launch(), index = [];
  try {
    for (const [i, t] of opts.targets.entries()) {
      const nn = String(i + 1).padStart(2, "0"), url = toUrl(t), entry = { n: nn, url, viewports: {} };
      for (const [name, vp] of Object.entries(VIEWPORTS)) {
        const p = await openPage(b, url, vp);
        writeFileSync(join(out, `${nn}-${name}.png`), await p.shot());
        const h = Math.min(MAX_FULL, await p.evalJs("Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight || 0)"));
        writeFileSync(join(out, `${nn}-${name}-full.png`), await p.shot({ x: 0, y: 0, width: vp.width, height: h }));
        const m = await p.evalJs(MEASURE);
        writeFileSync(join(out, `${nn}-${name}.json`), JSON.stringify(m, null, 2));
        entry.title = entry.title || await p.evalJs("document.title");
        entry.viewports[name] = { width: vp.width, fold: `${nn}-${name}.png`, full: `${nn}-${name}-full.png`, measure: `${nn}-${name}.json`, pageHeight: h };
        await p.close();
        console.log(`✓ ${nn} ${name}  ${url}`);
      }
      index.push(entry);
    }
    writeFileSync(join(out, "capture.json"), JSON.stringify({ captured: new Date().toISOString(), screens: index }, null, 2));
  } finally { await b.close(); }
}

async function fix(opts) {
  const out = resolve(opts.out || "."); mkdirSync(out, { recursive: true });
  const css = readFileSync(resolve(opts.css), "utf8"), name = opts.name || "fix";
  const vp = VIEWPORTS[opts.mobile ? "mobile" : "desktop"], url = toUrl(opts.targets[0]);
  const b = await launch();
  try {
    const p = await openPage(b, url, vp);
    const clipOf = async () => {
      if (!opts.selector) return { x: 0, y: 0, width: vp.width, height: vp.height };
      const r = await p.evalJs(`(() => { const el = document.querySelector(${JSON.stringify(opts.selector)}); if (!el) return null;
        el.scrollIntoView({ block: "center" }); const r = el.getBoundingClientRect();
        return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; })()`);
      if (!r) throw new Error(`Селектор не знайдено: ${opts.selector}`);
      const pad = 24, x = Math.max(0, r.x - pad), y = Math.max(0, r.y - pad);
      return { x, y, width: Math.min(vp.width - x, r.w + pad * 2), height: r.h + pad * 2 };
    };
    writeFileSync(join(out, `${name}-before.png`), await p.shot(await clipOf()));
    await p.evalJs(`(() => { const s = document.createElement("style"); s.textContent = ${JSON.stringify(css)}; document.head.append(s); })()`);
    await sleep(400);
    writeFileSync(join(out, `${name}-after.png`), await p.shot(await clipOf()));
    console.log(`✓ ${name}-before.png / ${name}-after.png`);
  } finally { await b.close(); }
}

// Координати елементів для кропів і маркерів у звіті: для кожного where з selector і без box
async function boxes(opts) {
  const file = resolve(opts.targets[0]);
  const review = JSON.parse(readFileSync(file, "utf8"));
  const urlOf = Object.fromEntries((review.flow || []).map(s => [s.n, s.url]));
  const items = [...(review.findings || []), ...(review.strengths || [])].flatMap(x => x.where || []).filter(w => w.selector && !w.box);
  const groups = {};
  items.forEach(w => (groups[`${w.screen}|${w.viewport}`] ||= []).push(w));
  const b = await launch();
  try {
    for (const [key, ws] of Object.entries(groups)) {
      const [screen, vp] = key.split("|");
      if (!urlOf[screen] || !VIEWPORTS[vp]) { console.log(`⚠ немає екрана ${screen} / вʼюпорта ${vp}`); continue; }
      const p = await openPage(b, urlOf[screen], VIEWPORTS[vp]);
      for (const w of ws) {
        const r = await p.evalJs(`(() => { let all; try { all = [...document.querySelectorAll(${JSON.stringify(w.selector)})]; } catch { return null; }
          const vis = all.filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
          const el = vis[${w.index || 0}]; if (!el) return null;
          const r = el.getBoundingClientRect(); return { x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height) }; })()`);
        if (r && r.w && r.h) w.box = r; else console.log(`⚠ не знайдено: ${w.selector} (екран ${screen}, ${vp})`);
      }
      await p.close();
      console.log(`✓ ${screen} ${vp}: ${ws.filter(w => w.box).length}/${ws.length}`);
    }
    writeFileSync(file, JSON.stringify(review, null, 2));
  } finally { await b.close(); }
}

// Спільне з іншими скілами (calibrate-taste): браузер і відкриття сторінки
export { launch, openPage, VIEWPORTS, toUrl, sleep };

// CLI — лише коли файл запущено напряму, а не імпортовано
if (process.argv[1] && fileURLToPath(import.meta.url) === realpathSync(resolve(process.argv[1]))) {
  const { cmd, opts } = parseArgs(process.argv.slice(2));
  const run = { shots, fix, boxes }[cmd];
  if (!run || !opts.targets.length) {
    console.error("Використання:\n  node capture.mjs shots --out <dir> <url|file> […]\n  node capture.mjs fix --out <dir> --name F1 --css fix.css [--selector .btn] [--mobile] <url|file>\n  node capture.mjs boxes reviews/<id>/review.json");
    process.exit(1);
  }
  run(opts).catch(e => { console.error("✗", e.message); process.exit(1); });
}
