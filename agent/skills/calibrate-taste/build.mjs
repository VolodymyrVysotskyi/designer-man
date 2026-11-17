#!/usr/bin/env node
// Designer Man · калібрування смаку: рендер пар зі специфікації в картинки й сторінку.
//
//   node agent/skills/calibrate-taste/build.mjs agent/evals/taste-calibration/<YYYY-MM-DD>/spec.json [--only p04,p08]
//   --only — перерендерити лише ці пари; решта (картинки й порядок А/Б) лишається з попереднього set.json
//
// Пише поруч зі spec.json: img/<id>-a.jpg, img/<id>-b.jpg, set.json і index.html (для публікації як Artifact).
// Формат spec.json — у SKILL.md. Порядок А/Б для кожної пари випадковий (захист від упередження позиції).
import { mkdirSync, writeFileSync, readFileSync, rmSync, mkdtempSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import { launch, openPage, VIEWPORTS, toUrl, sleep } from "../design-review/capture.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const FONTS = `<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Inter+Tight:wght@400;500;600;700&display=swap" rel="stylesheet">`;
const BASE_CSS = `*{box-sizing:border-box}html,body{margin:0}body{font-family:"Instrument Sans",system-ui,sans-serif;color:#1B1B1F;background:#FBFBF9;-webkit-font-smoothing:antialiased}`;

const args = process.argv.slice(2), oi = args.indexOf("--only");
const only = oi >= 0 ? new Set(String(args[oi + 1] || "").split(",").filter(Boolean)) : null;
const specArg = args.find((a, i) => !a.startsWith("--") && (oi < 0 || i !== oi + 1));
if (!specArg) { console.error("Використання: node build.mjs <…/spec.json> [--only p01,p02]"); process.exit(1); }
const specPath = resolve(specArg);
const spec = JSON.parse(readFileSync(specPath, "utf8"));
const out = dirname(specPath), imgDir = join(out, "img");
const prev = only && existsSync(join(out, "set.json")) ? JSON.parse(readFileSync(join(out, "set.json"), "utf8")).pairs : [];
if (!only) rmSync(imgDir, { recursive: true, force: true });
mkdirSync(imgDir, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), "dm-cal-"));

// Синтетичний варіант: фрагмент HTML + спільний CSS + CSS варіанта → тимчасовий файл
function syntheticFile(pair) {
  const html = `<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">${FONTS}<style>${BASE_CSS}${pair.css || ""}</style><style id="cal-variant"></style></head><body>${pair.html}</body></html>`;
  const f = join(tmp, `${pair.id}.html`); writeFileSync(f, html); return pathToFileURL(f).href;
}

async function clipOf(p, selector, vp, maxHeight = 2400) {
  if (!selector) return { x: 0, y: 0, width: vp.width, height: vp.height };
  // Знімаємо лише видиму область (без captureBeyondViewport: він міняє висоту вікна, і верстка на svh/vh
  // та підгонці під екран розʼїжджається між А і Б). Елемент прокручуємо у видиму зону без анімації
  // і чекаємо, доки положення стабілізується (плавний скрол на кшталт Lenis).
  const r = await p.evalJs(`(async () => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return null;
    document.documentElement.style.scrollBehavior = "auto";
    const top = el.getBoundingClientRect().top + scrollY;
    if (top < scrollY || top + Math.min(el.offsetHeight, innerHeight * 0.8) > scrollY + innerHeight) scrollTo({ top: Math.max(0, top - 96), behavior: "instant" });
    const m = () => { const r = el.getBoundingClientRect(); return { x: Math.round(r.left + scrollX), y: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height), vy: Math.round(scrollY), vh: innerHeight }; };
    let a = m();
    for (let i = 0; i < 15; i++) { await new Promise(r => setTimeout(r, 200)); const b = m(); if (JSON.stringify(a) === JSON.stringify(b)) return b; a = b; }
    return a; })()`);
  if (!r) throw new Error(`селектор не знайдено: ${selector}`);
  const pad = 16, x = Math.max(0, r.x - pad), y = Math.max(r.vy, r.y - pad);
  return { x, y, width: Math.min(vp.width - x, r.w + pad * 2), height: Math.max(1, Math.min(r.h + pad * 2, maxHeight, r.vy + r.vh - y)) };
}

