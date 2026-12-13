#!/usr/bin/env node
// Designer Man · суддя для знахідок типу «поріг». Останнє слово не за моделлю, а за виміром.
//
//   node judge.mjs <review.json> [--runs 3] [--only F1,F3]
//       Для кожної знахідки з полем `judge` і перевіркою, яку суддя вміє міряти, робить N незалежних
//       прогонів (новий браузер, новий профіль) і пише результат у finding.judge.result.
//   node judge.mjs --card <card.json> [--runs 3]
//       Те саме для однієї картки (той самий формат, що finding: check + judge).
//
// Статус: confirmed — дефект відтворився в N з N прогонів; rejected — у 0 з N; flaky — інакше
// (іде власнику з позначкою «нестабільно», не виправляється мовчки); error — хоч один прогін нічого не виміряв
// (селектор, фон-картинка): виправ картку й повтори; not_judged — перевірку скрипт не міряє
// (chk-a11y-02, chk-mob-02, евристика, ремесло): рішення за челенджером і нарадою.
//
// Що міряє (поріг з review-core.md → «тест падає», якщо):
//   chk-a11y-01  контраст тексту з урахуванням opacity елемента й предків < need (4.5, великий текст 3; або judge.min)
//   chk-int-02   ціль < 24 px за шириною чи висотою (або judge.min)
//   chk-mob-01   ціль < 44 px (або judge.min)
//   chk-a11y-04  на ширині 320 px є горизонтальний скрол (scrollWidth > clientWidth)
//   chk-a11y-03  елемент не досяжний справжніми натисканнями Tab або фокус на ньому не змінює жодного пікселя
//
// judge = { url, viewport: "desktop" | "mobile" | "320" | {width,height,mobile}, selector, index?, min?,
//           setup?: [{ storage: {k: v} } | { click: "<css>" } | { hash: "#x" } | { wait: ms } | { eval: "<js>" }] }
// storage пишеться в localStorage і сторінка перезавантажується; після setup суддя чекає 3 с за замовчуванням
// (переходи кольору палітр довго не закінчуються).
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { launch, openPage, VIEWPORTS, toUrl, sleep } from "./capture.mjs";

const JUDGED = new Set(["chk-a11y-01", "chk-int-02", "chk-mob-01", "chk-a11y-04", "chk-a11y-03"]);
const MIN = { "chk-int-02": 24, "chk-mob-01": 44 };

function viewportOf(check, v) {
  if (check === "chk-a11y-04") return { width: 320, height: 640, mobile: true, deviceScaleFactor: 1, ua: VIEWPORTS.mobile.ua };
  if (v && typeof v === "object") return { deviceScaleFactor: 1, ...v };
  if (v === "320") return { width: 320, height: 640, mobile: true, deviceScaleFactor: 1, ua: VIEWPORTS.mobile.ua };
  return { ...(VIEWPORTS[v || "desktop"] || VIEWPORTS.desktop), deviceScaleFactor: 1 };
}

const FIND = (sel, index) => `(() => { let all; try { all = [...document.querySelectorAll(${JSON.stringify(sel)})]; } catch { return null; }
  const vis = all.filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; });
  return vis[${index || 0}] || null; })()`;

// Контраст з opacity: колір тексту змішується з фоном з альфою = alpha(color) × добуток opacity елемента й предків
const CONTRAST = (sel, index) => `(() => {
  const el = ${FIND(sel, index)}; if (!el) return { error: "селектор не знайдено" };
  const cx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const rgba = c => { cx.clearRect(0,0,1,1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0,0,1,1); const d = cx.getImageData(0,0,1,1).data; return [d[0], d[1], d[2], d[3] / 255]; };
  let bg = null, op = 1;
  for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
    const s = getComputedStyle(n); op *= parseFloat(s.opacity);
    if (!bg) { if (s.backgroundImage !== "none") return { error: "фон-картинка: контраст не визначити скриптом" };
      const c = rgba(s.backgroundColor); if (c[3] > 0.5) bg = c.slice(0, 3); }
  }
  bg = bg || [255, 255, 255];
  const s = getComputedStyle(el), f = rgba(s.color), a = f[3] * op;
  const fg = f.slice(0, 3).map((v, i) => v * a + bg[i] * (1 - a));
  const lum = ([r, g, b]) => { const t = v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; return 0.2126*t(r) + 0.7152*t(g) + 0.0722*t(b); };
  const [x, y] = [lum(fg), lum(bg)].sort((p, q) => q - p);
  const px = parseFloat(s.fontSize), large = px >= 24 || (+s.fontWeight >= 700 && px >= 18.66);
  return { ratio: +((x + 0.05) / (y + 0.05)).toFixed(2), need: large ? 3 : 4.5, size: px, opacity: +op.toFixed(3) };
})()`;

const RECT = (sel, index) => `(() => { const el = ${FIND(sel, index)}; if (!el) return null;
  el.scrollIntoView({ block: "center" }); const r = el.getBoundingClientRect();
  return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; })()`;

async function tab(p) {
  const k = { key: "Tab", code: "Tab", windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 };
  await p.S("Input.dispatchKeyEvent", { type: "rawKeyDown", ...k });
  await p.S("Input.dispatchKeyEvent", { type: "keyUp", ...k });
  await sleep(120);
}

