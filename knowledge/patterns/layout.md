# Каркас, медіа і службове

_Розкладка, медіа й допоміжні елементи. Патерни з [The Component Gallery](https://component.gallery/) (Iain Bean): визначення, назви в дизайн-системах, приклади з гайдлайнами. Категорія «патерн», без рівня A/B/C. Формат — `templates/pattern.md`. «Правило» — висновок упорядника з визначення, статті й прикладів, не цитата; де воно спирається не на сторінку джерела, сказано в «Застереженні»._

### Stack — стек (відступи)

- **id:** pat-lay-001
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Stack](https://component.gallery/components/stack), [Polaris: Stack](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/stack), [Fluent UI: Stack](https://developer.microsoft.com/en-us/fluentui#/controls/web/stack)

**Правило.** Відступи між сусідніми блоками задає обгортка-стек, а не кожен блок собі.

**Що це.** Обгортка, що додає однаковий відступ між компонентами.

**Назви в системах.** Прикладів: 10, систем: 10. Найчастіші назви: Stack (10).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/stack) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/stack) (a11y).

**Звʼязок із принципами.** layout-001, layout-002.

### Separator — роздільник

- **id:** pat-lay-002
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Separator](https://component.gallery/components/separator), [Polaris: Divider](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/divider), [Material Design: Divider](https://m3.material.io/components/divider/overview), [Fluent UI: Separator](https://developer.microsoft.com/en-us/fluentui#/controls/web/separator)

**Правило.** Роздільник — останній засіб: спершу групуйте відступом.

**Що це.** Розділення двох елементів, зазвичай горизонтальна лінія.

**Назви в системах.** Прикладів: 34, систем: 34. Найчастіші назви: Divider (19), Separator (9), Divider/Rule (1), Line (1), Horizontal rule (1), HR (1). Також кажуть: Divider, Horizonal rule, Vertical rule.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Правило — висновок з принципу близькості (гештальт), не текст цієї сторінки.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/divider) (a11y); [Material Design](https://m3.material.io/components/divider/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/separator) (a11y); [Paste](https://paste.twilio.design/components/separator) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/separator).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Hero — героїчний блок (hero)

- **id:** pat-lay-003
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Hero](https://component.gallery/components/hero), [ONS Design System: Hero](https://ons-design-system.netlify.app/components/hero/), [W3C design system: Hero](https://design-system.w3.org/components/hero.html), [Elisa Design System: Hero](https://designsystem.elisa.fi/9b207b2c3/p/2044c3-hero)

**Правило.** Hero займає перший екран, тож у ньому має бути головне повідомлення, а не лише картинка.

**Що це.** Великий банер на початку сторінки, часто з зображенням на всю ширину.

**Назви в системах.** Прикладів: 9, систем: 9. Найчастіші назви: Hero (6), Hero Area (1), Jumbotron (1), Masthead (1). Також кажуть: Jumbotron, Banner.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Правило — моє узагальнення; в портфоліо власника hero як шаблон «header / hero / сітка робіт» — у списку «не беремо» (`references/README.md`).

**Приклади з гайдлайнами.** [ONS Design System](https://ons-design-system.netlify.app/components/hero/) (a11y); [W3C design system](https://design-system.w3.org/components/hero.html) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/2044c3-hero) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Image — зображення

- **id:** pat-lay-004
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Image](https://component.gallery/components/image), [Polaris: Image](https://shopify.dev/docs/api/app-home/web-components/media-and-visuals/image), [Fluent UI: Image](https://developer.microsoft.com/en-us/fluentui#/controls/web/image), [eBay MIND Patterns: Image](https://ebay.gitbook.io/mindpatterns/structure/image)

**Правило.** Кожне зображення має текстовий відповідник за змістом або порожній `alt`, якщо воно декоративне.

**Що це.** Елемент для вбудовування зображень.

**Назви в системах.** Прикладів: 29, систем: 26. Найчастіші назви: Image (23), Picture (2), Img (2), Thumbnail (1), Figure (1). Також кажуть: Picture.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Правило — загальна вимога WCAG 1.1.1, не текст цієї сторінки.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/media-and-visuals/image) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/image) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/structure/image) (a11y); [W3C design system](https://design-system.w3.org/components/image.html) (a11y).

**Звʼязок із принципами.** layout-007.

### Video — відео

- **id:** pat-lay-005
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Video](https://component.gallery/components/video), [ONS Design System: Video](https://ons-design-system.netlify.app/components/video/), [W3C design system: Video](https://design-system.w3.org/components/video.html)

**Правило.** Відеоплеєр дає керування відтворенням і не стартує зі звуком сам.

**Що це.** Плеєр для відео, зазвичай з керуванням відтворенням.

**Назви в системах.** Прикладів: 15, систем: 15. Найчастіші назви: Video (10), Video Player (2), Video player (1), Video embed (1), Animated image (1). Також кажуть: Video player.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Друга половина правила — загальна практика (WCAG 1.4.2), не текст цієї сторінки.

**Приклади з гайдлайнами.** [ONS Design System](https://ons-design-system.netlify.app/components/video/) (a11y); [W3C design system](https://design-system.w3.org/components/video.html) (a11y).

**Звʼязок із принципами.** mo-003.

### Visually hidden — візуально прихований текст

- **id:** pat-lay-006
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Visually hidden](https://component.gallery/components/visually-hidden), [Paste: Screen Reader Only](https://paste.twilio.design/components/screen-reader-only), [Cauldron: Offscreen](https://cauldron.dequelabs.com/components/Offscreen)

**Правило.** Візуально прихований текст дає скрінрідеру контекст, якого не видно на екрані (наприклад, «сторінка 3» в пагінації).

**Що це.** Невидимий текст, що дає додатковий контекст людям з допоміжними технологіями.

**Назви в системах.** Прикладів: 11, систем: 11. Найчастіші назви: Visually Hidden (3), Visually hidden (2), Screen Reader Only (2), VisuallyHidden (1), Offscreen (1), ScreenReaderContent (1). Також кажуть: Screenreader only.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Paste](https://paste.twilio.design/components/screen-reader-only) (a11y); [Cauldron](https://cauldron.dequelabs.com/components/Offscreen) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.
