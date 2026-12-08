# Контент і дані

_Як показати сутності, дані й текст. Патерни з [The Component Gallery](https://component.gallery/) (Iain Bean): визначення, назви в дизайн-системах, приклади з гайдлайнами. Категорія «патерн», без рівня A/B/C. Формат — `templates/pattern.md`. «Правило» — висновок упорядника з визначення, статті й прикладів, не цитата; де воно спирається не на сторінку джерела, сказано в «Застереженні»._

### Card — картка

- **id:** pat-ct-001
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Card](https://component.gallery/components/card), [Material Design: Card](https://m3.material.io/components/cards/overview), [Fluent UI: DocumentCard](https://developer.microsoft.com/en-us/fluentui#/controls/web/documentcard), [eBay MIND Patterns: Tile](https://ebay.gitbook.io/mindpatterns/navigation/tile)

**Правило.** Картка — контейнер однієї сутності (контакт, стаття, задача); якщо в картці дві сутності, це дві картки.

**Що це.** Контейнер для контенту про одну сутність: контакт, статтю, задачу.

**Назви в системах.** Прикладів: 77, систем: 65. Найчастіші назви: Card (53), Content card (4), Tile (4), Product card (3), Message Card (1), Cards (1). Також кажуть: Tile.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Друга половина правила — моє узагальнення визначення.

**Приклади з гайдлайнами.** [Material Design](https://m3.material.io/components/cards/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/documentcard) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/navigation/tile) (a11y); [Paste](https://paste.twilio.design/components/card) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/card).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Table — таблиця

- **id:** pat-ct-002
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Table](https://component.gallery/components/table), [Atlassian Design System: Dynamic table](https://atlassian.design/components/dynamic-table/examples), [Polaris: Table](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/table), [eBay MIND Patterns: Table](https://ebay.gitbook.io/mindpatterns/structure/table)

**Правило.** Таблиця — для даних, які порівнюють за рядками й стовпцями; із сортуванням і фільтрами вона стає таблицею даних.

**Що це.** Показ великого обсягу даних рядками й стовпцями; з сортуванням чи фільтрами її називають data table.

**Назви в системах.** Прикладів: 73, систем: 62. Найчастіші назви: Table (52), Data table (5), Data Table (3), DataTable (2), Dynamic table (1), Table tree (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/dynamic-table/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/table) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/structure/table) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/table/) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/data-table).

**Звʼязок із принципами.** ty-012.

### List — список

