# obsidianui

_React + Tailwind компоненти з акцентом на ефекти курсора й скролу. Категорія «натхнення», без рівня A/B/C. Формат — `templates/library.md`. Реалізація — `frontender-man/knowledge/references/component-libraries.md`._

### ObsidianUI — анімовані компоненти на Tailwind і Motion

- **id:** lib-obsidianui-000
- **категорія:** бібліотека
- **статус:** watch
- **додано / перевірено:** 2026-11-19 / 2026-11-19
- **звірено:** так
- **джерела:** [obsidianui.dev](https://www.obsidianui.dev/), [Components](https://www.obsidianui.dev/components), [GitHub](https://github.com/Atharvsinh-codez/ObsidianUI)
- **стиль:** частково (темний, технічний каркас збігається; частина ефектів стежить за курсором, а featured-демо мають декоративні зображення)

**Правило.** Дивись як джерело окремих ефектів (текст, hover на зображеннях, перетягуваний рядок), а не як систему: це молодий каталог.

**Підхід і філософія.** Автор — Atharv (@athrix_codes). Next.js 16, React 19, Tailwind CSS v4, TypeScript, Motion; поширення як shadcn-реєстр і CLI; ліцензія репозиторію MIT. Сайт заявляє «New Component every week» (новий компонент щотижня), а в тексті прямо сказано, що автор будує бібліотеку, бо ШІ швидко створює звичайні компоненти.

**Каталог патернів.** На сторінці Components назви: Dashboard Shell, Analytics Dashboard, Active Sessions, Status Bars, Discover Button, Split Showcase, Art Gallery, Hover Image, Draggable Marquee, Text reel, Flip Text. Це дані демо-дашборда на сторінці; цифри встановлень там демонстраційні, і я їх не беру. Окремих записів патернів не робив: поведінку не розбирав.

**Рух і жести.** Відгуки на сайті згадують ефекти курсора й скролу; це текст відгуків, а не перевірений факт. Не оцінював.

**Доступність.** Мій пошук за рядками в публічному репозиторії (перші 150 із 218 `.tsx/.css`, включно з кодом самого сайту; не аудит): reduced-motion згадано у 53 файлах, `aria-`/`role=` у 73, обробники клавіатури у 14.

**Хто бере.** frontender-man основний; тут лише перехресний запис.
