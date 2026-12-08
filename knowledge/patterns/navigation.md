# Навігація

_Як людина знаходить, де вона, і переходить далі. Патерни з [The Component Gallery](https://component.gallery/) (Iain Bean): визначення, назви в дизайн-системах, приклади з гайдлайнами. Категорія «патерн», без рівня A/B/C. Формат — `templates/pattern.md`. «Правило» — висновок упорядника з визначення, статті й прикладів, не цитата; де воно спирається не на сторінку джерела, сказано в «Застереженні»._

### Navigation — навігація

- **id:** pat-nav-001
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Navigation](https://component.gallery/components/navigation), [Material Design: Navigation bar](https://m3.material.io/components/navigation-bar/overview), [Fluent UI: Nav](https://developer.microsoft.com/en-us/fluentui#/controls/web/nav), [eBay MIND Patterns: Fake Menu](https://ebay.gitbook.io/mindpatterns/navigation/fake-menu)

**Правило.** Навігація — це контейнер посилань, а не стиль: і головне меню, і зміст сторінки мають бути `nav` з власною назвою.

**Що це.** Обгортка для посилань на інші сторінки (головна навігація) або на місця в поточній сторінці (зміст).

**Назви в системах.** Прикладів: 62, систем: 39. Найчастіші назви: Menu (7), Navigation (6), Navbar (4), Side navigation (3), Horizontal navigation (2), Navigation bar (2). Також кажуть: Nav, Menu.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Material Design](https://m3.material.io/components/navigation-bar/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/nav) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/navigation/fake-menu) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/section-navigation/) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/menubar).

**Звʼязок із принципами.** nav-001, nav-003, nav-006.

### Header — шапка

- **id:** pat-nav-002
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Header](https://component.gallery/components/header), [Atlassian Design System: Page header](https://atlassian.design/components/page-header/examples), [Material Design: Top app bar](https://m3.material.io/components/top-app-bar/overview), [ONS Design System: Header](https://ons-design-system.netlify.app/components/header/)

**Правило.** Шапка однакова на всіх сторінках і несе назву сайту та головну навігацію; усе інше в ній має виправдати місце.

**Що це.** Смуга вгорі кожної сторінки сайту чи застосунку: зазвичай назва й головна навігація.

**Назви в системах.** Прикладів: 38, систем: 34. Найчастіші назви: Header (15), Page header (3), Page Header (3), Masthead (2), Navbar (2), Top app bar (2).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/page-header/examples) (a11y); [Material Design](https://m3.material.io/components/top-app-bar/overview) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/header/) (a11y); [W3C design system](https://design-system.w3.org/components/header.html) (a11y).

**Звʼязок із принципами.** nav-009.

### Footer — підвал

- **id:** pat-nav-003
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Footer](https://component.gallery/components/footer), [ONS Design System: Footer](https://ons-design-system.netlify.app/components/footer/), [Helsinki Design System: Footer](https://hds.hel.fi/components/footer), [W3C design system: Footer](https://design-system.w3.org/components/footer.html)

**Правило.** Підвал — місце для юридичного й повʼязаних посилань, а не другий шанс показати головне.

**Що це.** Блок унизу сторінки чи розділу: копірайт, юридична інформація, посилання на суміжне.

**Назви в системах.** Прикладів: 19, систем: 18. Найчастіші назви: Footer (17), Page Footer (2).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [ONS Design System](https://ons-design-system.netlify.app/components/footer/) (a11y); [Helsinki Design System](https://hds.hel.fi/components/footer) (a11y); [W3C design system](https://design-system.w3.org/components/footer.html) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/433770-footer) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Breadcrumbs — хлібні крихти

- **id:** pat-nav-004
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Breadcrumbs](https://component.gallery/components/breadcrumbs), [Atlassian Design System: Breadcrumbs](https://atlassian.design/components/breadcrumbs/examples), [Fluent UI: Breadcrumb](https://developer.microsoft.com/en-us/fluentui#/controls/web/breadcrumb), [eBay MIND Patterns: Breadcrumbs](https://ebay.gitbook.io/mindpatterns/navigation/breadcrumbs)

**Правило.** Крихти показують місце сторінки в ієрархії; на пласкому сайті вони не потрібні.

**Що це.** Список посилань від найзагальнішого рівня до поточної сторінки: структура сайту або вкладені категорії.

**Назви в системах.** Прикладів: 55, систем: 55. Найчастіші назви: Breadcrumbs (27), Breadcrumb (27), Breadcrumbs (You are here) (1). Також кажуть: Breadcrumb trail.

**Анатомія і поведінка.** Стоять перед основним контентом. Порядок — від кореня (головна чи корінь розділу) до поточної сторінки. Роздільник — `>`, `/` або схожа іконка.

**Доступність.** Обгортка `nav` з власною назвою (`aria-label`), щоб відрізнити від головної навігації; усередині — впорядкований список `ol`; поточна сторінка позначена `aria-current="page"`.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/breadcrumbs/examples) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/breadcrumb) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/navigation/breadcrumbs) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/breadcrumbs/) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/breadcrumb).

