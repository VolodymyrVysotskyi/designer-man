# review.json — схема звіту

Файл `reviews/<YYYY-MM-DD>-<slug>/review.json` лежить поруч зі скриншотами. Шляхи до картинок — відносно папки ревʼю. Поля `scores` і `checklist` записує `score.py`, руками їх не заповнюй.

```jsonc
{
  "id": "2026-11-05-portfolio",
  "title": "Портфоліо — головна і кейс",
  "date": "2026-11-05",
  "lang": "uk",                                  // uk | en
  "flow": [                                      // екрани в порядку флоу (з capture.json)
    { "n": "01", "name": "Головна", "url": "https://…",
      "shots": { "desktop": "01-desktop.png", "desktop_full": "01-desktop-full.png",
                 "mobile": "01-mobile.png", "mobile_full": "01-mobile-full.png" } }
  ],
  "context": {
    "goal": "Відвідувач розуміє, хто це, і пише через Contact",
    "audience": "Фаундери й продакт-ліди",
    "platform": "desktop + mobile",
    "design_system": null,                       // або опис / шлях до токенів
    "assumptions": ["Цільова дія — Contact"]
  },
  "summary": "2–3 речення: головний висновок прямо, без пом'якшень.",
  "strengths": [
    { "text": "Один чіткий primary — Contact.", "check": "chk-focus-02",
      "where": [{ "screen": "01", "viewport": "desktop", "selector": "button.ct" }] }
  ],
  "findings": [
    {
      "id": "F1",
      "check": "chk-mob-01",
      "severity": "major",                       // з перевірки; інше — тільки з severity_reason
      "title": "Цілі в шапці менші за 44 px на мобільному",
      "where": [{ "screen": "01", "viewport": "mobile", "selector": "a.nm", "note": "VOLODYA, 69×15" }],
      // selector — валідний CSS (+ "index", якщо збігів кілька); або "box": {x,y,w,h} у CSS px сторінки.
      // box дописує capture.mjs boxes; перший where — це кроп у звіті й маркер на карті
      "evidence": "measure: targets.smallerThan24 → a.nm 69×15",
      "why": "Fitts (ux-law-021): мала ціль — довше влучати і більше промахів. HIG вимагає 44 pt.",
      "laws": ["ux-law-021"],
      "change": { "before": "`69×15` px", "after": "`≥ 44` px заввишки" },   // обов'язково: точне «було» і «стало»; "why" — опційно, інакше береться why знахідки
      "fix": { "text": "Зона натискання логотипа ≥ 44 px заввишки, вигляд той самий." },   // один рядок словами
      // "fix.code", "before", "after" — лише якщо користувач попросив
      "before": "F1-before.png",                 // лише якщо користувач попросив «після»; capture.mjs fix
      "after": "F1-after.png",
      // картка (SKILL.md, розділ 4.1): команда для судді — лише для chk-a11y-01, chk-int-02, chk-mob-01, chk-a11y-03, chk-a11y-04
      "judge": { "url": "https://…", "viewport": "mobile",          // desktop | mobile | 320 | {width,height,mobile}
                 "selector": "a.nm", "index": 0, "min": 44,         // min — лише якщо поріг інший, ніж у перевірки
                 "setup": [{ "storage": { "look": "{\"palette\":\"fjord\"}" } }, { "hash": "#contact" }, { "wait": 500 }],   // storage: ключ і рядок-значення localStorage; hash перезавантажує сторінку
                 "result": { "status": "confirmed", "failed": "3/3", "runs": [{ "defect": true, "value": "69×15 px (треба ≥ 44) · [0] з 1: «Volodya»" }], "at": "…" },  // ← judge.mjs
                 "recheck": { "status": "rejected", "base": "http://localhost:4322", "…": "…" } },  // ← judge.mjs --base після правок
      "challenge": { "verdict": "confirmed", "reproduction": "…", "reason": null,                         // ← челенджер (challenger.md)
                     "variants": [{ "where": "02 · mobile · a.nm", "evidence": "69×15" }],
                     "why_missed": "measure.js ловить лише < 24 px", "proposed_check": null }
    }
  ],
  "outside_checklist": [
    { "text": "Проблема поза чеклістом", "proposed_check": "Формулювання нової перевірки" }
  ],
  "checks": {                                    // КОЖНА перевірка з review-core.md
    "chk-focus-01": { "status": "pass", "evidence": "Blur-тест: домінує заголовок MARKET і Contact" },
    "chk-flow-01": { "status": "na", "evidence": "Один екран" },
    "chk-cons-01": { "status": "intent", "evidence": "Навігація-постер замість меню",
                     "intent_reason": "Ефект: … Компенсація: …" }   // intent — тільки евристика/ремесло, не поріг
    // "severity": "minor", "severity_reason": "…" — лише при зміні серйозності
  },
  "rating": null,
  "published_url": null,                         // посилання на Artifact після першої публікації                                // { "score": 1-5, "extra": "…", "missing": "…", "date": "…" }

  "scores": { "overall": 78, "blocks": { "focus": 90 }, "counts": { "pass": 30 },
              "thresholds": { "passed": 6, "total": 7, "failed": ["chk-mob-01"] },   // пороги «X з N»
              "craft": 67,                                                          // якість виконання
              "intents": [{ "check": "chk-cons-01", "reason": "…" }],
              "verdict": { "decision": "block", "reasons": [{ "check": "chk-mob-01", "type": "поріг", "status": "fail" }] } },   // ← score.py; overall — бал евристик
  "checklist": { "chk-focus-01": { "title": "…", "block": "focus", "severity": "critical" } }  // ← score.py
}
```
