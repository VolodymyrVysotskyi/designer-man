// kit-check.js <сторінка.html> <префікс>: правила власника й стани, яких verify-render.js не бачить.
// 320/390/1440, світла й темна: заголовок в 1 рядок, підзаголовок ≤2, немає бокового скролу, кожен крок колоди,
// другий варіант порівняння, відкриті розкриття; контраст тексту. Знімки: <префікс>-<ширина>-<тема>-NN.png
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const path = require('path');
const [, , file, out = 'shot'] = process.argv;
(async () => {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const bad = new Set();
  for (const [w, h] of [[320, 640], [390, 844], [1440, 900]]) for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: theme, hasTouch: w < 500, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    page.on('pageerror', e => bad.add('JS: ' + e.message));
    await page.goto('file://' + path.resolve(file));
    await page.evaluate(() => document.fonts.ready);
    const tag = `${w}-${theme}`;
    let n = 0;
    const check = async state => (await page.evaluate(() => {
      const R = [], vis = e => e.checkVisibility({ visibilityProperty: true });
      const lines = e => { const g = document.createRange(); g.selectNodeContents(e); return new Set([...g.getClientRects()].filter(r => r.width > 1).map(r => Math.round(r.top))).size; };
      for (const e of document.querySelectorAll('.k-title')) if (vis(e) && lines(e) > 1) R.push('заголовок у ' + lines(e) + ' рядки: ' + e.textContent);
      for (const e of document.querySelectorAll('.k-lede')) if (vis(e) && lines(e) > 2) R.push('підзаголовок у ' + lines(e) + ' рядки: ' + e.textContent);
      if (document.documentElement.scrollWidth > innerWidth) R.push('боковий скрол ' + document.documentElement.scrollWidth);
      const rgb = c => c.match(/[\d.]+/g).map(Number);
      const lum = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
      for (const e of document.querySelectorAll('body *')) {
        if (e.ownerSVGElement || !vis(e) || e.disabled || ![...e.childNodes].some(x => x.nodeType === 3 && x.textContent.trim())) continue;
        let p = e, bg;
        for (; p; p = p.parentElement) { const c = rgb(getComputedStyle(p).backgroundColor); if (c[3] !== 0) { bg = c.slice(0, 3); break; } }
        const a = lum(rgb(getComputedStyle(e).color).slice(0, 3)), b = lum(bg || [255, 255, 255]), k = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
        if (k < 4.5) R.push('контраст ' + k.toFixed(2) + ': ' + e.textContent.trim().slice(0, 30));
      }
      return R;
    })).forEach(x => bad.add(`${tag} ${state}: ${x}`));
    const shot = async (el, state) => {
      await el.evaluate(e => e.scrollIntoView());
      await check(state);
      await page.screenshot({ path: `${out}-${tag}-${String(n++).padStart(2, '0')}.png` });
    };
    for (const el of await page.$$('.k-page > *')) {
      const next = await el.$('.k-nav .pri');
      if (next) {
        const count = (await el.$$('.k-slide')).length;
        for (let i = 0; i < count; i++) { await shot(el, 'крок ' + (i + 1)); await next.click(); }
        continue;
      }
      await shot(el, 'блок');
      const seg = await el.$$('.k-seg button');
      if (seg.length && await seg[1].isVisible()) { await seg[1].click(); await shot(el, 'варіант 2'); }
      if (await el.$('details')) {
        await el.evaluate(e => e.querySelectorAll('details').forEach(d => d.open = true));
        await shot(el, 'відкрито');
        await el.screenshot({ path: `${out}-${tag}-open.png` });
      }
    }
    await page.close();
  }
  await browser.close();
  console.log(bad.size ? [...bad].join('\n') : 'kit-check: чисто');
  process.exit(bad.size ? 2 : 0);
})();
