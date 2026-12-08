# Стан і зворотний звʼязок

_Як інтерфейс каже, що відбувається. Патерни з [The Component Gallery](https://component.gallery/) (Iain Bean): визначення, назви в дизайн-системах, приклади з гайдлайнами. Категорія «патерн», без рівня A/B/C. Формат — `templates/pattern.md`. «Правило» — висновок упорядника з визначення, статті й прикладів, не цитата; де воно спирається не на сторінку джерела, сказано в «Застереженні»._

### Alert — сповіщення (alert)

- **id:** pat-fb-001
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Alert](https://component.gallery/components/alert), [Atlassian Design System: Banner](https://atlassian.design/components/banner/examples), [Polaris: Banner](https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/banner), [Fluent UI: MessageBar](https://developer.microsoft.com/en-us/fluentui#/controls/web/messagebar)

**Правило.** Сповіщення — для важливої зміни, яку не можна пропустити; якщо його можна пропустити, це не alert.

**Що це.** Помітний спосіб повідомити людину про важливу зміну.

**Назви в системах.** Прикладів: 108, систем: 77. Найчастіші назви: Alert (30), Banner (16), Notification (8), Message (5), Callout (4), Inline message (3). Також кажуть: Notification, Feedback, Message, Banner, Callout.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/banner/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/banner) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/messagebar) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/messaging/inline-notice) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/alert).

**Звʼязок із принципами.** writing-003.

### Toast — тост

