// Шлюз рендера: node verify-render.js <file.html | http://localhost…> [out-prefix (для URL обовʼязковий)]
// Headless Chrome через CDP, 1440, 390 і 320 (дотик), уся висота сторінки. Шукає: лінії крізь текст, накладання,
// текст поверх фігур, обрізання, вихід за картку, боковий скрол, текст < 11px, цілі < 44px (390), криві
// відступи й краї; щипок і перетягування лише показує. Коди: 0 чисто, 2 є дефекти, інше — перевірка не відбулась.
// Лінії (SVG і canvas): крізь чужий блок, одна по одній, перетини понад поріг; позначки в <out>-<ширина>-lines.png.
// Чистий результат не означає «гарно»: знімки все одно треба переглянути очима.
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const isUrl = /^https?:/.test(process.argv[2] || '');
const file = isUrl ? process.argv[2] : path.resolve(process.argv[2]);
const out = process.argv[3] || (isUrl ? path.join(os.tmpdir(), 'verify-render') : file.replace(/\.html$/, ''));
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Іконки в кнопках і дропдаунах (власник, 22.12: «вічна проблема»). Окрема функція: її ганяємо ще раз на відкритих меню.
function controlCheck() {
  const R = { iconOffCenter: [], nativeSelect: [], nativeMarker: [], glyphIcon: [], unevenPadding: [], nestedRadius: [] };
  const vis = e => { if (e.checkVisibility && !e.checkVisibility()) return false; if (!e.getClientRects().length) return false; const s = getComputedStyle(e); return s.visibility !== 'hidden' && +s.opacity !== 0; };
  const name = e => (e.getAttribute('aria-label') || (e.selectedOptions && e.selectedOptions[0] && e.selectedOptions[0].textContent) || e.textContent || e.id || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 28);
  // центр того, що намальовано всередині svg, а не його коробки: крива стрілка часто крива саме в viewBox
  const ink = ic => {
    if (ic.tagName.toLowerCase() === 'svg') {
      const rs = [...ic.querySelectorAll('path,line,polyline,polygon,rect,circle,ellipse,use')].filter(n => !n.closest('defs')).map(n => n.getBoundingClientRect()).filter(q => q.width || q.height);
      if (rs.length) { const l = Math.min(...rs.map(q => q.left)), t = Math.min(...rs.map(q => q.top)), r = Math.max(...rs.map(q => q.right)), b = Math.max(...rs.map(q => q.bottom)); return { left: l, right: r, cx: (l + r) / 2, cy: (t + b) / 2 }; }
    }
    const q = ic.getBoundingClientRect(); return { left: q.left, right: q.right, cx: q.left + q.width / 2, cy: q.top + q.height / 2 };
  };
  const icons = e => [...e.querySelectorAll('svg, img')].filter(i => { const q = i.getBoundingClientRect(); return !(i.ownerSVGElement) && vis(i) && q.width && q.width <= 32 && q.height <= 32; });
  const lines = e => { const out = [], w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { if (!n.textContent.trim() || n.parentElement.closest('svg, select, option')) continue; const g = document.createRange(); g.selectNodeContents(n); for (const q of g.getClientRects()) if (q.width > 1 && q.height > 1) out.push(q); }
    return out; };
  const GLYPH = /[▾▼▿⌄⌵˅∨▸▶►▹◂◀›‹❯❮»«↓↑→←✓✔✕✖×＋]/;

  for (const s of document.querySelectorAll('select')) {
    if (!vis(s) || s.multiple || s.size > 1) continue;
    const cs = getComputedStyle(s);
    if (cs.appearance !== 'none') { R.nativeSelect.push(name(s) + ': стандартна стрілка браузера'); continue; }
    const r = s.getBoundingClientRect();
    const near = icons(s.parentElement).filter(i => { const q = i.getBoundingClientRect(); return q.left >= r.left && q.right <= r.right + 1 && q.top < r.bottom && q.bottom > r.top; });
    if (!near.length) { R.nativeSelect.push(name(s) + ': немає власного SVG поверх select (фонова картинка не міряється)'); continue; }
    const i = ink(near[0]);
    const top = r.top + parseFloat(cs.borderTopWidth) + parseFloat(cs.paddingTop), bottom = r.bottom - parseFloat(cs.borderBottomWidth) - parseFloat(cs.paddingBottom);
    const d = i.cy - (top + bottom) / 2;
    if (Math.abs(d) > 0.5) R.iconOffCenter.push(name(s) + ' dy ' + d.toFixed(1) + 'px');
    const box = near[0].getBoundingClientRect(), gap = r.right - parseFloat(cs.borderRightWidth) - box.right, pad = parseFloat(cs.paddingLeft);
    if (Math.abs(gap - pad) > 1) R.unevenPadding.push(name(s) + ': зліва ' + pad.toFixed(0) + ', від стрілки до краю ' + gap.toFixed(0));
  }

  for (const c of document.querySelectorAll('button, a, summary, [role=button], [role=combobox], [role=menuitem], [role=tab], [role=option]')) {
    if (!vis(c)) continue;
    if (c.tagName === 'SUMMARY') { const cs = getComputedStyle(c); if (cs.display === 'list-item' && cs.listStyleType !== 'none') R.nativeMarker.push(name(c)); }
    const ls = lines(c);
    for (const el of [c, ...c.querySelectorAll('*')]) {
      for (const pseudo of ['::before', '::after']) { const t = getComputedStyle(el, pseudo).content; if (t && t[0] === '"' && GLYPH.test(t)) R.glyphIcon.push(name(c) + ' ' + pseudo); }
      if (!el.ownerSVGElement && [...el.childNodes].some(n => n.nodeType === 3 && /^\s*[▾▼▿⌄⌵˅▸▶►▹◂◀❯❮]\s*$|[▾▼▿⌄⌵˅]\s*$/.test(n.textContent))) R.glyphIcon.push(name(c));
    }
    for (const ic of icons(c)) {
      const i = ink(ic), cr = c.getBoundingClientRect();
      if (!ls.length) {
        const dx = i.cx - (cr.left + cr.width / 2), dy = i.cy - (cr.top + cr.height / 2);
        if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) R.iconOffCenter.push(name(c) + ' dx ' + dx.toFixed(1) + ' dy ' + dy.toFixed(1));
        continue;
      }
      const q = ic.getBoundingClientRect();
      const beside = ls.filter(l => l.right <= q.left + 1 || l.left >= q.right - 1);   // іконка над підписом не міряється по вертикалі
      if (!beside.length) continue;
      const line = beside.sort((a, b) => Math.abs((a.top + a.bottom) / 2 - i.cy) - Math.abs((b.top + b.bottom) / 2 - i.cy))[0];
      const d = i.cy - (line.top + line.bottom) / 2;
      if (Math.abs(d) > 0.5) R.iconOffCenter.push(name(c) + ' dy ' + d.toFixed(1) + 'px');
    }
  }
  // Вкладені скруглення (D-13): зовнішній радіус = внутрішній + поле між краями (рамка входить у поле).
  // Джерело: designer-man/knowledge/inbox/2026-11-19.md (benjitaylor/skills, stageshow, references/craft.md).
  const surface = e => { const s = getComputedStyle(e); return !/rgba\(.*, 0\)|transparent/.test(s.backgroundColor) || parseFloat(s.borderTopWidth) > 0 || s.boxShadow !== 'none'; };
  const radius = (e, q) => { const v = getComputedStyle(e).borderTopLeftRadius.split(' ')[0]; const n = v.endsWith('%') ? parseFloat(v) / 100 * q.width : parseFloat(v) || 0; return Math.min(n, q.width / 2, q.height / 2); };
  for (const inner of document.querySelectorAll('body *')) {
    if (inner.ownerSVGElement || !vis(inner) || !surface(inner)) continue;
    const b = inner.getBoundingClientRect();
    if (b.width < 8 || b.height < 8) continue;
    let outer = inner.parentElement, a, ro = 0;
    for (; outer && outer !== document.body; outer = outer.parentElement) { if (!surface(outer)) continue; a = outer.getBoundingClientRect(); ro = radius(outer, a); if (ro > 0) break; }
    if (!(ro > 0)) continue;
    const ri = radius(inner, b);
    for (const [dx, dy] of [[b.left - a.left, b.top - a.top], [a.right - b.right, b.top - a.top], [b.left - a.left, a.bottom - b.bottom], [a.right - b.right, a.bottom - b.bottom]]) {
      if (dx < 0 || dy < 0 || dx >= ro || dy >= ro) continue;   // кут внутрішнього не в зоні кута зовнішнього
      const want = Math.max(0, ro - (dx + dy) / 2);
      if (Math.abs(dx - dy) > 2 || Math.abs(ri - want) > 2) {
        R.nestedRadius.push(name(inner).slice(0, 30) + ' в ' + (outer.className || outer.tagName) + ': зовнішній ' + ro.toFixed(0) + ', поле ' + dx.toFixed(0) + '/' + dy.toFixed(0) + ', внутрішній ' + ri.toFixed(0) + ', треба ' + want.toFixed(0));
        break;
      }
    }
  }
  for (const k of Object.keys(R)) R[k] = [...new Set(R[k])].slice(0, 12);
  return R;
}

