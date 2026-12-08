# Дії й перемикачі

_Що запускає дію або перемикає стан. Патерни з [The Component Gallery](https://component.gallery/) (Iain Bean): визначення, назви в дизайн-системах, приклади з гайдлайнами. Категорія «патерн», без рівня A/B/C. Формат — `templates/pattern.md`. «Правило» — висновок упорядника з визначення, статті й прикладів, не цитата; де воно спирається не на сторінку джерела, сказано в «Застереженні»._

### Button — кнопка

- **id:** pat-act-001
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Button](https://component.gallery/components/button), [Atlassian Design System: Button](https://atlassian.design/components/button/examples), [Polaris: Button](https://shopify.dev/docs/api/app-home/web-components/actions/button), [Material Design: Button](https://m3.material.io/components/all-buttons)

**Правило.** Кнопка виконує дію і є елементом `button` з типом; посилання, стилізоване під кнопку, — це все ще посилання.

**Що це.** Запускає дію: надіслати форму, показати чи сховати частину інтерфейсу.

**Назви в системах.** Прикладів: 118, систем: 85. Найчастіші назви: Button (84), IconButton (4), Icon button (4), Floating action button (2), CloseButton (2), FloatButton (1).

**Анатомія і поведінка.** Три різні речі називають «кнопкою»: `button`, `input` з типом `submit` / `reset` / `button` і будь-що, що лише виглядає як кнопка. Краще `button`: у підпис можна вкласти розмітку. Тип обовʼязковий: без нього кнопка у формі поводиться як `submit`. Стани: звичайний, наведення, фокус, натиснення, вимкнений. Ієрархія: головна дія візуально сильніша за другорядну, руйнівна відрізняється. Підпис — дієслово, що описує наслідок («Видалити», «Оформити замовлення»), а не «OK».

**Доступність.** `a href="#"` з JS-обробником — милиця: ламає очікування (середній клік, Space). `div` чи `span` з `onclick` недоступні з клавіатури: довелось би вручну відтворити все, що `button` дає даром. Кнопка лише з іконкою потребує назви (`aria-label`, `aria-labelledby` чи прихований текст).

**Застереження.** Частина порад у статті — смак автора, не правило: «закруглені кути, тіні, градієнт для обʼєму» суперечать стриманому стилю власника; «не ставити `cursor: pointer` на кнопки» — спірна позиція одного автора. Мінімальний розмір дотику там подано як 10 мм; для звірки беріть WCAG 2.5.8 (24×24 CSS px) і платформні 44 pt / 48 dp (mobile-001).

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/button/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/actions/button) (a11y); [Material Design](https://m3.material.io/components/all-buttons) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/button) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/button).

**Звʼязок із принципами.** writing-002, vh-005, mobile-001.

### Button group — група кнопок

- **id:** pat-act-002
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Button group](https://component.gallery/components/button-group), [Polaris: Button group](https://shopify.dev/docs/api/app-home/web-components/actions/button-group), [Fluent UI: CommandBar](https://developer.microsoft.com/en-us/fluentui#/controls/web/commandbar), [Workday Canvas Design System: Action Bar](https://canvas.workday.com/components/buttons/action-bar)

**Правило.** Порядок кнопок у групах однаковий по всьому продукту: оберіть правило один раз.

**Що це.** Обгортка для кількох повʼязаних кнопок, щоб показати споріднені дії разом.

**Назви в системах.** Прикладів: 35, систем: 32. Найчастіші назви: Button group (15), Button Group (7), ButtonGroup (2), Button Dock (1), Form buttons (1), CommandBar (1). Також кажуть: Toolbar.

**Анатомія і поведінка.** Один з варіантів правила: головна дія праворуч, другорядна («Скасувати», «Назад») ліворуч. Головне — не міняти його між екранами.

**Доступність.** Роль `group` або `toolbar`, щоб допоміжні технології знали, що кнопки згруповані.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/actions/button-group) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/commandbar) (a11y); [Workday Canvas Design System](https://canvas.workday.com/components/buttons/action-bar) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/923d96-buttongroup) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/toggle-group).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Dropdown menu — випадне меню

- **id:** pat-act-003
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Dropdown menu](https://component.gallery/components/dropdown-menu), [Atlassian Design System: Dropdown menu](https://atlassian.design/components/dropdown-menu/examples), [Polaris: Menu](https://shopify.dev/docs/api/app-home/web-components/actions/menu), [Fluent UI: Dropdown](https://developer.microsoft.com/en-us/fluentui#/controls/web/dropdown)

**Правило.** Меню дій — не поле форми: якщо людина вибирає значення, це select чи combobox.

**Що це.** Меню, приховане за кнопкою: показує дії чи навігацію, а не значення для форми.

**Назви в системах.** Прикладів: 49, систем: 44. Найчастіші назви: Dropdown (17), Menu (11), Dropdown menu (3), Listbox (2), Dropdown Menu (2), Menubar (1). Також кажуть: Select menu.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/dropdown-menu/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/actions/menu) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/dropdown) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/input/listbox-button) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/dropdown-menu).

