/* artifact-kit: іконки, аксонометричні малюнки, колода, порівняння, запитання. Без залежностей. */
(() => {
  const doc = document, $ = (s, e = doc) => [...e.querySelectorAll(s)];
  doc.documentElement.classList.add('js');
  // Іконки 24×24, малюнок по центру viewBox. Символи шрифту замість іконок заборонені.
  const I = {
    say: '<path d="M4 6h16v10h-8l-4 3v-3H4z"/>',
    card: '<path d="M4 5h16v14H4z M8 10h8 M8 14h5"/>',
    split: '<path d="M4 12h6 M10 12l5-6h5 M10 12h10 M10 12l5 6h5"/>',
    work: '<path d="M12 4l7 4v8l-7 4-7-4V8z M5 8l7 4 7-4 M12 12v8"/>',
    check: '<path d="M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M8.5 12l2.5 2.5 4.5-5"/>',
    you: '<path d="M12 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8 M5 20c1-4 4-5 7-5s6 1 7 5"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    plus: '<path d="M12 6v12 M6 12h12"/>',
    minus: '<path d="M6 12h12"/>'
  };
  const icon = n => `<svg class="k-ic" viewBox="0 0 24 24" aria-hidden="true">${I[n] || I.card}</svg>`;
  $('[data-icon]').forEach(e => e.insertAdjacentHTML(e.dataset.at === 'end' ? 'beforeend' : 'afterbegin', icon(e.dataset.icon)));

  // Полігональні 3D-малюнки. Фігура = грані у власних координатах (x праворуч, y вгору, z до глядача), плоске освітлення,
  // ортогональна камера. Сцена ставить фігури в координатах екрана, тому вони не налазять одна на одну.
  const add = (a, b) => a.map((v, i) => v + b[i]), sub = (a, b) => a.map((v, i) => v - b[i]);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
  // опуклий багатогранник: грані впорядковуються так, щоб нормаль дивилась від центра
  const solid = (verts, faces, tone = 'n') => {
    const c = verts.reduce(add, [0, 0, 0]).map(v => v / verts.length);
    return { tone, faces: faces.map(f => {
      let q = f.map(i => verts[i]), n = unit(cross(sub(q[1], q[0]), sub(q[2], q[0])));
      if (dot(n, sub(q[0], c)) < 0) { q = q.reverse(); n = n.map(v => -v); }
      return { q, n };
    }) };
  };
  // призма або зрізаний конус: n граней, радіуси знизу й зверху
  const prism = (n, r0, r1, h, [x, y, z] = [0, 0, 0], tone, turn = 0) => {
    const ring = (r, yy) => Array.from({ length: n }, (_, i) => { const a = turn + i * 2 * Math.PI / n; return [x + r * Math.cos(a), yy, z + r * Math.sin(a)]; });
    const v = [...ring(r0, y), ...ring(r1, y + h)], ids = [...Array(n).keys()];
    return solid(v, [ids, ids.map(i => i + n), ...ids.map(i => [i, (i + 1) % n, (i + 1) % n + n, i + n])], tone);
  };
  const box = (w, h, d, [x, y, z] = [0, 0, 0], tone) => {
    const v = [0, 1, 2, 3, 4, 5, 6, 7].map(i => [x + (i & 1 ? w / 2 : -w / 2), y + (i & 2 ? h : 0), z + (i & 4 ? d / 2 : -d / 2)]);
    return solid(v, [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]], tone);
  };
  // плита зі зрізаними кутами: восьмикутник, витягнутий у глибину
  const slab = (w, h, d, c, [x, y, z] = [0, 0, 0], tone) => {
    const o = [[c, 0], [w - c, 0], [w, c], [w, h - c], [w - c, h], [c, h], [0, h - c], [0, c]];
    const v = [-d / 2, d / 2].flatMap(dz => o.map(([a, b]) => [x + a - w / 2, y + b, z + dz])), ids = [...Array(8).keys()];
    return solid(v, [ids, ids.map(i => i + 8), ...ids.map(i => [i, (i + 1) % 8, (i + 1) % 8 + 8, i + 8])], tone);
  };
  // ікосаедр
  const ball = (r, [x, y, z] = [0, 0, 0], tone) => {
    const g = (1 + Math.sqrt(5)) / 2;
    const v = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map(unit);
    const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    return solid(v.map(p => [x + p[0] * r, y + p[1] * r, z + p[2] * r]), f, tone);
  };
  const figure = tone => [prism(7, 30, 15, 46, [0, 0, 0], tone, .3), ball(19, [0, 66, 0], tone)];
  const SHAPES = {
    person: () => figure('n'),
    agent: () => figure('a'),
    phone: () => [slab(38, 70, 6, 8), slab(30, 54, 2, 3, [0, 8, 4]), slab(20, 10, 2, 3, [0, 42, 6], 'a'), box(20, 4, 2, [0, 30, 6]), box(14, 4, 2, [-3, 21, 6])],
    card: () => [box(62, 78, 8, [0, 0, 0], 'a'), box(40, 7, 3, [0, 56, 6]), box(40, 7, 3, [0, 40, 6]), box(26, 7, 3, [-7, 24, 6])],
    board: () => [box(132, 96, 8), ...[-42, 0, 42].flatMap((x, i) => [box(32, 20, 5, [x, 62, 6], i ? 'n' : 'a'), box(32, 20, 5, [x, 36, 6]), ...(i < 2 ? [box(32, 20, 5, [x, 10, 6])] : [])])],
    goal: () => [ball(40, [0, 40, 0], 'a')],
    step: () => [prism(6, 27, 27, 30)],
    done: () => [prism(6, 27, 27, 30, [0, 0, 0], 'a')]
  };
  // камера: поворот навколо вертикалі, потім нахил
  const YAW = -.5, PITCH = .42;
  const cam = ([x, y, z]) => {
    const X = x * Math.cos(YAW) + z * Math.sin(YAW), Z = z * Math.cos(YAW) - x * Math.sin(YAW);
    return [X, y * Math.cos(PITCH) - Z * Math.sin(PITCH), y * Math.sin(PITCH) + Z * Math.cos(PITCH)];
  };
  const LIGHT = unit([-.35, .8, .6]);
  const SCENES = {
    phone: { items: [['person', 36, 150], ['phone', 84, 116], ['card', 164, 86], ['board', 228, 204]], links: [[1, 2], [2, 3]], tags: [[0, 1], [2, -1], [3, 1]] },
    split: { items: [['goal', 150, 90], ['step', 50, 210], ['step', 150, 210], ['step', 250, 210]], links: [[0, 1], [0, 2], [0, 3]], tags: [[0, -1], [1, 1], [2, 1], [3, 1]] },
    team: { items: [['agent', 150, 90], ['person', 50, 225], ['person', 150, 225], ['person', 250, 225]], links: [[0, 1], [0, 2], [0, 3]], tags: [[0, -1], [1, 1], [2, 1], [3, 1]] },
    board: { items: [['board', 90, 100]], links: [], tags: [[0, 1]] },
    chain: { items: [['step', 30, 60], ['step', 120, 60], ['done', 210, 60], ['step', 300, 60]], links: [[0, 1], [1, 2], [2, 3]], tags: [[0, 1], [1, 1], [2, 1], [3, 1]] }
  };
  $('[data-art]').forEach(el => {
    const s = SCENES[el.dataset.art]; if (!s) return;
    const all = [];
    const items = s.items.map(([name, sx, sy]) => {
      const own = [];
      const svg = SHAPES[name]().map(part => part.faces.map(f => ({ q: f.q.map(cam), n: cam(f.n) })).filter(f => f.n[2] > .001).map(f => {
        const pts = f.q.map(([x, y]) => [sx + x, sy - y]); own.push(...pts);
        const k = Math.round(Math.max(0, Math.min(1, .12 + .88 * dot(f.n, LIGHT))) * 100);
        return `<polygon class="${part.tone}" style="--k:${k}%" points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}"/>`;
      }).join('')).join('');
      const xs = own.map(p => p[0]), ys = own.map(p => p[1]); all.push(...own);
      const b = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
      return { svg, b, cx: (b[0] + b[2]) / 2, cy: (b[1] + b[3]) / 2 };
    });
    const edge = (from, to) => { // точка на рамці фігури from у бік фігури to, із зазором 6
      const dx = to.cx - from.cx, dy = to.cy - from.cy, l = Math.hypot(dx, dy);
      const t = Math.min((from.b[2] - from.b[0]) / 2 / Math.abs(dx || 1e-6), (from.b[3] - from.b[1]) / 2 / Math.abs(dy || 1e-6)) + 6 / l;
      return [from.cx + dx * t, from.cy + dy * t];
    };
    const links = s.links.map(([a, b]) => `<path d="M${edge(items[a], items[b]).join(' ')}L${edge(items[b], items[a]).join(' ')}"/>`).join('');
    const names = (el.dataset.labels || '').split('|').filter(Boolean);
    const tags = names.map((t, i) => { const [j, dir] = s.tags[i], it = items[j], p = [it.cx, dir > 0 ? it.b[3] : it.b[1]]; all.push([p[0], p[1] + dir * 34]); return { t, p, dir }; });
    const xs = all.map(p => p[0]), ys = all.map(p => p[1]), m = 6, x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m;
    const W = Math.max(...xs) - x0 + m, H = Math.max(...ys) - y0 + m;
    el.innerHTML = `<div class="k-scene" style="--r:${(W / H).toFixed(3)}"><svg viewBox="${x0} ${y0} ${W} ${H}" role="img" aria-label="${el.dataset.alt || ''}">${links}${items.map(i => i.svg).join('')}</svg>` +
      tags.map(g => `<span class="k-tag${g.dir < 0 ? ' up' : ''}" style="left:${((g.p[0] - x0) / W * 100).toFixed(2)}%;top:${((g.p[1] - y0) / H * 100).toFixed(2)}%">${g.t}</span>`).join('') + '</div>';
  });

  // Шлях: data-steps="say:Ти кажеш|card:Картка", data-group="1-4:Тримає дошка", data-on="0,1", data-extra="2,3" (після яких кроків)
  const nums = v => (v || '').split(',').filter(Boolean).map(Number);
  const paint = (flow, on, extra) => {
    $('.k-node', flow).forEach((n, i) => { const is = on.includes(i); n.classList.toggle('on', is); is ? n.setAttribute('aria-current', 'step') : n.removeAttribute('aria-current'); });
    $('.k-link', flow).forEach((l, i) => l.classList.toggle('extra', extra.includes(i)));
  };
  $('.k-flow').forEach(flow => {
    const steps = flow.dataset.steps.split('|').map(s => s.split(':'));
    const [range, name] = (flow.dataset.group || '').split(':'), [a, b] = range ? range.split('-').map(Number) : [-1, -1];
    const hasExtra = flow.hasAttribute('data-extra') || flow.closest('.k-deck')?.querySelector('[data-extra]');
    flow.classList.toggle('wide', !!hasExtra);
    let html = '';
    steps.forEach(([ic, label], i) => {
      if (i === a) html += `<li class="k-group"><ul><li class="k-group-name">${name || ''}</li>`;
      html += `<li class="k-node">${icon(ic)}<span>${label}</span></li>`;
      if (i === b) html += '</ul></li>';
      if (i < steps.length - 1) html += `<li class="k-link">${hasExtra ? '<span class="k-extra">+1 запуск</span>' : ''}</li>`;
    });
    flow.innerHTML = html;
    paint(flow, nums(flow.dataset.on), nums(flow.dataset.extra));
  });

  $('.k-deck').forEach(deck => {
    const slides = $('.k-slide', deck), flow = deck.querySelector('.k-flow'), nav = deck.querySelector('.k-nav');
    const notes = doc.createElement('div'); notes.className = 'k-slides';
    const note = slides.map(s => { const n = s.querySelector('.k-note') || doc.createElement('p'); n.classList.add('k-note'); notes.append(n); return n; });
    if (note.some(n => n.textContent)) nav.before(notes);
    nav.innerHTML = `<button class="k-btn" type="button" aria-label="Назад">${icon('left')}</button><span class="k-dots" aria-hidden="true">${slides.map(() => '<i></i>').join('')}</span><button class="k-btn pri" type="button"><span>Далі</span>${icon('right')}</button>`;
    const [back, next] = $('button', nav), dots = $('.k-dots i', nav); let cur = 0;
    const go = i => {
      cur = Math.max(0, Math.min(slides.length - 1, i));
      [slides, note].forEach(a => a.forEach((s, j) => s.classList.toggle('cur', j === cur))); dots.forEach((d, j) => d.classList.toggle('cur', j === cur));
      back.disabled = cur === 0; next.querySelector('span').textContent = cur === slides.length - 1 ? 'Спочатку' : 'Далі';
      if (flow) paint(flow, nums(slides[cur].dataset.on), nums(slides[cur].dataset.extra));
    };
    back.onclick = () => go(cur - 1); next.onclick = () => go(cur === slides.length - 1 ? 0 : cur + 1);
    deck.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1); });
    let x = null; deck.addEventListener('touchstart', e => x = e.touches[0].clientX, { passive: true });
    deck.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 60) go(cur + (d < 0 ? 1 : -1)); }, { passive: true });
    go(+deck.dataset.start || 0);
  });

  $('.k-compare').forEach(c => {
    const sides = $('.k-side', c), btns = $('.k-seg button', c);
    const go = i => { sides.forEach((s, j) => s.classList.toggle('cur', i === j)); btns.forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
    btns.forEach((b, i) => b.onclick = () => go(i)); go(0);
  });

  // Заголовок завжди в один рядок: якщо не влазить, кегль меншає (не нижче 20px; далі треба коротший заголовок).
  const fit = () => $('.k-title').forEach(t => {
    t.style.fontSize = ''; t.style.whiteSpace = 'nowrap';
    let size = parseFloat(getComputedStyle(t).fontSize);
    while (t.scrollWidth > t.clientWidth && size > 20) t.style.fontSize = (size -= 1) + 'px';
    if (t.scrollWidth > t.clientWidth) t.style.whiteSpace = '';
  });
  fit(); doc.fonts?.ready.then(fit); addEventListener('resize', fit);

  // Запитання: сторінка нікуди не надсилає. Кнопка копіює відповідь, власник вставляє її в чат.
  $('.k-ask').forEach(f => {
    const out = f.querySelector('output');
    f.addEventListener('submit', e => {
      e.preventDefault();
      const pick = f.querySelector('input:checked'); if (!pick) return;
      const text = `${f.dataset.q} Моя відповідь: ${pick.value}`;
      const done = ok => out.textContent = ok ? 'Скопійовано. Встав у чат.' : text;
      navigator.clipboard ? navigator.clipboard.writeText(text).then(() => done(1), () => done(0)) : done(0);
    });
    f.addEventListener('change', () => out.textContent = '');
  });
})();
