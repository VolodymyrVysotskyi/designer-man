# Шари поверх контенту

_Що зʼявляється над сторінкою. Патерни з [The Component Gallery](https://component.gallery/) (Iain Bean): визначення, назви в дизайн-системах, приклади з гайдлайнами. Категорія «патерн», без рівня A/B/C. Формат — `templates/pattern.md`. «Правило» — висновок упорядника з визначення, статті й прикладів, не цитата; де воно спирається не на сторінку джерела, сказано в «Застереженні»._

### Modal — модальне вікно

- **id:** pat-ov-001
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Modal](https://component.gallery/components/modal), [Atlassian Design System: Modal dialog](https://atlassian.design/components/modal-dialog/examples), [Polaris: Modal](https://shopify.dev/docs/api/app-home/web-components/overlays/modal), [Material Design: Dialog](https://m3.material.io/components/dialogs/overview)

**Правило.** Модальне вікно блокує решту інтерфейсу, доки людина не відповість; беріть його, лише коли без відповіді далі не можна.

**Що це.** Шар поверх контенту, що вимагає взаємодії, перш ніж повернутись до того, що під ним.

**Назви в системах.** Прикладів: 82, систем: 66. Найчастіші назви: Modal (42), Dialog (25), Alert Dialog (4), Modal dialog (1), Alert (1), Confirm Dialog (1). Також кажуть: Dialog, Popup, Modal window.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/modal-dialog/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/overlays/modal) (a11y); [Material Design](https://m3.material.io/components/dialogs/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/dialog) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/alert-dialog).

**Звʼязок із принципами.** writing-008.

### Drawer — висувна панель

- **id:** pat-ov-002
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Drawer](https://component.gallery/components/drawer), [Atlassian Design System: Drawer](https://atlassian.design/components/drawer/examples), [Material Design: Side sheet](https://m3.material.io/components/side-sheets/guidelines), [Cauldron: BottomSheet](https://cauldron.dequelabs.com/components/BottomSheet)

**Правило.** Висувна панель тримає контекст сторінки видимим: її беруть для допоміжних задач, а не для головного потоку.

**Що це.** Панель, що висувається з краю екрана.

**Назви в системах.** Прикладів: 38, систем: 33. Найчастіші назви: Drawer (24), Panel (2), Flyout (2), BottomSheet (1), Bottom sheet (1), Side sheet (1). Також кажуть: Tray, Flyout, Sheet.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Правило — моє узагальнення; у джерелі лише визначення. Нижня панель (bottom sheet) на мобільному — та сама родина.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/drawer/examples) (a11y); [Material Design](https://m3.material.io/components/side-sheets/guidelines) (a11y); [Cauldron](https://cauldron.dequelabs.com/components/BottomSheet) (a11y); [Workday Canvas Design System](https://canvas.workday.com/components/containers/side-panel) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/drawer).

**Звʼязок із принципами.** mobile-002.

### Popover — поповер

- **id:** pat-ov-003
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** ні
- **джерела:** [component.gallery: Popover](https://component.gallery/components/popover), [Polaris: Popover](https://shopify.dev/docs/api/app-home/web-components/overlays/popover), [Paste: Popover](https://paste.twilio.design/components/popover), [Cauldron: Popover](https://cauldron.dequelabs.com/components/Popover)

**Правило.** Поповер відкривається кліком і може містити інтерактив; тримайте в ньому лише некритичне і закривайте його через Esc, кнопку і клік поза ним.

**Що це.** Шар, що спливає від елемента-тригера над іншим контентом; на відміну від тултіпа, відкривається кліком і може мати інтерактивні елементи.

**Назви в системах.** Прикладів: 50, систем: 48. Найчастіші назви: Popover (46), Popout (2), Popconfirm (1), Hovercard (1).

**Анатомія і поведінка.** Тригер — окрема кнопка, що робить лише це: якщо повісити поповер на посилання, на дотику спрацюють обидві дії. Поповер зʼявляється зверху, знизу чи збоку від тригера, часто з трикутником. Вміст короткий, щоб не обрізався на малому екрані.

**Доступність.** На тригері `aria-expanded`, `aria-controls`, `aria-haspopup` (зазвичай `dialog` чи `menu`, збігається з роллю поповера); тригер без тексту має назву. Закритий поповер прихований від допоміжних технологій (`hidden`, `inert`, `display: none`). Enter і Space відкривають, Esc закриває і повертає фокус на тригер. Модальний діалог потребує пастки фокуса, немодальний — ні.

**Застереження.** Застаріло: стаття називає Popover API (`popover`, `popovertarget`) експериментальним і «лише в Chromium». На 2026 рік він підтримується всіма основними рушіями — звірити на MDN перед використанням у principles. Також у статті описка: у відкритому стані `aria-expanded` має бути `true`, а не `false`.

**Звірка.** Виправлення до джерела записані з памʼяті (ARIA APG, підтримка в браузерах) без відкриття першоджерела: w3.org і MDN не в мережевому доступі цієї сесії. Рутина має звірити.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/overlays/popover) (a11y); [Paste](https://paste.twilio.design/components/popover) (a11y); [Cauldron](https://cauldron.dequelabs.com/components/Popover) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/32d29c-popover) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/popover).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Tooltip — тултіп

- **id:** pat-ov-004
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Tooltip](https://component.gallery/components/tooltip), [Atlassian Design System: Tooltip](https://atlassian.design/components/tooltip/examples), [Polaris: Tooltip](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/tooltip), [Material Design: Tooltip](https://m3.material.io/components/tooltips/overview)

**Правило.** Тултіп — коротке пояснення без інтерактиву; якщо всередині посилання чи кнопка, це поповер.

**Що це.** Показ опису чи додаткової інформації про елемент, зазвичай при наведенні, інколи при кліку чи дотику.

**Назви в системах.** Прикладів: 74, систем: 66. Найчастіші назви: Tooltip (63), Toggletip (2), Tool tip (1), TooltipTabstop (1), Hover Card (1), Toggle tip (1). Також кажуть: Toggletip.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** На дотикових екранах наведення нема, тож тултіп має відкриватися й фокусом чи дотиком (toggletip). Друга половина правила спирається на різницю, яку джерело дає в записі «Поповер».

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/tooltip/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/typography-and-content/tooltip) (a11y); [Material Design](https://m3.material.io/components/tooltips/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/callout) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/hover-card).

**Звʼязок із принципами.** mobile-007.
