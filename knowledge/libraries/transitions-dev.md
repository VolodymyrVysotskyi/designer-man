# transitions-dev

_Бібліотека готових UI-переходів з агентом оцінки руху. Категорія «натхнення», без рівня A/B/C. Формат — `templates/library.md`. Реалізація — `frontender-man/knowledge/references/component-libraries.md`._

### Transitions.dev — перехід як рецепт із токенами й reduced-motion

- **id:** lib-transitions-000
- **категорія:** бібліотека
- **статус:** active
- **додано / перевірено:** 2026-11-19 / 2026-11-19
- **звірено:** так
- **джерела:** [transitions.dev](https://transitions.dev/), [GitHub](https://github.com/Jakubantalik/transitions.dev), [Terms](https://transitions.dev/terms.html)
- **стиль:** збігається (спокійно, технічно, рух як ремесло; демо нейтральні)

**Правило.** Описуй рух як іменований рецепт (що саме анімується, яка тривалість і крива), з токенами `--duration-*`/`--ease-*` і обовʼязковим захистом `prefers-reduced-motion`, а не як ефект на око.

**Підхід і філософія.** Автор — Jakub Antalik. Продукт складається з бібліотеки (на сайті «43+ transitions»), Builder (агент, що збирає компоненти), Motion Agent (оцінка руху в коді), Motion Skill і MCP для кодувальних агентів. Є безкоштовні й Pro-рецепти (ціну не збирав). Ліцензія за README: переходи й скіли можна використовувати в особистих і комерційних проєктах і змінювати; не можна перепродавати саму бібліотеку як конкурентну; інструменти (CLI, agent) — MIT. Тому код не копіюємо, лише підхід.

**Каталог патернів.** Групи на сайті: Essential, AI Agents, Effects, Texts. Приклади з README: Card resize, Number pop-in, Notification badge, Text states swap, Menu dropdown, Modal open/close, Panel reveal, Page side-by-side, Icon swap, Success check, Avatar group hover, Error state shake. Патерни для бази: `lib-transitions-p01…p05`.

**Рух і жести.** Не жести, а стани: відкриття/закриття, заміна, підтвердження. Кожен рецепт — самодостатній CSS: змінні на `:root`, правила під класами `t-*`, блок `@media (prefers-reduced-motion: reduce)`. Це зі слів README; демо я переглянув лише на сторінках.

**Доступність.** `prefers-reduced-motion` вбудований у кожен CSS-рецепт (README). Окрема сторінка Docs → Accessibility існує, але вмісту я не зміг прочитати (відкрилась картка Card resize), тому її тези не записано. Клавіатуру й ARIA окремо не перевіряв.

**Хто бере.** обидва: рішення й рецепти — тут; CLI, агент, скіл — у frontender-man.

### Card resize — Transitions.dev

- **id:** lib-transitions-p01
- **категорія:** бібліотека
- **статус:** active
- **додано / перевірено:** 2026-11-19 / 2026-11-19
- **звірено:** так
- **джерела:** [Card resize](https://transitions.dev/studio.html?lib=card-resize), [README](https://github.com/Jakubantalik/transitions.dev)
- **стиль:** збігається

**Правило.** Коли контент картки змінює її висоту, анімуй саму зміну розміру плавно, а не стрибком.

**Жест і поведінка.** «Smooth card resize transition» (README); на головній сторінці демо з числом, що змінюється.

**Доступність.** Є guard для reduced-motion (README); решта не перевірена.

**Звʼязок із принципами.** `principles/motion.md`.

### Menu dropdown — Transitions.dev

- **id:** lib-transitions-p02
- **категорія:** бібліотека
- **статус:** active
- **додано / перевірено:** 2026-11-19 / 2026-11-19
- **звірено:** так
- **джерела:** [Menu dropdown](https://transitions.dev/studio.html?lib=menu-dropdown), [README](https://github.com/Jakubantalik/transitions.dev)
- **стиль:** збігається

**Правило.** Меню відкривається й закривається з тієї точки, де його викликали (origin-aware), а не зʼявляється з центру.

**Жест і поведінка.** «Origin-aware open / close transition» (README).

**Доступність.** Фокус і Esc у рецепті не перевірені; додай у своїй реалізації.

**Звʼязок із принципами.** `principles/motion.md`, `principles/interaction.md`.

### Error state shake — Transitions.dev

- **id:** lib-transitions-p03
- **категорія:** бібліотека
- **статус:** active
- **додано / перевірено:** 2026-11-19 / 2026-11-19
- **звірено:** так
- **джерела:** [Error state shake](https://transitions.dev/studio.html?lib=error-state-shake), [README](https://github.com/Jakubantalik/transitions.dev)
- **стиль:** збігається

**Правило.** Помилка валідації: поле коротко «труситься», потім саме повертається в нейтральний стан.

**Жест і поведінка.** «Input shake on validation error with auto-revert to neutral» (README).

**Доступність.** Тряска не може бути єдиним сигналом: помилку дублюй текстом і `aria-invalid`; при reduced-motion прибери трясіння. Це порада, а не перевірка рецепта.

**Звʼязок із принципами.** `principles/forms.md`, `principles/accessibility.md`.

### Number pop-in і Spinning counter — Transitions.dev

- **id:** lib-transitions-p04
- **категорія:** бібліотека
- **статус:** active
- **додано / перевірено:** 2026-11-19 / 2026-11-19
- **звірено:** так
- **джерела:** [Number pop-in](https://transitions.dev/studio.html?lib=number-pop-in), [Spinning counter](https://transitions.dev/studio.html?lib=spinning-counter), [README](https://github.com/Jakubantalik/transitions.dev)
- **стиль:** збігається

**Правило.** Зміну числа показуй рухом цифр (README: «digit flip with blur and stagger»; на головній — «digits swap on a 3D drum with a bounce»), а не миттєвою підміною.

**Жест і поведінка.** Цифри змінюються по черзі зі зсувом у часі. Порівняй із `lib-bencho-p04` (одометр).

**Доступність.** Скрінрідер має читати кінцеве значення, а не проміжні цифри; не перевірено.

**Звʼязок із принципами.** `principles/motion.md`.

### Motion Agent — оцінка руху 0–100 з гейтом у PR

- **id:** lib-transitions-p05
- **категорія:** бібліотека
- **статус:** active
- **додано / перевірено:** 2026-11-19 / 2026-11-19
- **звірено:** так
- **джерела:** [transitions.dev](https://transitions.dev/), [GitHub](https://github.com/Jakubantalik/transitions.dev)
- **стиль:** збігається (процес, а не вигляд)

**Правило.** Рух перевіряється як код: оцінка 0–100 і кожна знахідка привʼязана до рецепта, що її виправляє.

**Жест і поведінка.** За описом на сайті: `npx transitions-agent` сканує код локально й детерміновано (без AI й акаунта); прикладові знахідки — модалка без transition, `transition: all`, жорстко зашита тривалість замість токена, немає guard для reduced-motion; GitHub Action оцінює кожен PR і може блокувати злиття при падінні оцінки. Це зі сторінки, інструмент я не запускав.

**Доступність.** Перевірка reduced-motion — одна з вимог агента.

**Звʼязок із принципами.** `principles/motion.md`; ідея для `knowledge/checks/candidates.md` (перевірки `transition: all`, токени тривалості).
