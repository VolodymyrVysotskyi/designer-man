// Designer Man · вимірювання для design review.
// Виконується в контексті сторінки (javascript_tool / DevTools). Повертає JSON з фактами,
// на які спираються перевірки chk-focus-04, chk-grid-02, chk-grid-04, chk-int-02, chk-a11y-01, chk-a11y-04.
(() => {
  const visible = el => {
    const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0;
  };
  // computed style може віддати color(srgb 0.87 …), oklch(), lab(), color-mix() — числа там не 0–255.
  // Тому нормалізуємо будь-який колір до sRGB через canvas 1×1; якщо canvas не доступний — старий розбір rgb().
  const cx = (() => { try { const c = document.createElement("canvas"); c.width = c.height = 1; return c.getContext("2d", { willReadFrequently: true }); } catch { return null; } })();
  const colorCache = new Map();
  const rgb = c => {
    if (colorCache.has(c)) return colorCache.get(c);
    let out = null;
    if (cx) {
      try {
        cx.clearRect(0, 0, 1, 1); cx.fillStyle = "#000"; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
        const d = cx.getImageData(0, 0, 1, 1).data; out = [d[0], d[1], d[2], +(d[3] / 255).toFixed(3)];
      } catch {}
    }
    if (!out) out = (c.match(/[\d.]+/g) || []).map(Number);
    colorCache.set(c, out); return out;
  };
  const lum = ([r, g, b]) => {
    const f = v => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const bgOf = el => {
    for (let n = el; n; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (s.backgroundImage !== "none") return null; // фон-картинка — контраст не визначити
      const c = rgb(s.backgroundColor);
      if (c.length >= 3 && (c[3] ?? 1) > 0.5) return c.slice(0, 3);
    }
    return [255, 255, 255];
  };
  const label = el => (el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/)[0] : "")) +
    " «" + (el.innerText || el.value || el.getAttribute("aria-label") || "").trim().replace(/\s+/g, " ").slice(0, 40) + "»";

  // Текстові елементи: мають власний непорожній текстовий вузол
  const texts = [...document.querySelectorAll("body *")].filter(el =>
    visible(el) && [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1));

  // Типографіка
  const sizes = {}, weights = {};
  texts.forEach(el => { const s = getComputedStyle(el); sizes[s.fontSize] = (sizes[s.fontSize] || 0) + 1; weights[s.fontWeight] = (weights[s.fontWeight] || 0) + 1; });
  const sizeList = Object.keys(sizes).map(parseFloat).sort((a, b) => a - b);
  const nearSizes = sizeList.slice(1).flatMap((v, i) => v - sizeList[i] <= 2 ? [`${sizeList[i]}/${v}`] : []);

  // Контраст
  const lowContrast = [];
  texts.forEach(el => {
    const s = getComputedStyle(el), bg = bgOf(el);
    if (!bg) return;
    const fg = rgb(s.color), px = parseFloat(s.fontSize), bold = +s.fontWeight >= 700;
    const large = px >= 24 || (bold && px >= 18.66);
    const r = ratio(fg.slice(0, 3), bg), need = large ? 3 : 4.5;
    if (r < need) lowContrast.push({ el: label(el), ratio: +r.toFixed(2), need, size: px });
  });

  // Цілі натискання
  const interactive = [...document.querySelectorAll("a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=link], [tabindex]:not([tabindex='-1'])")].filter(visible);
  const smallTargets = interactive.map(el => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ el, r }) => (r.width < 24 || r.height < 24) && getComputedStyle(el).display !== "inline")
    .map(({ el, r }) => ({ el: label(el), w: Math.round(r.width), h: Math.round(r.height) }));

  // Кнопки зі «заливкою» — кандидати в primary
  const filledButtons = interactive.filter(el => {
    const c = rgb(getComputedStyle(el).backgroundColor);
    return c.length >= 3 && (c[3] ?? 1) > 0.5 && ratio(c.slice(0, 3), bgOf(el.parentElement) || [255, 255, 255]) > 3;
  }).map(label);

  // Відступи
  const spacing = {};
  [...document.querySelectorAll("body *")].filter(visible).forEach(el => {
    const s = getComputedStyle(el);
    ["paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "marginTop", "marginBottom", "rowGap", "columnGap"].forEach(p => {
      const v = parseFloat(s[p]); if (v > 0) spacing[v] = (spacing[v] || 0) + 1;
    });
  });
  const offScale = Object.entries(spacing).filter(([v]) => +v % 4 !== 0).map(([v, n]) => `${v}px×${n}`);

  // Довжина рядка в абзацах
  const longLines = [...document.querySelectorAll("p, li")].filter(visible).map(el => {
    const s = getComputedStyle(el), lh = parseFloat(s.lineHeight) || parseFloat(s.fontSize) * 1.4;
    const lines = Math.max(1, Math.round(el.getBoundingClientRect().height / lh));
    return { el: label(el), cpl: Math.round(el.innerText.length / lines), lines };
  }).filter(x => x.lines >= 2 && x.cpl > 85);

  const doc = document.documentElement;
  return {
    url: location.href,
    viewport: `${innerWidth}×${innerHeight}`,
    typography: { fontSizes: sizes, distinctSizes: sizeList.length, nearDuplicateSizes: nearSizes, weights },
    contrast: { failing: lowContrast.slice(0, 15), failingCount: lowContrast.length, textElements: texts.length },
    targets: { interactive: interactive.length, smallerThan24: smallTargets.slice(0, 15), smallCount: smallTargets.length },
    primaryCandidates: filledButtons.slice(0, 10),
    spacing: { values: spacing, offFourPointScale: offScale },
    lineLength: { over85cpl: longLines.slice(0, 10) },
    overflowX: doc.scrollWidth > doc.clientWidth ? `${doc.scrollWidth}px > ${doc.clientWidth}px` : false,
    headings: [...document.querySelectorAll("h1,h2,h3")].filter(visible).map(h => h.tagName + " " + h.innerText.trim().slice(0, 50)).slice(0, 20),
  };
})();