// Відкриває по одному випадні меню (details, aria-expanded/haspopup) і повторює перевірку контролів.
async function openMenusCheck(check) {
  const found = {}, wait = () => new Promise(r => setTimeout(r, 300));
  const sel = 'summary, [aria-haspopup]:not([aria-haspopup=false]), [aria-expanded=false]';
  const n = Math.min(12, document.querySelectorAll(sel).length);
  for (let k = 0; k < n; k++) {
    const t = document.querySelectorAll(sel)[k]; if (!t || !t.getClientRects().length) continue;
    t.click(); await wait();
    for (const [key, list] of Object.entries(check())) found[key] = [...new Set([...(found[key] || []), ...list])];
    const again = document.querySelectorAll(sel)[k]; if (again) again.click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await wait();
  }
  return found;
}

// Лінії в SVG і canvas (власник, 22.12: лінії залазять на блоки й лежать одна на одній, а шлюз був зелений).
// Три дефекти: лінія крізь чужий блок чи текст; дві лінії одна по одній; перетинів більше за поріг (CROSS_MAX, 10).
// «Своє» = той самий data-line / data-task / data-id / data-node; лінія, що кінчається в блоці, з нього й виходить.
function lineCheck(crossMax) {
  const STEP = 3, ALONG = 24, lines = [], blocks = [], marks = [];
  const vis = e => { if (e.checkVisibility && !e.checkVisibility()) return false; const s = getComputedStyle(e); return e.getClientRects().length && s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity !== 0; };
  const rgba = c => { const m = (c || '').match(/[\d.]+/g); return !m || c === 'none' ? [0, 0, 0, 0] : [+m[0], +m[1], +m[2], m[3] === undefined ? 1 : +m[3]]; };
  const lum = c => { const f = v => (v /= 255) <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const page = (() => { const c = rgba(getComputedStyle(document.body).backgroundColor); return c[3] ? c : [255, 255, 255, 1]; })();
  // бліда сітка (контраст із тлом < 1.5) — не лінія, а тло
  const faint = (c, op) => { const a = c[3] * op, m = [0, 1, 2].map(i => c[i] * a + page[i] * (1 - a)), x = lum(m), y = lum(page); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) < 1.5; };
  const opacity = e => { let o = 1; for (let a = e; a && a.nodeType === 1; a = a.parentElement) o *= +getComputedStyle(a).opacity; return o; };
  const ownerOf = e => { const a = e.closest('[data-line],[data-task],[data-id],[data-node]'); return a ? a.dataset.line || a.dataset.task || a.dataset.id || a.dataset.node : null; };
  const names = {}; const title = (o, fb) => { if (!o) return fb; if (!(o in names)) { const g = document.querySelector('[data-task="' + CSS.escape(o) + '"], [data-node="' + CSS.escape(o) + '"]');
    const t = g && [...g.querySelectorAll('text, h1, h2, h3, p, span')].map(n => n.textContent.trim()).find(x => x.length > 4); names[o] = t ? t.slice(0, 28) : String(o).slice(0, 8); } return names[o]; };
  const addLine = (pts, o) => { // o: owner, w, name, W, H (розміри полотна), clip
    if (pts.length < 2) return; let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (len < 8) return;
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y), dx = Math.max(...xs) - Math.min(...xs), dy = Math.max(...ys) - Math.min(...ys);
    // вісь чи лінійка «зараз»: тонка пряма без власника майже на все полотно
    const rule = !o.owner && o.w <= 2 && ((dx < 1 && dy > 0.9 * o.H) || (dy < 1 && dx > 0.9 * o.W));
    if (rule) return;
    lines.push({ ...o, pts, a: pts[0], z: pts[pts.length - 1], straight: dx < 1 || dy < 1 });
  };

  for (const e of document.querySelectorAll('svg path, svg line, svg polyline')) {
    const svg = e.ownerSVGElement; if (!svg || e.closest('defs, marker, symbol, pattern, clipPath, mask') || !vis(e)) continue;
    const sr = svg.getBoundingClientRect(); if (sr.width <= 64 && sr.height <= 64) continue;           // іконки
    const s = getComputedStyle(e), c = rgba(s.stroke), op = opacity(e) * +s.strokeOpacity; if (s.stroke === 'none' || !c[3] || !op || faint(c, op)) continue;
    const m = e.getScreenCTM(); if (!m) continue; let len; try { len = e.getTotalLength(); } catch (x) { continue; } if (!len) continue;
    const scale = Math.hypot(m.a, m.b), n = Math.max(2, Math.ceil(len * scale / STEP)), pts = [];
    for (let k = 0; k <= n; k++) { const p = e.getPointAtLength(len * k / n); pts.push({ x: m.a * p.x + m.c * p.y + m.e, y: m.b * p.x + m.d * p.y + m.f }); }
    addLine(pts, { owner: ownerOf(e), w: parseFloat(s.strokeWidth) * scale || 1, name: (e.getAttribute('class') || e.tagName).split(' ')[0], W: sr.width, H: sr.height, clip: { l: sr.left, t: sr.top, r: sr.right, b: sr.bottom }, space: svg });
  }
  for (const e of document.querySelectorAll('svg rect, svg foreignObject, svg text')) {
    const svg = e.ownerSVGElement; if (!svg || e.closest('defs, marker, symbol, pattern, clipPath, mask') || !vis(e)) continue;
    const sr = svg.getBoundingClientRect(), q = e.getBoundingClientRect(); if (sr.width <= 64 && sr.height <= 64) continue;
    const isText = e.tagName === 'text';
    if (!isText) {
      if (q.width < 16 || q.height < 12 || q.width > 0.8 * sr.width || q.height > 0.8 * sr.height) continue;   // тло колонок і смуг
      const s = getComputedStyle(e), f = rgba(s.fill), k = rgba(s.stroke);
      if (e.tagName === 'rect' && !(f[3] && +s.fillOpacity && !faint(f, +s.fillOpacity)) && !(s.stroke !== 'none' && k[3] && !faint(k, 1)) && !/card/i.test(e.getAttribute('class') || '')) continue;
    }
    if (q.width) blocks.push({ l: q.left, t: q.top, r: q.right, b: q.bottom, owner: ownerOf(e), text: isText ? e.textContent.trim().slice(0, 28) : '', space: svg });
  }
  // HTML-картки поверх SVG-ліній (конектори під вузлами); панелі керування й липкі смуги не блоки
  for (const svg of document.querySelectorAll('svg')) {
    const sr = svg.getBoundingClientRect(); if (sr.width <= 64 || !svg.parentElement || svg.parentElement === document.body) continue;
    for (const e of svg.parentElement.querySelectorAll('*')) {
      if (e.ownerSVGElement || e.tagName === 'svg' || e.contains(svg) || !vis(e) || e.closest('button, nav, [role=toolbar]')) continue;
      const s = getComputedStyle(e); if (s.position === 'fixed' || s.position === 'sticky') continue;
      if (!(rgba(s.backgroundColor)[3] || parseFloat(s.borderTopWidth))) continue;
      if ([...e.children].length && [...e.children].every(c => c.matches('button'))) continue;
      const q = e.getBoundingClientRect(); if (q.width < 16 || q.height < 12 || q.width > 0.8 * sr.width || q.height > 0.8 * sr.height) continue;
      blocks.push({ l: q.left, t: q.top, r: q.right, b: q.bottom, owner: ownerOf(e), text: e.textContent.trim().slice(0, 28), space: svg });
    }
  }
  for (const c of document.querySelectorAll('canvas')) {
    if (!c.__vr || !vis(c)) continue; const q = c.getBoundingClientRect(), kx = q.width / c.width, ky = q.height / c.height, clip = { l: q.left, t: q.top, r: q.right, b: q.bottom };
    const at = p => ({ x: q.left + p[0] * kx, y: q.top + p[1] * ky });
    c.__vr.paths.forEach(p => { const pts = []; p.pts.forEach((v, i) => { const b = at(v); if (i) { const a = pts[pts.length - 1], n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / STEP); for (let k = 1; k < n; k++) pts.push({ x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n }); } pts.push(b); });
      addLine(pts, { owner: null, w: p.w * kx, name: 'canvas', W: q.width, H: q.height, clip, space: c }); });
    c.__vr.boxes.forEach(b => { const a = at([b.l, b.t]), z = at([b.r, b.b]); if (z.x - a.x > 0.8 * q.width || z.y - a.y > 0.8 * q.height) return; blocks.push({ l: a.x, t: a.y, r: z.x, b: z.y, owner: null, text: b.text, space: c }); });
  }
  const seen = (l, p) => p.x >= l.clip.l && p.x <= l.clip.r && p.y >= l.clip.t && p.y <= l.clip.b;
  const inside = (p, b, d) => p.x > b.l + d && p.x < b.r - d && p.y > b.t + d && p.y < b.b - d;
  const label = l => title(l.owner, l.name);
  const R = { lineThroughBlock: [], linesAlong: [], lineCrossings: [] };

  const through = new Set();
  for (const l of lines) for (const b of blocks) {
    if (b.space !== l.space || (l.owner && b.owner === l.owner)) continue;
    if (inside(l.a, b, -4) || inside(l.z, b, -4)) continue;
    const hit = l.pts.filter(p => inside(p, b, 2) && seen(l, p)); if (hit.length * STEP < 8) continue;
    const what = title(b.owner, b.text || 'блок'), key = lines.indexOf(l) + '|' + what; if (through.has(key)) continue; through.add(key);
    R.lineThroughBlock.push(label(l) + ' крізь «' + what + '»'); marks.push(['t', hit]);
  }

  const cell = 8, grid = new Map();
  lines.forEach((l, i) => l.pts.forEach((p, k) => { if (!seen(l, p)) return; const q = l.pts[Math.min(k + 1, l.pts.length - 1)], o = l.pts[Math.max(k - 1, 0)];
    const n = Math.hypot(q.x - o.x, q.y - o.y) || 1, key = Math.floor(p.x / cell) + ':' + Math.floor(p.y / cell); if (!grid.has(key)) grid.set(key, []); grid.get(key).push({ i, k, p, ux: (q.x - o.x) / n, uy: (q.y - o.y) / n }); }));
  const around = p => { const out = [], x = Math.floor(p.x / cell), y = Math.floor(p.y / cell); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) out.push(...(grid.get((x + a) + ':' + (y + b)) || [])); return out; };
  const near = new Map(), cross = [];
  lines.forEach((l, i) => l.pts.forEach((p, k) => {
    if (!seen(l, p)) return; const q = l.pts[Math.min(k + 1, l.pts.length - 1)], o = l.pts[Math.max(k - 1, 0)], n = Math.hypot(q.x - o.x, q.y - o.y) || 1, ux = (q.x - o.x) / n, uy = (q.y - o.y) / n;
    const done = new Set();
    for (const s of around(p)) {
      if (s.i <= i || done.has(s.i)) continue; const m = lines[s.i]; if (m.space !== l.space || (l.owner && m.owner === l.owner)) continue;
      const d = Math.hypot(s.p.x - p.x, s.p.y - p.y), par = Math.abs(ux * s.ux + uy * s.uy);
      if (par > 0.985 && d < Math.max(4, (l.w + m.w) / 2 + 3)) {
        // навмисне накриття: пряма «пройдена частина» іншої товщини точно поверх прямої колії, обидві без власника
        if (!l.owner && !m.owner && l.straight && m.straight && d < STEP && Math.abs(l.w - m.w) > 0.5) continue;
        done.add(s.i); const key = i + ',' + s.i; if (!near.has(key)) near.set(key, []); near.get(key).push(p);
      }
      if (k && s.k) {
        const a = l.pts[k - 1], c = lines[s.i].pts[s.k - 1], rx = p.x - a.x, ry = p.y - a.y, sx = s.p.x - c.x, sy = s.p.y - c.y, den = rx * sy - ry * sx;
        if (Math.abs(den) < 1e-6 || Math.abs(den) / (Math.hypot(rx, ry) * Math.hypot(sx, sy)) < 0.26) continue;
        const t = ((c.x - a.x) * sy - (c.y - a.y) * sx) / den, u = ((c.x - a.x) * ry - (c.y - a.y) * rx) / den;
        if (t < 0 || t > 1 || u < 0 || u > 1) continue;
        const z = { x: a.x + t * rx, y: a.y + t * ry };
        if ([l.a, l.z, m.a, m.z].some(e => Math.hypot(e.x - z.x, e.y - z.y) < 8)) continue;       // стик гілки, а не перетин
        if (cross.some(c => c.i === i && c.j === s.i && Math.hypot(c.x - z.x, c.y - z.y) < 10)) continue;
        cross.push({ i, j: s.i, x: z.x, y: z.y });
      }
    }
  }));
  for (const [key, pts] of near) { if (pts.length * STEP < ALONG) continue; const [i, j] = key.split(',').map(Number); R.linesAlong.push(label(lines[i]) + ' ∥ ' + label(lines[j]) + ' ' + pts.length * STEP + 'px'); marks.push(['a', pts]); }
  if (cross.length > crossMax) { R.lineCrossings.push(cross.length + ' перетинів при порозі ' + crossMax); cross.forEach(c => marks.push(['x', [c]])); }

  const counts = { through: R.lineThroughBlock.length, along: R.linesAlong.length, crossings: cross.length, lines: lines.length, blocks: blocks.length };
  for (const k of Object.keys(R)) R[k] = R[k].slice(0, 12);
  // знімок із позначками: червоне — крізь блок, синє — одна по одній, кружки — перетини
  return { issues: R, counts, marks: marks.map(([t, pts]) => [t, pts.map(p => [Math.round(p.x), Math.round(p.y)])]) };
}

