# magicui

_Відкрита бібліотека анімованих компонентів для лендингів, «компаньйон shadcn». Категорія «натхнення», без рівня A/B/C. Формат — `templates/library.md`._

### Magic UI — 80 ефектів для лендингів на shadcn

- **id:** lib-magicui-000
- **категорія:** бібліотека
- **статус:** watch
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [magicui.design](https://magicui.design/), [GitHub](https://github.com/magicuidesign/magicui) (MIT)
- **стиль:** частково (кілька схематичних речей — file-tree, terminal, dotted-map, grid-pattern, мокапи iPhone і Safari — підходять; основна маса — блиск, метеори, конфеті й веселкові кнопки, яких фільтр не бере)

**Правило.** Бери окремі схематичні елементи (сітки, мапа з крапок, дерево файлів), але не «блискучі» кнопки й фони.

**Підхід і філософія.** «UI library for Design Engineers»: 150+ компонентів і ефектів на React, TypeScript, Tailwind і Motion, ставляться як shadcn-реєстр. Безкоштовно (MIT); є платний Magic UI Pro (блоки й шаблони) — не розбирав. У репозиторії є `AGENTS.md` і папка `skills` для агентів. Останній коміт — 2026-12-02.

**Каталог патернів.** У `apps/www/registry/magicui` — 81 файл компонента (сайт пише «150+», мабуть рахуючи приклади: у `registry/example` ще 177 файлів). Серед них: animated-beam, border-beam, meteors, confetti, sparkles-text, rainbow-button, shimmer-button, globe, dotted-map, file-tree, terminal, iphone, safari, grid-pattern, dither. Записів патернів не робив.

**Рух і жести.** Майже все — автоматичний рух і реакція на курсор; жестів «схопити, кинути» нема.

**Доступність.** Мій пошук за рядками в 81 файлі (не аудит): reduced-motion — у 9, `aria-`/`role=` — у 24, клавіатура — у 2. Більшість ефектів не вимикається для `prefers-reduced-motion`.

**Хто бере.** frontender-man основний; тут — щоб знати, чого не брати (перехресний запис — `knowledge/references/components.md` ref-comp-010).