**Звʼязок із принципами.** nav-001.

### Segmented control — сегментований перемикач

- **id:** pat-act-004
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Segmented control](https://component.gallery/components/segmented-control), [W3C design system: Segmented options](https://design-system.w3.org/styles/forms.html#segmented-options), [Workday Canvas Design System: Segmented control](https://canvas.workday.com/components/buttons/segmented-control), [Elisa Design System: SelectGroup](https://designsystem.elisa.fi/9b207b2c3/p/70c277-selectgroup)

**Правило.** Сегментований перемикач — для 2–5 взаємовиключних варіантів чи видів, коли всі варіанти мають бути видні одразу.

**Що це.** Гібрид групи кнопок, радіокнопок і вкладок: перемикає між варіантами чи видами.

**Назви в системах.** Прикладів: 28, систем: 28. Найчастіші назви: Segmented control (5), Segmented Control (4), Toggle button (3), Switch (2), Toggle group (2), Segmented (1). Також кажуть: Toggle button group.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Діапазон «2–5» — моя оцінка, не з джерела; у джерелі кількість не вказана.

**Приклади з гайдлайнами.** [W3C design system](https://design-system.w3.org/styles/forms.html#segmented-options) (a11y); [Workday Canvas Design System](https://canvas.workday.com/components/buttons/segmented-control) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/70c277-selectgroup) (a11y); [Visa Product Design System](https://design.visa.com/components/toggle-button/) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Toggle — перемикач (switch)

- **id:** pat-act-005
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Toggle](https://component.gallery/components/toggle), [Atlassian Design System: Toggle](https://atlassian.design/components/toggle/examples), [Polaris: Switch](https://shopify.dev/docs/api/app-home/web-components/forms/switch), [Material Design: Switch](https://m3.material.io/components/switch/overview)

**Правило.** Перемикач — для двох станів, що діють одразу; якщо зміну треба підтвердити кнопкою, це чекбокс.

**Що це.** Елемент для перемикання між двома станами, зазвичай «увімкнено / вимкнено».

**Назви в системах.** Прикладів: 60, систем: 58. Найчастіші назви: Switch (32), Toggle (19), Toggle Switch (2), Switch card (1), ToggleSwitch (1), Toggle button (1). Також кажуть: Switch, Lightswitch, Toggle button.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Друга половина правила («діють одразу» проти чекбокса) — поширена практика гайдлайнів, не зі сторінки component.gallery; звірити з прикладами Atlassian / Polaris нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/toggle/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/switch) (a11y); [Material Design](https://m3.material.io/components/switch/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/toggle) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/switch).

**Звʼязок із принципами.** немає прямого принципу в базі.
