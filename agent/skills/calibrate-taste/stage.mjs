#!/usr/bin/env node
// Designer Man · калібрування смаку: підготувати зібраний набір до publish_files.
//
//   node agent/skills/calibrate-taste/stage.mjs agent/evals/taste-calibration/<YYYY-MM-DD> [<куди>]
//
// publish_files бере файли лише з папки поточної сесії. Щоденна рутина працює в тимчасовій
// scratch-папці, а не в репозиторії, тому набір (index.html + img/ за set.json) копіюється
// в <куди> (за замовчуванням — поточна папка процесу, тобто папка сесії, підпапка calibration-<дата>).
// Друкує рядок `Artifact files=[…]` з абсолютними шляхами копій — передай його в publish_files.
import { mkdirSync, copyFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const [setArg, destArg] = process.argv.slice(2);
if (!setArg) { console.error("Використання: node stage.mjs <…/taste-calibration/YYYY-MM-DD> [<куди>]"); process.exit(1); }
const src = resolve(setArg);
const setPath = join(src, "set.json");
if (!existsSync(setPath)) { console.error(`Немає ${setPath}: спершу build.mjs`); process.exit(1); }
const set = JSON.parse(readFileSync(setPath, "utf8"));
const dest = resolve(destArg || join(process.cwd(), `calibration-${set.date}`));

const files = ["index.html", ...set.pairs.flatMap(p => [p.img.a, p.img.b])];
const missing = files.filter(f => !existsSync(join(src, f)));
if (missing.length) { console.error("Бракує файлів: " + missing.join(", ")); process.exit(1); }

rmSync(dest, { recursive: true, force: true });
mkdirSync(join(dest, "img"), { recursive: true });
for (const f of files) copyFileSync(join(src, f), join(dest, f));

console.log(`${set.pairs.length} пар, ${files.length} файлів → ${dest}`);
console.log("Artifact files=" + JSON.stringify(files.map(f => ({ as: f, path: join(dest, f) }))));