// малюємо через DOM: вбудований style сторінка з CSP може заборонити
function drawMarks(marks) {
  const NS = 'http://www.w3.org/2000/svg', o = document.createElementNS(NS, 'svg'); o.id = '__vr_marks';
  Object.assign(o.style, { position: 'fixed', left: '0', top: '0', width: innerWidth + 'px', height: innerHeight + 'px', pointerEvents: 'none', zIndex: '2147483647' });
  for (const [t, pts] of marks) for (const [x, y] of pts) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', t === 'x' ? 6 : 2.5);
    c.setAttribute('fill', t === 't' ? '#ff1a1a' : t === 'a' ? '#0066ff' : 'none'); if (t === 'x') { c.setAttribute('stroke', '#e000e0'); c.setAttribute('stroke-width', '1.5'); } o.appendChild(c); }
  document.body.appendChild(o);
}

// Ставиться до скриптів сторінки: записує, що canvas провів і заповнив, бо з готових пікселів ліній не дістати.
function canvasRecorder() {
  const P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype; if (!P) return;
  const st = x => x.canvas.__vr || (x.canvas.__vr = { paths: [], boxes: [], cur: [] });
  const tr = (x, a, b) => { const m = x.getTransform(); return [m.a * a + m.c * b + m.e, m.b * a + m.d * b + m.f]; };
  const wrap = (name, fn) => { const o = P[name]; P[name] = function (...a) { try { fn(this, st(this), a); } catch (e) {} return o.apply(this, a); }; };
  const last = s => s.cur[s.cur.length - 1];
  const curve = (x, s, c) => { const sub = last(s); if (!sub) return; const p0 = sub[sub.length - 1], ps = [p0, ...c.map(v => tr(x, v[0], v[1]))];
    for (let k = 1; k <= 16; k++) { let q = ps; while (q.length > 1) q = q.slice(1).map((v, i) => [q[i][0] + (v[0] - q[i][0]) * k / 16, q[i][1] + (v[1] - q[i][1]) * k / 16]); sub.push(q[0]); } };
  wrap('beginPath', (x, s) => { s.cur = []; });
  wrap('moveTo', (x, s, a) => { s.cur.push([tr(x, a[0], a[1])]); });
  wrap('lineTo', (x, s, a) => { last(s) ? last(s).push(tr(x, a[0], a[1])) : s.cur.push([tr(x, a[0], a[1])]); });
  wrap('quadraticCurveTo', (x, s, a) => curve(x, s, [[a[0], a[1]], [a[2], a[3]]]));
  wrap('bezierCurveTo', (x, s, a) => curve(x, s, [[a[0], a[1]], [a[2], a[3]], [a[4], a[5]]]));
  wrap('stroke', (x, s) => { const k = Math.hypot(x.getTransform().a, x.getTransform().b); for (const p of s.cur) if (p.length > 1) s.paths.push({ pts: p.slice(), w: x.lineWidth * k }); });
  const box = (x, s, l, t, w, h, text) => { const a = tr(x, l, t), b = tr(x, l + w, t + h); s.boxes.push({ l: Math.min(a[0], b[0]), t: Math.min(a[1], b[1]), r: Math.max(a[0], b[0]), b: Math.max(a[1], b[1]), text }); };
  wrap('fillRect', (x, s, a) => { if (a[2] >= 16 && a[3] >= 12) box(x, s, a[0], a[1], a[2], a[3], ''); });
  wrap('fillText', (x, s, a) => { const m = x.measureText(a[0]); box(x, s, a[1] - m.actualBoundingBoxLeft, a[2] - m.actualBoundingBoxAscent, m.actualBoundingBoxLeft + m.actualBoundingBoxRight, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, String(a[0]).slice(0, 28)); });
  wrap('clearRect', (x, s, a) => { if (a[2] >= x.canvas.width / 2) { s.paths = []; s.boxes = []; } });
}