- **id:** pat-ct-003
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: List](https://component.gallery/components/list), [Polaris: Ordered list](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/ordered-list), [Material Design: List](https://m3.material.io/components/lists/overview), [Fluent UI: GroupedList](https://developer.microsoft.com/en-us/fluentui#/controls/web/groupedlist)

**Правило.** Вибирайте тип списку за змістом: впорядкований, невпорядкований чи список визначень.

**Що це.** Групування повʼязаних пунктів; в HTML три типи: `ol`, `ul`, `dl`.

**Назви в системах.** Прикладів: 67, систем: 47. Найчастіші назви: List (32), Description list (5), Ordered list (2), Unordered list (2), DescriptionList (2), Text List (2).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/ordered-list) (a11y); [Material Design](https://m3.material.io/components/lists/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/groupedlist) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/structure/description-list) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Badge — бейдж / тег

- **id:** pat-ct-004
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Badge](https://component.gallery/components/badge), [Atlassian Design System: Badge](https://atlassian.design/components/badge/examples), [Polaris: Badge](https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/badge), [Material Design: Badge](https://m3.material.io/components/badges/overview)

**Правило.** Бейдж — коротка мітка статусу чи властивості поруч з обʼєктом; якщо її можна натиснути, це вже тег чи чип, і поводиться він як кнопка.

**Що це.** Маленька мітка в іншому компоненті чи поруч із ним: статус, властивість, метадані.

**Назви в системах.** Прикладів: 123, систем: 66. Найчастіші назви: Badge (45), Tag (32), Chip (8), Pill (7), Label (5), Status (2). Також кажуть: Tag, Label, Chip.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Назви розходяться сильно: Badge, Tag, Chip, Pill, Label. Друга половина правила — моє узагальнення.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/badge/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/badge) (a11y); [Material Design](https://m3.material.io/components/badges/overview) (a11y); [Helsinki Design System](https://hds.hel.fi/components/status-label) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/badge).

**Звʼязок із принципами.** writing-006.

### Avatar — аватар

- **id:** pat-ct-005
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Avatar](https://component.gallery/components/avatar), [Atlassian Design System: Avatar](https://atlassian.design/components/avatar/examples), [Polaris: Avatar](https://shopify.dev/docs/api/app-home/web-components/media-and-visuals/avatar), [Visa Product Design System: Avatar](https://design.visa.com/components/avatar/)

**Правило.** Аватар — фото, ілюстрація чи ініціали людини; запасний варіант для відсутнього фото потрібен завжди.

**Що це.** Графічне представлення користувача: фото, ілюстрація чи ініціали.

**Назви в системах.** Прикладів: 38, систем: 35. Найчастіші назви: Avatar (35), AvatarGroup (1), Avatar pair (1), Avatar stack (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/avatar/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/media-and-visuals/avatar) (a11y); [Visa Product Design System](https://design.visa.com/components/avatar/) (a11y); [Spectrum](https://spectrum.adobe.com/page/avatar/); [shadcn/ui](https://ui.shadcn.com/docs/components/avatar).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Heading — заголовок

- **id:** pat-ct-006
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Heading](https://component.gallery/components/heading), [Polaris: Heading](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/heading), [eBay MIND Patterns: Heading](https://ebay.gitbook.io/mindpatterns/structure/heading), [Paste: Heading](https://paste.twilio.design/components/heading)

**Правило.** Рівень заголовка задає структуру документа, а не розмір шрифту.

**Що це.** Назва чи підпис, що відкриває новий розділ.

**Назви в системах.** Прикладів: 29, систем: 26. Найчастіші назви: Heading (20), Title (3), Section heading (2), Header (1), Headline (1), Subheading (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Правило — загальна практика доступності, не текст цієї сторінки.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/heading) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/structure/heading) (a11y); [Paste](https://paste.twilio.design/components/heading) (a11y); [Spectrum](https://spectrum.adobe.com/page/heading/).

**Звʼязок із принципами.** vh-004, ty-003.

### Quote — цитата

- **id:** pat-ct-007
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Quote](https://component.gallery/components/quote), [W3C design system: Quote](https://design-system.w3.org/components/quote.html)

**Правило.** Розрізняйте три види цитат: у рядку, блокову (з джерелом) і винесену (pull quote), бо в них різна розмітка і роль.

**Що це.** Цитата з людини чи зовнішнього джерела або виділений уривок поточного тексту.

**Назви в системах.** Прикладів: 11, систем: 11. Найчастіші назви: Blockquote (8), Quote (2), Testimonial (1). Також кажуть: Pull quote, Block quote.

**Анатомія і поведінка.** У рядку — лапки в тексті (елемент `q` необовʼязковий). Блокова — `blockquote`, часто в `figure`, атрибуція поза цитатою. Винесена дублює текст статті, тому вона необовʼязкова частина документа — `aside`. Елемент `cite` — лише назва твору, не автор; атрибут `cite` — URL джерела.

**Доступність.** Винесена цитата дублює контент: скрінрідер прочитає її двічі, якщо не позначити її як `aside`.

**Приклади з гайдлайнами.** [W3C design system](https://design-system.w3.org/components/quote.html) (a11y).

**Звʼязок із принципами.** ty-014.

### Icon — іконка

- **id:** pat-ct-008
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Icon](https://component.gallery/components/icon), [Atlassian Design System: Icon](https://atlassian.design/components/icon/icon-explorer), [Polaris: Icon](https://shopify.dev/docs/api/app-home/web-components/media-and-visuals/icon), [Fluent UI: Icon](https://developer.microsoft.com/en-us/fluentui#/controls/web/icon)

**Правило.** Іконка підсилює підпис, а не замінює його: значення іконки, очевидне вам, неочевидне іншим.

**Що це.** Графічний символ, що візуально вказує призначення елемента.

**Назви в системах.** Прикладів: 45, систем: 43. Найчастіші назви: Icon (36), Service icons (1), SizedIcon (1), Icon tile (1), SVGIcon (1), Icons (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Друга половина правила взята з поради статті «Кнопка» про кнопки з іконками.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/icon/icon-explorer) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/media-and-visuals/icon) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/icon) (a11y); [W3C design system](https://design-system.w3.org/styles/svg-icons.html) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### File — файл

- **id:** pat-ct-009
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: File](https://component.gallery/components/file), [ONS Design System: Document list](https://ons-design-system.netlify.app/components/document-list/)

**Правило.** Посилання на файл показує тип і розмір, щоб людина знала, що завантажує.

**Що це.** Представлення файлу: вкладення чи PDF для завантаження.

**Назви в системах.** Прикладів: 6, систем: 5. Найчастіші назви: Download (2), Related documents (1), File (1), Document list (1), File download (1). Також кажуть: Attachment, Download.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Правило — поширена практика (GOV.UK), не текст цієї сторінки.

**Приклади з гайдлайнами.** [ONS Design System](https://ons-design-system.netlify.app/components/document-list/) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Accordion — акордеон

- **id:** pat-ct-010
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Accordion](https://component.gallery/components/accordion), [eBay MIND Patterns: Accordion](https://ebay.gitbook.io/mindpatterns/disclosure/accordion), [Paste: Disclosure](https://paste.twilio.design/components/disclosure), [ONS Design System: Accordion](https://ons-design-system.netlify.app/components/accordion/)

**Правило.** Акордеон ховає контент, тож не кладіть у нього обовʼязкове; дайте розгортати кілька секцій одночасно.

**Що це.** Вертикальний стек заголовків-перемикачів: кожен пункт згорнутий до короткої назви або розгорнутий з повним вмістом.

**Назви в системах.** Прикладів: 101, систем: 74. Найчастіші назви: Accordion (51), Details (9), Disclosure (7), Collapse (5), Collapsible (4), Expander (3). Також кажуть: Arrow toggle, Collapse, Collapsible sections, Collapsible, Details, Disclosure, Expandable, Expander, ShowyHideyThing.

**Анатомія і поведінка.** Два способи. (1) Заголовок потрібного рівня з кнопкою всередині: стан у `aria-expanded`, звʼязок через `aria-controls`, стрілка-іконка повертається на 180° при розгортанні (або плюс / мінус). (2) `details` / `summary` — працює без JS. Акордеон зручний на малих екранах: менше прокрутки і майже не потребує ширини (на відміну від вкладок).

**Доступність.** Іконка — `aria-hidden="true"`. Без JS контент має лишатися видимим: прогресивне покращення, а не кнопки, що нічого не роблять. Режим «відкрита лише одна секція» — обережно: людині може знадобитись дві одночасно.

**Застереження.** Застаріло: згадки про Internet Explorer і старий Edge; `details` / `summary` давно підтримуються всіма рушіями.

**Приклади з гайдлайнами.** [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/disclosure/accordion) (a11y); [Paste](https://paste.twilio.design/components/disclosure) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/accordion/) (a11y); [Helsinki Design System](https://hds.hel.fi/components/accordion) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/accordion).

**Звʼязок із принципами.** mo-002.

### Carousel — карусель

- **id:** pat-ct-011
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Carousel](https://component.gallery/components/carousel), [Material Design: Carousel](https://m3.material.io/components/carousel/overview), [eBay MIND Patterns: Carousel](https://ebay.gitbook.io/mindpatterns/disclosure/carousel), [W3C design system: Content slider](https://design-system.w3.org/components/slider.html)

**Правило.** Карусель — найважча для доступності форма; спершу спитайте, чи не краще просто показати контент списком.

**Що це.** Контент поділено на слайди, видно один чи кілька; перемикання свайпом, прокруткою, клавішами, кнопками чи крапками.

**Назви в системах.** Прикладів: 22, систем: 21. Найчастіші назви: Carousel (18), Filmstrip (1), Content Slider (1), Banner Carousel (1), Content slider (1). Також кажуть: Content slider.

**Анатомія і поведінка.** Перемикання: свайп, колесо, стрілки клавіатури, кнопки «назад / далі», крапки-пагінація; буває автопрокрутка. Горизонтальна прокрутка сама по собі ще не карусель (таблиці, інфографіка). Автор критикує каруселі як компроміс для стейкхолдерів замість допомоги людині.

**Доступність.** Завжди є видимі кнопки керування, не лише жести. Контраст кнопок поверх будь-якого зображення; ціль дотику не менше 24 px (крапки часто не проходять). Неактивні слайди недоступні для фокуса й скрінрідера (`inert`). Безкінечна петля не має ставати пасткою фокуса. Автопрокрутка — лише з паузою, зупинкою при наведенні чи фокусі й видимим таймером; переходи поважають `prefers-reduced-motion`.

**Приклади з гайдлайнами.** [Material Design](https://m3.material.io/components/carousel/overview) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/disclosure/carousel) (a11y); [W3C design system](https://design-system.w3.org/components/slider.html) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/362948-carousel-wip) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/carousel).

**Звʼязок із принципами.** mo-002, mo-003, mobile-007.
