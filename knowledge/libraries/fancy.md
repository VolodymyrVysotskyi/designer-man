# fancy

_Відкрита бібліотека мікровзаємодій і фізики на React і Motion. Категорія «натхнення», без рівня A/B/C. Формат — `templates/library.md`. Реалізація — `frontender-man/knowledge/references/component-libraries.md`._

### Fancy Components — типографічні мікровзаємодії й фізика

- **id:** lib-fancy-000
- **категорія:** бібліотека
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [fancycomponents.dev](https://www.fancycomponents.dev/), [GitHub](https://github.com/danielpetho/fancy) (MIT)
- **стиль:** частково (світла спокійна сторінка, серифний заголовок, фізика тіл — близько; багато ефектів тексту реагують на курсор)

**Правило.** Дивись, як фізичний рушій (гравітація, тіла, хапання) робить з елементів інтерфейсу обʼєкти з вагою, а текстові ефекти бери обережно.

**Підхід і філософія.** Автор — Daniel Petho. Безкоштовно й відкрито (MIT), «ready-to-use react components & microinteractions». Ставиться через shadcn-реєстр (`components.json` у корені). Останній коміт — 2026-11-22. Мініатюри на головній з CDN, демо не бачив.

**Каталог патернів.** 45 компонентів у `src/fancy/components`: text (24: скремблі, підкреслення, змінний шрифт від курсора, друкарська машинка, лічильник), blocks (11: drag-elements, stacking-cards, marquee, float, screensaver…), physics (3: gravity, cursor-attractor-and-gravity, elastic-line), image (2), filter (2), carousel (1), background (2). Запис патерну — p01 (Gravity).

**Рух і жести.** Фізика — matter-js 0.20: тіла (коло, прямокутник, довільний контур), гравітація як вектор, хапання мишею через MouseConstraint. Текстові ефекти здебільшого на наведенні й близькості курсора.

**Доступність.** Мій пошук за рядками в 45 файлах (не аудит): reduced-motion — у 6, `aria-`/`role=` — у 22, клавіатура — в 1. Доступність тут на тобі.

**Хто бере.** обидва (перехресні записи — `knowledge/references/components.md` ref-comp-009, `frontender-man/knowledge/references/component-libraries.md`).

### Gravity — елементи як фізичні тіла — Fancy

- **id:** lib-fancy-p01
- **категорія:** бібліотека
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [код](https://github.com/danielpetho/fancy/blob/main/src/fancy/components/physics/gravity.tsx), [документація](https://www.fancycomponents.dev/docs/components/physics/gravity)
- **стиль:** збігається (обʼєкти з вагою, жест «схопити й кинути»)

**Правило.** DOM-елементи (теги, слова, картки) падають під гравітацією, їх можна схопити й кинути, і вони стикаються між собою.

**Жест і поведінка.** Кожен дочірній елемент стає тілом matter-js (коло, прямокутник або контур з SVG). Гравітація задається вектором, хапання — мишею чи пальцем через MouseConstraint, курсор «grab» вмикається параметром. Бачив код, а не демо.

**Доступність.** У файлі немає reduced-motion і клавіатури. Елементи лишаються в DOM (не канвас), тож їхній текст доступний, але падіння треба вимкнути для `prefers-reduced-motion` самому.

**Звʼязок із принципами.** mo-002, mobile-007.