const PAGE_CHECK = `(() => {
  const vw = innerWidth, vh = innerHeight, R = [];
  const vis = e => { if (e.checkVisibility && !e.checkVisibility()) return false; const s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity !== 0; };
  const texts = [...document.querySelectorAll('text, tspan, h1,h2,h3,p,span,a,button,label,li,td,div')]
    .filter(e => vis(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && !(e.tagName === 'TSPAN' && e.parentNode.tagName === 'text'))
    .map(e => { const box = e.getBoundingClientRect(); let r = box;
      if (!e.ownerSVGElement) {
        const rs = [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => { const g = document.createRange(); g.selectNodeContents(n); return g.getBoundingClientRect(); }).filter(q => q.width);
        if (rs.length) { const l = Math.min(...rs.map(q => q.left)), t = Math.min(...rs.map(q => q.top)), rt = Math.max(...rs.map(q => q.right)), bt = Math.max(...rs.map(q => q.bottom)); r = { left: l, top: t, right: rt, bottom: bt, width: rt - l, height: bt - t }; }
      }
      return { e, box, r, t: (e.textContent||'').trim().slice(0, 30), fs: parseFloat(getComputedStyle(e).fontSize) * (e.ownerSVGElement ? (e.getScreenCTM() ? e.getScreenCTM().a : 1) : 1) }; })
    .filter(x => x.r.width > 0 && x.r.height > 0);
  const issues = { overflowX: document.documentElement.scrollWidth > vw + 1, clipped: [], smallText: [], overlapText: [], lineThroughText: [], smallTargets: [] };
  for (const x of texts) {
    if (x.r.left < -1 || x.r.top < -1 || x.r.right > vw + 1 || x.r.bottom > vh + 1) issues.clipped.push(x.t);
    if (x.fs < 10.9) issues.smallText.push(x.t + ' ' + x.fs.toFixed(1));
  }
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const a = texts[i], b = texts[j];
    if (a.e.contains(b.e) || b.e.contains(a.e)) continue;
    const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (w > 1 && h > 1) issues.overlapText.push(a.t + ' | ' + b.t);
  }
  const paths = [...document.querySelectorAll('path, line, polyline')].filter(vis);
  for (const p of paths) {
    const m = p.getScreenCTM(); if (!m || !p.getTotalLength) continue;
    let len; try { len = p.getTotalLength(); } catch (e) { continue; }
    const sw = parseFloat(getComputedStyle(p).strokeWidth) || 1; if (getComputedStyle(p).stroke === 'none') continue;
    const n = Math.min(200, Math.max(8, Math.ceil(len / 4)));
    for (let k = 0; k <= n; k++) {
      const pt = p.getPointAtLength(len * k / n); const x = m.a * pt.x + m.c * pt.y + m.e, y = m.b * pt.x + m.d * pt.y + m.f;
      const hit = texts.find(t => !t.e.contains(p) && x > t.r.left + 1 && x < t.r.right - 1 && y > t.r.top + 2 && y < t.r.bottom - 2);
      if (hit) { issues.lineThroughText.push(hit.t); break; }
    }
  }
  for (const e of document.querySelectorAll('button, a, [role=button], [tabindex="0"]')) {
    if (!vis(e)) continue; const r = e.getBoundingClientRect(); if (r.width && (r.width < 43.5 || r.height < 43.5)) issues.smallTargets.push((e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 24) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height));
  }
  // --- вирівнювання (власник 22.12): іконки в кнопках, ліві краї текстів, відступи зі шкали 4 px ---
  issues.leftEdgeNearMiss = []; issues.spacingOffScale = [];
  Object.assign(issues, (${controlCheck})());
  const htmlTexts = texts.filter(x => !x.e.ownerSVGElement && x.e.tagName !== 'text' && getComputedStyle(x.e).textAlign !== 'center'); // центрований текст спільного лівого краю не має
  const lefts = htmlTexts.map(x => ({ l: x.box.left, t: x.t })).sort((a, b) => a.l - b.l);
  for (let i = 1; i < lefts.length; i++) { const d = lefts[i].l - lefts[i - 1].l; if (d > 0.4 && d < 4) issues.leftEdgeNearMiss.push(lefts[i - 1].t + ' | ' + lefts[i].t + ' ' + d.toFixed(1) + 'px'); }
  for (const e of document.querySelectorAll('body *')) {
    if (!vis(e) || e.ownerSVGElement || e.tagName === 'svg') continue; const cs = getComputedStyle(e);
    for (const k of ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft', 'rowGap', 'columnGap']) {
      const v = parseFloat(cs[k]); if (v > 0 && Math.abs(v / 4 - Math.round(v / 4)) > 0.01) issues.spacingOffScale.push((e.tagName + '.' + (e.className && e.className.baseVal === undefined ? e.className : '')).slice(0, 24) + ' ' + k + '=' + v);
    }
  }
  // --- обрізаний текст (overflow hidden / ellipsis), вихід тексту за картку, текст поверх фігур SVG ---
  issues.truncated = []; issues.outsideCard = []; issues.textOverShape = [];
  for (const e of document.querySelectorAll('body *')) {
    if (!vis(e) || e.ownerSVGElement || e.tagName === 'svg' || !e.clientWidth) continue; const cs = getComputedStyle(e);
    if (e.clientWidth <= 1 || !(e.textContent || '').trim()) continue;
    if ((cs.overflowX !== 'visible' && cs.overflowX !== 'auto' && cs.overflowX !== 'scroll' && e.scrollWidth > e.clientWidth + 1) ||
        (cs.overflowY !== 'visible' && cs.overflowY !== 'auto' && cs.overflowY !== 'scroll' && e.scrollHeight > e.clientHeight + 1))
      issues.truncated.push(e.textContent.trim().slice(0, 30));
  }
  for (const x of texts) {
    if (x.e.ownerSVGElement) {
      const s = x.e.ownerSVGElement.getBoundingClientRect();
      if (x.r.left < s.left - 1 || x.r.right > s.right + 1 || x.r.top < s.top - 1 || x.r.bottom > s.bottom + 1) issues.truncated.push(x.t);
      continue;
    }
    for (let a = x.e.parentElement; a && a !== document.body; a = a.parentElement) {
      const cs = getComputedStyle(a);
      if (parseFloat(cs.borderTopWidth) > 0 || cs.backgroundColor !== 'rgba(0, 0, 0, 0)') {
        const c = a.getBoundingClientRect();
        if (x.r.left < c.left - 1 || x.r.right > c.right + 1 || x.r.top < c.top - 1 || x.r.bottom > c.bottom + 1) issues.outsideCard.push(x.t);
        break;
      }
    }
  }
  for (const sh of document.querySelectorAll('svg circle, svg rect')) {
    if (!vis(sh) || sh.closest('defs')) continue; const s = sh.getBoundingClientRect(); if (!s.width) continue;
    for (const x of texts) {
      const w = Math.min(x.r.right, s.right) - Math.max(x.r.left, s.left), h = Math.min(x.r.bottom, s.bottom) - Math.max(x.r.top, s.top);
      if (w <= 2 || h <= 2) continue;
      const textInside = x.r.left >= s.left - 1 && x.r.right <= s.right + 1 && x.r.top >= s.top - 3 && x.r.bottom <= s.bottom + 3;
      const shapeInside = s.left >= x.r.left && s.right <= x.r.right && s.top >= x.r.top && s.bottom <= x.r.bottom;
      const st = getComputedStyle(sh); const hidden = st.fill === 'transparent' || st.fill === 'none' && st.stroke === 'none' || +st.fillOpacity === 0;
      if (!textInside && !shapeInside && !hidden) issues.textOverShape.push(x.t);
    }
  }
  // D-03: заблокована гілка не вливається в головну лінію (компонент позначає data-state і data-merge)
  issues.blockedMerge = [...document.querySelectorAll('[data-state="blocked"]')]
    .filter(e => e.matches('[data-merge]') || e.querySelector('[data-merge]'))
    .map(e => (e.textContent || e.id || 'гілка').trim().slice(0, 30));
  for (const k of Object.keys(issues)) if (Array.isArray(issues[k])) issues[k] = [...new Set(issues[k])].slice(0, 12);
  return issues;
})()`;