async function shoot(p, clip, file) {
  const { data } = await p.S("Page.captureScreenshot", { format: "jpeg", quality: 86, clip: { ...clip, scale: 1 } });
  writeFileSync(file, Buffer.from(data, "base64"));
}

const setCss = (p, css) => p.evalJs(`(() => { let s = document.getElementById("cal-variant");
  if (!s) { s = document.createElement("style"); s.id = "cal-variant"; document.head.append(s); } s.textContent = ${JSON.stringify(css || "")}; return 1; })()`);

const b = await launch();
const pairs = [];
try {
  for (const pair of spec.pairs) {
    if (only && !only.has(pair.id)) { const old = prev.find(x => x.id === pair.id); if (old) pairs.push(old); continue; }
    const vp = pair.viewport
      ? { width: pair.viewport.width, height: pair.viewport.height, mobile: !!pair.viewport.mobile, deviceScaleFactor: pair.viewport.dpr || 2, ua: VIEWPORTS.mobile.ua }
      : VIEWPORTS[pair.mobile ? "mobile" : "desktop"];
    const files = { a: `img/${pair.id}-a.jpg`, b: `img/${pair.id}-b.jpg` };
    try {
      if (pair.part === "reference") {
        // Два різні сайти: кожен відкривається окремо
        for (const k of ["a", "b"]) {
          const v = pair[k], p = await openPage(b, toUrl(v.url), vp);
          if (v.css) { await setCss(p, v.css); await sleep(300); }
          await shoot(p, await clipOf(p, v.selector, vp, v.maxHeight), join(out, files[k])); await p.close();
        }
      } else {
        // synthetic і portfolio: одна сторінка, варіанти — інʼєкцією CSS
        const url = pair.part === "synthetic" ? syntheticFile(pair) : toUrl(pair.url);
        const p = await openPage(b, url, vp);
        for (const k of ["a", "b"]) {
          await setCss(p, pair[k]?.css); await sleep(350);
          await shoot(p, await clipOf(p, pair.selector, vp, pair.maxHeight), join(out, files[k]));
        }
        await p.close();
      }
      pairs.push({
        id: pair.id, part: pair.part, topic: pair.topic, dimension: pair.dimension || "", context: pair.context || "",
        twin: pair.twin || "", question: pair.question, diff: pair.diff,
        labels: { a: pair.a?.label ?? pair.a?.title ?? "", b: pair.b?.label ?? pair.b?.title ?? "" },
        source: pair.part === "reference" ? { a: pair.a.url, b: pair.b.url } : pair.part === "portfolio" ? { url: pair.url } : undefined,
        img: files, left: prev.find(x => x.id === pair.id)?.left ?? (Math.random() < 0.5 ? "a" : "b"),
      });
      console.log(`✓ ${pair.id} ${pair.part} · ${pair.topic}`);
    } catch (e) { console.error(`✗ ${pair.id}: ${e.message} — пару пропущено`); }
  }
} finally { await b.close(); rmSync(tmp, { recursive: true, force: true }); }

const set = { date: spec.date, built: new Date().toISOString(), pairs };
writeFileSync(join(out, "set.json"), JSON.stringify(set, null, 2));
const page = readFileSync(join(HERE, "page-template.html"), "utf8").replace("/*__SET__*/null", JSON.stringify(set).replace(/</g, "\\u003c"));
writeFileSync(join(out, "index.html"), page);
console.log(`\n${pairs.length}/${spec.pairs.length} пар → ${join(out, "index.html")}`);
console.log("Artifact files=" + JSON.stringify([{ as: "index.html", path: join(out, "index.html") }, ...pairs.flatMap(x => ["a", "b"].map(k => ({ as: x.img[k], path: join(out, x.img[k]) })))]));