- **id:** pat-fb-002
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Toast](https://component.gallery/components/toast), [Material Design: Snackbar](https://m3.material.io/components/snackbar/overview), [Cauldron: Toast](https://cauldron.dequelabs.com/components/Toast), [Workday Canvas Design System: Toast](https://canvas.workday.com/components/popups/toast)

**Правило.** Тост — сповіщення в шарі над контентом, схоже на push; не кладіть у нього те, що людина мусить прочитати чи зробити.

**Що це.** Вид сповіщення, що зʼявляється шаром над контентом і нагадує системне push-сповіщення.

**Назви в системах.** Прикладів: 41, систем: 36. Найчастіші назви: Toast (28), Snackbar (5), Floating notification (1), Toaster (1), Notification (1), Message Toast (1). Також кажуть: Snackbar.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Друга половина правила — поширена практика, не з цієї сторінки; звірити з прикладами (Atlassian, Polaris).

**Приклади з гайдлайнами.** [Material Design](https://m3.material.io/components/snackbar/overview) (a11y); [Cauldron](https://cauldron.dequelabs.com/components/Toast) (a11y); [Workday Canvas Design System](https://canvas.workday.com/components/popups/toast) (a11y); [Visa Product Design System](https://design.visa.com/components/flag/) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/sonner).

**Звʼязок із принципами.** mo-003.

### Spinner — спінер

- **id:** pat-fb-003
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Spinner](https://component.gallery/components/spinner), [Atlassian Design System: Spinner](https://atlassian.design/components/spinner/examples), [Polaris: Spinner](https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/spinner), [Fluent UI: Spinner](https://developer.microsoft.com/en-us/fluentui#/controls/web/spinner)

**Правило.** Спінер каже «зачекай» без оцінки часу; якщо час відомий чи процес довгий — показуйте прогрес.

**Що це.** Індикатор, що процес іде у фоні, а інтерфейс ще не готовий до взаємодії.

**Назви в системах.** Прикладів: 66, систем: 58. Найчастіші назви: Spinner (33), Loader (11), Loading (4), Spin (1), Inline loading (1), LoaderOverlay (1). Також кажуть: Loader, Loading.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Друга половина правила — моє узагальнення різниці між цим записом і записом «Смуга прогресу».

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/spinner/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/feedback-and-status-indicators/spinner) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/spinner) (a11y); [Paste](https://paste.twilio.design/components/spinner) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Skeleton — скелетон

- **id:** pat-fb-004
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Skeleton](https://component.gallery/components/skeleton), [Fluent UI: Shimmer](https://developer.microsoft.com/en-us/fluentui#/controls/web/shimmer), [Paste: Skeleton loader](https://paste.twilio.design/components/skeleton-loader), [Workday Canvas Design System: Skeleton](https://canvas.workday.com/components/indicators/skeleton)

**Правило.** Скелетон повторює форму майбутнього контенту, щоб розкладка не стрибнула, коли дані прийдуть.

**Що це.** Тимчасова розкладка з сірих блоків на місці контенту, що ще вантажиться.

**Назви в системах.** Прикладів: 30, систем: 30. Найчастіші назви: Skeleton (25), Skeleton loader (3), SkeletonLoader (1), Shimmer (1). Також кажуть: Skeleton loader.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/shimmer) (a11y); [Paste](https://paste.twilio.design/components/skeleton-loader) (a11y); [Workday Canvas Design System](https://canvas.workday.com/components/indicators/skeleton) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/958d23-skeletonloader) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/skeleton).

**Звʼязок із принципами.** layout-007, mo-002.

### Progress bar — смуга прогресу

- **id:** pat-fb-005
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Progress bar](https://component.gallery/components/progress-bar), [Atlassian Design System: Progress bar](https://atlassian.design/components/progress-bar/examples), [Fluent UI: ProgressIndicator](https://developer.microsoft.com/en-us/fluentui#/controls/web/progressindicator), [Cauldron: ProgressBar](https://cauldron.dequelabs.com/components/ProgressBar)

**Правило.** Смуга прогресу — для довгої задачі з безперервно відомим відсотком виконання.

**Що це.** Горизонтальна смуга з поточним відсотком виконання довгої задачі, що оновлюється безперервно, а не кроками.

**Назви в системах.** Прикладів: 40, систем: 38. Найчастіші назви: Progress bar (16), Progress (11), Progress Bar (5), Linear progress (2), ProgressBar (1), Progress loader (1). Також кажуть: Progress.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/progress-bar/examples) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/progressindicator) (a11y); [Cauldron](https://cauldron.dequelabs.com/components/ProgressBar) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/159293-progressbar) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/progress).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Progress indicator — індикатор кроків

- **id:** pat-fb-006
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Progress indicator](https://component.gallery/components/progress-indicator), [Atlassian Design System: Progress indicator](https://atlassian.design/components/progress-indicator/examples), [W3C design system: Progress indicator](https://design-system.w3.org/styles/forms.html#progress-indicators), [Cauldron: Stepper](https://cauldron.dequelabs.com/components/Stepper)

**Правило.** Індикатор кроків показує, де людина в послідовності окремих кроків і скільки лишилось.

**Що це.** Показ прогресу людини через послідовність окремих кроків.

**Назви в системах.** Прикладів: 38, систем: 34. Найчастіші назви: Stepper (9), Progress indicator (5), Steps (3), Timeline (3), Progress stepper (3), Progress tracker (2). Також кажуть: Progress tracker, Stepper, Steps, Timeline, Meter.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Тут найбільше розбіжностей у назвах: Stepper, Steps, Timeline, Progress tracker, навіть Meter. У нашій базі «Stepper» — числовий лічильник (запис «Степер»).

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/progress-indicator/examples) (a11y); [W3C design system](https://design-system.w3.org/styles/forms.html#progress-indicators) (a11y); [Cauldron](https://cauldron.dequelabs.com/components/Stepper) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/025813-stepper) (a11y).

**Звʼязок із принципами.** nav-002.

### Empty state — порожній стан

- **id:** pat-fb-007
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Empty state](https://component.gallery/components/empty-state), [Atlassian Design System: Empty state](https://atlassian.design/components/empty-state/examples)

**Правило.** Порожній стан пояснює, чому тут нічого нема, і пропонує наступну дію.

**Що це.** Повідомлення, що в поточному виді немає даних; часто з альтернативною дією (наприклад, змінити запит).

**Назви в системах.** Прикладів: 16, систем: 16. Найчастіші назви: Empty state (7), Empty State (5), Empty (1), Non-ideal state (1), Empty prompt (1), Blankslate (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/empty-state/examples) (a11y).

**Звʼязок із принципами.** writing-007.