(async () => {
  if (!isUrl && !fs.existsSync(file)) throw new Error('немає файлу ' + file);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vs-'));
  const port = 9300 + Math.floor(Math.random() * 500);
  const ch = spawn(CHROME, ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, 'about:blank'], { stdio: 'ignore' });
  // зависання Chrome не повинно тримати збірку: перевірка не відбулась = код 3
  const LIMIT = +process.env.VERIFY_TIMEOUT || 120; // довгим сторінкам (журнал) треба більше
  setTimeout(() => { console.error(`перевірка не завершилась за ${LIMIT} с`); ch.kill('SIGKILL'); process.exit(3); }, LIMIT * 1000).unref();
  let tabs;
  for (let i = 0; i < 40; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); if (tabs.length) break; } catch (e) {} await sleep(250); }
  const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pend = {};
  ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d); delete pend[d.id]; } };
  const send = (method, params = {}) => new Promise(r => { const i = ++id; pend[i] = r; ws.send(JSON.stringify({ id: i, method, params })); });
  const ev = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.result.value;
  await send('Page.enable'); await send('Page.addScriptToEvaluateOnNewDocument', { source: `(${canvasRecorder})()` });
  const crossMax = +(process.env.CROSS_MAX || 10);
  const report = {};
  for (const [w, h, mobile] of [[1440, 900, false], [390, 844, true], [320, 568, true]]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile });
    await send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
    await send('Page.enable'); await send('Page.navigate', { url: isUrl ? file : 'file://' + file }); await sleep(isUrl ? 2500 : 1200);
    // довга сторінка: розтягуємо вікно на всю висоту, щоб перевірити й зняти все, а не лише перший екран
    const full = Math.min(8000, Math.max(h, await ev('document.documentElement.scrollHeight')));
    if (full > h) { await send('Emulation.setDeviceMetricsOverride', { width: w, height: full, deviceScaleFactor: 1, mobile }); await sleep(400); }
    const issues = await ev(PAGE_CHECK);
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(`${out}-${w}.png`, Buffer.from(shot.result.data, 'base64'));
    const r = { issues };
    // лінії: кожен вигляд окремо, бо перемикач осі чи розкладки міняє геометрію
    const views = await ev(`[...document.querySelectorAll('[data-axis]')].map(b => b.dataset.axis)`);
    r.lines = {};
    for (const v of views.length ? views : ['']) {
      if (v) { await ev(`document.querySelector('[data-axis="${v}"]').click()`); await sleep(700); }
      const res = await ev(`(${lineCheck})(${crossMax})`), tag = v ? '-' + v : '';
      r.lines[v || 'page'] = res.counts;
      for (const [k, list] of Object.entries(res.issues)) issues[k] = [...(issues[k] || []), ...list.map(t => (v ? '[' + v + '] ' : '') + t)];
      if (res.counts.through || res.counts.along || res.counts.crossings > crossMax) {
        await ev(`(${drawMarks})(${JSON.stringify(res.marks)})`);
        fs.writeFileSync(`${out}-${w}${tag}-lines.png`, Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'));
        await ev(`document.getElementById('__vr_marks').remove()`);
      }
    }
    if (views.length > 1) { await ev(`document.querySelector('[data-axis="${views[0]}"]').click()`); await sleep(500); }
    const opened = await ev(`(${openMenusCheck})(${controlCheck})`);
    for (const [k, v] of Object.entries(opened)) issues[k] = [...new Set([...(issues[k] || []), ...v])].slice(0, 12);
    // жести: порівнюємо знімок до/після (піксельна різниця) на щипок і перетягування
    const hash = async () => (await send('Page.captureScreenshot', { format: 'jpeg', quality: 30 })).result.data;
    const before = await hash();
    const cx = w / 2, cy = h / 2;
    if (mobile) {
      const touch = (type, pts) => send('Input.dispatchTouchEvent', { type, touchPoints: pts });
      await touch('touchStart', [{ x: cx - 40, y: cy, id: 1 }, { x: cx + 40, y: cy, id: 2 }]);
      for (let s = 1; s <= 8; s++) await touch('touchMove', [{ x: cx - 40 - s * 12, y: cy, id: 1 }, { x: cx + 40 + s * 12, y: cy, id: 2 }]);
      await touch('touchEnd', []); await sleep(300);
      const afterPinch = await hash(); r.pinchChangesView = afterPinch !== before;
      await touch('touchStart', [{ x: cx, y: cy + 120, id: 1 }]);
      for (let s = 1; s <= 6; s++) await touch('touchMove', [{ x: cx - s * 15, y: cy + 120, id: 1 }]);
      await touch('touchEnd', []); await sleep(300);
      r.dragChangesView = (await hash()) !== afterPinch;
    } else {
      await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: cx, y: cy, deltaX: 0, deltaY: -300 }); await sleep(300);
      const a = await hash(); r.wheelChangesView = a !== before;
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: cx, y: cy + 100, button: 'left', clickCount: 1 });
      for (let s = 1; s <= 6; s++) await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: cx - s * 20, y: cy + 100, buttons: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: cx - 120, y: cy + 100, button: 'left' }); await sleep(300);
      r.dragChangesView = (await hash()) !== a;
    }
    report[w] = r;
  }
  console.log(JSON.stringify(report, null, 1));
  ws.close(); ch.kill();
  const bad = Object.values(report).some(r => r.issues.overflowX || r.issues.clipped.length || r.issues.overlapText.length || r.issues.lineThroughText.length || r.issues.iconOffCenter.length || r.issues.leftEdgeNearMiss.length || r.issues.spacingOffScale.length || r.issues.smallText.length || r.issues.truncated.length || r.issues.outsideCard.length || r.issues.textOverShape.length || r.issues.blockedMerge.length
    || r.issues.nativeSelect.length || r.issues.nativeMarker.length || r.issues.glyphIcon.length || r.issues.unevenPadding.length || r.issues.nestedRadius.length
    || r.issues.lineThroughBlock.length || r.issues.linesAlong.length || r.issues.lineCrossings.length)
    || report[390].issues.smallTargets.length || report[320].issues.smallTargets.length;
  if (bad) console.error('Є дефекти: виправ і запиши кожен у DEFECTS.md (або збільш лічильник наявного).');
  process.exit(bad ? 2 : 0);
})();