async function setup(p, steps = []) {
  for (const st of steps) {
    if (st.storage) {
      await p.evalJs(`(() => { const o = ${JSON.stringify(st.storage)}; for (const k in o) localStorage.setItem(k, o[k]); return 1; })()`);
      await p.evalJs("location.reload(), 1"); await sleep(2500);
    } else if (st.click) await p.evalJs(`(() => { const el = document.querySelector(${JSON.stringify(st.click)}); el && el.click(); return !!el; })()`);
    else if (st.hash) await p.evalJs(`(location.hash = ${JSON.stringify(st.hash)}, 1)`);
    else if (st.eval) await p.evalJs(st.eval);
    if (st.wait) await sleep(st.wait);
  }
  if (steps.length) await sleep(3000);
}

// Один прогін: { defect: true|false|null, value, note }
async function runOnce(check, j) {
  const b = await launch();
  try {
    const vp = viewportOf(check, j.viewport);
    const p = await openPage(b, toUrl(j.url), vp);
    await setup(p, j.setup);
    if (check === "chk-a11y-01") {
      const m = await p.evalJs(CONTRAST(j.selector, j.index));
      if (m.error) return { defect: null, note: m.error };
      const need = j.min || m.need;
      return { defect: m.ratio < need, value: `${m.ratio}:1 (треба ${need}, ${m.size}px, opacity ${m.opacity})` };
    }
    if (check === "chk-int-02" || check === "chk-mob-01") {
      const r = await p.evalJs(RECT(j.selector, j.index));
      if (!r) return { defect: null, note: "селектор не знайдено" };
      const min = j.min || MIN[check];
      return { defect: r.w < min || r.h < min, value: `${Math.round(r.w)}×${Math.round(r.h)} px (треба ≥ ${min})` };
    }
    if (check === "chk-a11y-04") {
      const o = await p.evalJs(`(() => { const d = document.documentElement; return { sw: d.scrollWidth, cw: d.clientWidth }; })()`);
      return { defect: o.sw > o.cw, value: `scrollWidth ${o.sw} / clientWidth ${o.cw} на 320 px` };
    }
    if (check === "chk-a11y-03") {
      const target = `window.__judgeTarget = ${FIND(j.selector, j.index)}`;
      if (!await p.evalJs(`(${target}, !!window.__judgeTarget)`)) return { defect: null, note: "селектор не знайдено" };
      let n = 0, reached = false;
      for (; n < (j.maxTabs || 80) && !reached; n++) { await tab(p); reached = await p.evalJs("document.activeElement === window.__judgeTarget"); }
      if (!reached) return { defect: true, value: `не досяжний за ${n} натискань Tab` };
      await sleep(400);
      const r = await p.evalJs(`(() => { const r = window.__judgeTarget.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; })()`);
      const pad = 8, clip = { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad), width: r.w + pad * 2, height: r.h + pad * 2 };
      const focused = await p.shot(clip);
      await p.evalJs("(document.activeElement.blur(), 1)"); await sleep(400);
      const blurred = await p.shot(clip);
      return { defect: focused.equals(blurred), value: `досяжний за ${n} Tab; фокус ${focused.equals(blurred) ? "не змінює жодного пікселя" : "видно (є різниця в пікселях)"}` };
    }
  } finally { await b.close(); }
}

async function judgeOne(f, runs) {
  if (!f.judge) return null;
  if (!JUDGED.has(f.check)) return { status: "not_judged", note: "перевірку скрипт не міряє: рішення за челенджером і нарадою", at: new Date().toISOString() };
  const results = [];
  for (let i = 0; i < runs; i++) {
    try { results.push(await runOnce(f.check, f.judge)); }
    catch (e) {
      if (/Chrome/.test(e.message)) throw e; // браузер не стартує: судити нічим, зупиняємо весь прогін
      results.push({ defect: null, note: e.message });
    }
  }
  const yes = results.filter(r => r.defect === true).length, no = results.filter(r => r.defect === false).length;
  // error — хоч один прогін нічого не виміряв: це не вердикт, а поломка картки чи сторінки (виправ judge і повтори)
  const status = yes + no < runs ? "error" : yes === runs ? "confirmed" : no === runs ? "rejected" : "flaky";
  return { status, failed: `${yes}/${runs}`, runs: results, at: new Date().toISOString() };
}

const args = process.argv.slice(2), opt = k => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : null; };
const runs = +(opt("runs") || 3), only = opt("only")?.split(",");
const card = opt("card"), file = card || args.find(a => !a.startsWith("--") && a !== opt("runs") && a !== opt("only"));
if (!file) { console.error("Використання:\n  node judge.mjs <review.json> [--runs 3] [--only F1,F3]\n  node judge.mjs --card <card.json> [--runs 3]"); process.exit(1); }

const path = resolve(file), doc = JSON.parse(readFileSync(path, "utf8"));
const items = card ? [doc] : (doc.findings || []).filter(f => !only || only.includes(f.id));
for (const f of items) {
  let r;
  try { r = await judgeOne(f, runs); } catch (e) { console.error(`✗ ${e.message} (CHROME_PATH, CHROME_FLAGS)`); process.exit(1); }
  if (!r) continue;
  f.judge.result = r;
  const mark = { confirmed: "✓ підтверджено", rejected: "✗ відхилено", flaky: "~ нестабільно", error: "? не виміряно", not_judged: "· не судиться" }[r.status];
  console.log(`${mark}  ${f.id || "card"} ${f.check}${r.failed ? `  (падає ${r.failed})` : ""}`);
  (r.runs || []).forEach((x, i) => console.log(`    ${i + 1}: ${x.defect === null ? "?" : x.defect ? "падає" : "не падає"}  ${x.value || x.note || ""}`));
}
writeFileSync(path, JSON.stringify(doc, null, 2));