**Звʼязок із принципами.** nav-004, nav-002.

### Pagination — пагінація

- **id:** pat-nav-005
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Pagination](https://component.gallery/components/pagination), [Atlassian Design System: Pagination](https://atlassian.design/components/pagination/examples), [eBay MIND Patterns: Pagination](https://ebay.gitbook.io/mindpatterns/navigation/pagination), [ONS Design System: Pagination](https://ons-design-system.netlify.app/components/pagination/)

**Правило.** Пагінація — навігація: `nav` з назвою, поточна сторінка позначена, а не просто виділена кольором.

**Що це.** Розбиття довгого списку на сторінки і сам елемент для переходу між ними: від простих «назад / далі» до номерів, першої й останньої.

**Назви в системах.** Прикладів: 48, систем: 46. Найчастіші назви: Pagination (45), Numbered pagination (1), Content pagination (1), PaginationNav (1).

**Анатомія і поведінка.** Мінімум — «попередня» і «наступна». Складніше — номери сторінок, перша й остання. Посилання на поточну сторінку часто прибирають: клік по ньому лише перезавантажить сторінку.

**Доступність.** Обгортка `nav` з `aria-label` (наприклад, «Pagination»), щоб відрізнити від крихт і головного меню. `role="navigation"` на самому `ul` — помилка: він затирає семантику списку. Поточна — `aria-current="page"`. Номерам варто дати зрозумілу назву для скрінрідера (`aria-label` або візуально прихований текст).

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/pagination/examples) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/navigation/pagination) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/pagination/) (a11y); [W3C design system](https://design-system.w3.org/components/pagination.html) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/pagination).

**Звʼязок із принципами.** nav-002.

### Tabs — вкладки

- **id:** pat-nav-006
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** ні
- **джерела:** [component.gallery: Tabs](https://component.gallery/components/tabs), [Atlassian Design System: Tabs](https://atlassian.design/components/tabs/examples), [Material Design: Tabs](https://m3.material.io/components/tabs/overview), [Fluent UI: Pivot](https://developer.microsoft.com/en-us/fluentui#/controls/web/pivot)

**Правило.** Вкладки ховають контент: беріть їх, лише коли панелі рівноправні й людині потрібна одна за раз.

**Що це.** Перемикання між кількома панелями в одному місці: список вкладок і панелі, видима завжди одна.

**Назви в системах.** Прикладів: 80, систем: 73. Найчастіші назви: Tabs (59), Tab (9), Tab Group (2), Tab group (2), Tabs (Motion) (1), TabNavigation (1). Також кажуть: Tabbed interface.

**Анатомія і поведінка.** Дві частини: список вкладок (`tablist`) зверху або збоку і панелі (`tabpanel`). Кожна вкладка повʼязана зі своєю панеллю. Метафора — закладки на теках у шафі.

**Доступність.** Ролі `tablist` / `tab` / `tabpanel`; активна вкладка — `aria-selected="true"`, решта `false`; `aria-controls` від вкладки до панелі, `aria-labelledby` від панелі до вкладки; для вертикальних — `aria-orientation="vertical"`. Tab заходить на активну вкладку і наступним натисканням виходить зі списку; стрілки перемикають вкладки; видимий стан фокуса.

**Застереження.** На component.gallery стрілки переплутані: там сказано ←/→ для вертикальних і ↑/↓ для горизонтальних. В ARIA APG навпаки: горизонтальний список — ←/→, вертикальний — ↑/↓ ([APG Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)). Сама стаття попереджає: частина людей не знає цієї клавіатурної моделі, тож простіший акордеон буває кращим. На вузькому екрані горизонтальні вкладки треба або складати, або міняти на акордеон.

**Звірка.** Виправлення до джерела записані з памʼяті (ARIA APG, підтримка в браузерах) без відкриття першоджерела: w3.org і MDN не в мережевому доступі цієї сесії. Рутина має звірити.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/tabs/examples) (a11y); [Material Design](https://m3.material.io/components/tabs/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/pivot) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/disclosure/tabs) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/tabs).

**Звʼязок із принципами.** nav-002, nav-006.

### Skip link — посилання «перейти до вмісту»

- **id:** pat-nav-007
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Skip link](https://component.gallery/components/skip-link), [eBay MIND Patterns: Skip Navigation](https://ebay.gitbook.io/mindpatterns/navigation/skip-navigation), [ONS Design System: Skip to content](https://ons-design-system.netlify.app/components/skip-to-content/), [Cauldron: SkipLink](https://cauldron.dequelabs.com/components/SkipLink)

**Правило.** Перше фокусоване посилання на сторінці веде до основного вмісту, щоб людина з клавіатурою не проходила всю шапку щоразу.

**Що це.** Посилання всередині сторінки для переходу до іншого розділу; потрібне насамперед тим, хто ходить клавіатурою.

**Назви в системах.** Прикладів: 14, систем: 14. Найчастіші назви: Skip link (5), Skiplink (2), Skip to content (2), Skip links (1), SkipLink (1), Skip Navigation (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/navigation/skip-navigation) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/skip-to-content/) (a11y); [Cauldron](https://cauldron.dequelabs.com/components/SkipLink) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/578182-skiplink) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Link — посилання

- **id:** pat-nav-008
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Link](https://component.gallery/components/link), [Polaris: Link](https://shopify.dev/docs/api/app-home/web-components/actions/link), [Fluent UI: Link](https://developer.microsoft.com/en-us/fluentui#/controls/web/link), [eBay MIND Patterns: Link](https://ebay.gitbook.io/mindpatterns/navigation/link)

**Правило.** Посилання веде до ресурсу, кнопка виконує дію: не підміняйте одне іншим.

**Що це.** Відсилання до ресурсу: зовнішнього (інша сторінка) чи внутрішнього (елемент у цьому документі).

**Назви в системах.** Прикладів: 64, систем: 55. Найчастіші назви: Link (39), Text link (3), Anchor (2), Links (2), Text Link (2), Hyperlink (1). Також кажуть: Anchor, Hyperlink.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/actions/link) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/link) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/navigation/link) (a11y); [Paste](https://paste.twilio.design/components/anchor) (a11y).

**Звʼязок із принципами.** writing-005.

### Tree view — дерево

- **id:** pat-nav-009
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Tree view](https://component.gallery/components/tree-view), [Carbon Design System: Tree view](https://carbondesignsystem.com/components/tree-view/usage/), [Spectrum: Tree view](https://spectrum.adobe.com/page/tree-view/)

**Правило.** Дерево — лише для справжньої вкладеної ієрархії; без вкладеності беріть список чи акордеон.

**Що це.** Показ вкладених даних: файлова система, таксономія, структура організації. Батьківські вузли розгортаються й згортаються.

**Назви в системах.** Прикладів: 14, систем: 14. Найчастіші назви: Tree view (6), Tree (5), TreeView (1), Tree View (1), TreeBrowser (1).

**Анатомія і поведінка.** Вкладені списки. Якщо вузли можна вибирати, батьківський рядок має дві зони кліку: розгорнути / згорнути і вибрати. Якщо ні — клік будь-де по рядку розгортає. Стан розгорнутості завжди видно (шеврон, плюс / мінус). Для великих дерев — фільтр за текстом. Іконки — лише коли в дереві різні типи сутностей.

**Доступність.** Ролі `tree` / `group` / `treeitem`; `aria-expanded` на батьківських вузлах; вибір — `aria-selected` (один) чи `aria-checked` (кілька), для мультивибору — `aria-multiselectable`. Клавіатура: ↑/↓ між вузлами, ←/→ розгорнути / згорнути і перейти до дитини / батька, Enter і Space — вибрати. Ціль кліку не менше 24×24 CSS px (WCAG 2.2, 2.5.8).

**Застереження.** У розділі порад стаття кілька разів пише «List view», маючи на увазі дерево.

**Приклади з гайдлайнами.** [Carbon Design System](https://carbondesignsystem.com/components/tree-view/usage/); [Spectrum](https://spectrum.adobe.com/page/tree-view/).

**Звʼязок із принципами.** немає прямого принципу в базі.
