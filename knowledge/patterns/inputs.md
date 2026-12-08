# Поля й форми

_Як людина вводить і вибирає значення. Патерни з [The Component Gallery](https://component.gallery/) (Iain Bean): визначення, назви в дизайн-системах, приклади з гайдлайнами. Категорія «патерн», без рівня A/B/C. Формат — `templates/pattern.md`. «Правило» — висновок упорядника з визначення, статті й прикладів, не цитата; де воно спирається не на сторінку джерела, сказано в «Застереженні»._

### Form — форма

- **id:** pat-in-001
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Form](https://component.gallery/components/form), [Atlassian Design System: Form](https://atlassian.design/components/form/examples), [eBay MIND Patterns: Form](https://ebay.gitbook.io/mindpatterns/structure/form), [Carbon Design System: Form](https://carbondesignsystem.com/components/form/usage/)

**Правило.** Форма — це група полів, що разом надсилаються; її межі мають бути видні і в розмітці, і на екрані.

**Що це.** Група елементів введення, через які людина надсилає дані на сервер.

**Назви в системах.** Прикладів: 21, систем: 21. Найчастіші назви: Form (20), Example form (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/form/examples) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/structure/form) (a11y); [Carbon Design System](https://carbondesignsystem.com/components/form/usage/); [shadcn/ui](https://ui.shadcn.com/docs/components/form).

**Звʼязок із принципами.** writing-009, mobile-009, mobile-006.

### Fieldset — група полів (fieldset)

- **id:** pat-in-002
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Fieldset](https://component.gallery/components/fieldset), [Polaris: Choice list](https://shopify.dev/docs/api/app-home/web-components/forms/choice-list), [Fluent UI: ChoiceGroup](https://developer.microsoft.com/en-us/fluentui#/controls/web/choicegroup), [ONS Design System: Fieldset](https://ons-design-system.netlify.app/components/fieldset/)

**Правило.** Повʼязані поля обгортаються в `fieldset` з `legend`, щоб питання групи було чути разом з кожним полем.

**Що це.** Обгортка для повʼязаних полів форми.

**Назви в системах.** Прикладів: 32, систем: 29. Найчастіші назви: Fieldset (14), Form group (2), Input group (2), GroupBox (1), Field set (1), Form fieldset (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/choice-list) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/choicegroup) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/fieldset/) (a11y); [Helsinki Design System](https://hds.hel.fi/components/selection-group) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Label — підпис поля

- **id:** pat-in-003
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Label](https://component.gallery/components/label), [Fluent UI: Label](https://developer.microsoft.com/en-us/fluentui#/controls/web/label), [ONS Design System: Label](https://ons-design-system.netlify.app/components/label/), [Spectrum: Field label](https://spectrum.adobe.com/page/field-label/)

**Правило.** Кожне поле має видимий підпис, привʼязаний до нього в розмітці; плейсхолдер підписом не є.

**Що це.** Текстовий підпис поля форми.

**Назви в системах.** Прикладів: 15, систем: 15. Найчастіші назви: Label (11), Form label (2), Field Label (1), Field label (1). Також кажуть: Form label.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** «Плейсхолдер не підпис» — не зі сторінки джерела, а з writing-009.

**Приклади з гайдлайнами.** [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/label) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/label/) (a11y); [Spectrum](https://spectrum.adobe.com/page/field-label/); [shadcn/ui](https://ui.shadcn.com/docs/components/label).

**Звʼязок із принципами.** writing-009.

### Text input — текстове поле

- **id:** pat-in-004
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Text input](https://component.gallery/components/text-input), [Atlassian Design System: Text field](https://atlassian.design/components/textfield/examples), [Polaris: Text field](https://shopify.dev/docs/api/app-home/web-components/forms/text-field), [Material Design: Text field](https://m3.material.io/components/text-fields/overview)

**Правило.** Однорядкове поле — для короткої відповіді; ширина поля підказує очікувану довжину.

**Що це.** Елемент форми, що приймає один рядок тексту.

**Назви в системах.** Прикладів: 72, систем: 72. Найчастіші назви: Input (26), Text input (18), Text field (6), Text Input (4), Input field (4), TextField (3).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Друга половина правила (ширина як підказка довжини) — практика GOV.UK, не з цієї сторінки; див. приклад GOV.UK нижче, якщо він є.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/textfield/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/text-field) (a11y); [Material Design](https://m3.material.io/components/text-fields/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/textfield) (a11y).

**Звʼязок із принципами.** mobile-009, mobile-006.

### Textarea — багаторядкове поле

- **id:** pat-in-005
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Textarea](https://component.gallery/components/textarea), [Atlassian Design System: Text area](https://atlassian.design/components/textarea/examples), [Polaris: Text area](https://shopify.dev/docs/api/app-home/web-components/forms/text-area), [ONS Design System: Textarea](https://ons-design-system.netlify.app/components/textarea/)

**Правило.** Багаторядкове поле — коли відповідь довша за рядок; висота поля показує, скільки тексту чекаємо.

**Що це.** Елемент форми для редагування тексту в кілька рядків.

**Назви в системах.** Прикладів: 52, систем: 52. Найчастіші назви: Textarea (37), Text area (7), Text Area (4), TextArea (3), Textarea Wrapper (1). Також кажуть: Textbox, Text box.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/textarea/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/text-area) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/textarea/) (a11y); [Workday Canvas Design System](https://canvas.workday.com/components/inputs/text-area) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/textarea).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Select — випадний список (select)

- **id:** pat-in-006
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Select](https://component.gallery/components/select), [Atlassian Design System: Select](https://atlassian.design/components/select/examples), [Polaris: Select](https://shopify.dev/docs/api/app-home/web-components/forms/select), [eBay MIND Patterns: Select](https://ebay.gitbook.io/mindpatterns/input/select)

**Правило.** Select — для вибору одного значення з готового списку; для дій беріть меню, для пошуку серед багатьох — combobox.

**Що це.** Поле, що згорнутим показує вибране значення, а розгорнутим — прокручуваний список варіантів.

**Назви в системах.** Прикладів: 82, систем: 72. Найчастіші назви: Select (56), Dropdown (9), Tree select (1), HTML select (1), Select (Native) (1), Select list (1). Також кажуть: Dropdown, Select input.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/select/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/select) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/input/select) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/select/) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/select).

**Звʼязок із принципами.** mobile-003.

### Combobox — комбобокс (автодоповнення)

- **id:** pat-in-007
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Combobox](https://component.gallery/components/combobox), [Fluent UI: ComboBox](https://developer.microsoft.com/en-us/fluentui#/controls/web/combobox), [eBay MIND Patterns: Combobox](https://ebay.gitbook.io/mindpatterns/input/combobox), [Paste: Combobox](https://paste.twilio.design/components/combobox)

**Правило.** Комбобокс — select із полем для фільтра: беріть його, коли варіантів забагато, щоб гортати.

**Що це.** Поле, що поводиться як select, але дає ввести текст, щоб відфільтрувати варіанти.

**Назви в системах.** Прикладів: 37, систем: 35. Найчастіші назви: Combobox (18), Autosuggest (4), Autocomplete (4), Combo box (3), Auto complete (1), Typeahead (1). Також кажуть: Autocomplete, Autosuggest.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/combobox) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/input/combobox) (a11y); [Paste](https://paste.twilio.design/components/combobox) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/autosuggest/) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/combobox).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Checkbox — чекбокс

- **id:** pat-in-008
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Checkbox](https://component.gallery/components/checkbox), [Atlassian Design System: Checkbox](https://atlassian.design/components/checkbox/examples), [Polaris: Checkbox](https://shopify.dev/docs/api/app-home/web-components/forms/checkbox), [Material Design: Checkbox](https://m3.material.io/components/checkbox/overview)

**Правило.** Чекбокс — для незалежних «так / ні» і для вибору кількох варіантів зі списку.

**Що це.** Елемент для вибору з наперед заданих варіантів: одного незалежного або кількох з набору.

**Назви в системах.** Прикладів: 84, систем: 80. Найчастіші назви: Checkbox (69), Checkboxes (9), Checkbox card (1), Checkbox Card (1), CheckBox (1), Checkbox Button (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/checkbox/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/checkbox) (a11y); [Material Design](https://m3.material.io/components/checkbox/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/checkbox) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/checkbox).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Radio button — радіокнопки

- **id:** pat-in-009
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Radio button](https://component.gallery/components/radio-button), [Atlassian Design System: Radio](https://atlassian.design/components/radio/examples), [Material Design: Radio button](https://m3.material.io/components/radio-button/overview), [eBay MIND Patterns: Radio](https://ebay.gitbook.io/mindpatterns/input/radio)

**Правило.** Радіокнопки — для одного вибору з кількох видимих варіантів; усі варіанти видно без кліку.

**Що це.** Дає вибрати один варіант зі списку наперед заданих.

**Назви в системах.** Прикладів: 85, систем: 79. Найчастіші назви: Radio (33), Radio button (15), Radio Button (5), Radios (5), Radio Group (4), Radio group (4). Також кажуть: Radio, Radio group.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/radio/examples) (a11y); [Material Design](https://m3.material.io/components/radio-button/overview) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/input/radio) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/radios/) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/radio-group).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Slider — повзунок

- **id:** pat-in-010
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Slider](https://component.gallery/components/slider), [Atlassian Design System: Range](https://atlassian.design/components/range/examples), [Material Design: Slider](https://m3.material.io/components/sliders/overview), [Fluent UI: Slider](https://developer.microsoft.com/en-us/fluentui#/controls/web/slider)

**Правило.** Повзунок — для значення в діапазоні, де точність менш важлива за відчуття; точне число дайте ввести полем.

**Що це.** Елемент для вибору значення в заданому діапазоні.

**Назви в системах.** Прикладів: 38, систем: 37. Найчастіші назви: Slider (23), Range (5), Range Input (2), RangeInput (2), Range slider (2), Range Slider (1). Також кажуть: Range input.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Друга половина правила (поле для точного числа) — практика, не з джерела.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/range/examples) (a11y); [Material Design](https://m3.material.io/components/sliders/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/slider) (a11y); [Visa Product Design System](https://design.visa.com/components/slider/) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/slider).

**Звʼязок із принципами.** mobile-007.

### Stepper — степер (лічильник)

- **id:** pat-in-011
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Stepper](https://component.gallery/components/stepper), [Polaris: Number field](https://shopify.dev/docs/api/app-home/web-components/forms/number-field), [Fluent UI: SpinButton](https://developer.microsoft.com/en-us/fluentui#/controls/web/spinbutton), [Elisa Design System: Quantity](https://designsystem.elisa.fi/9b207b2c3/p/05b495-quantity)

**Правило.** Степер — для невеликих цілих змін числа кнопками −/+, з полем, куди число можна ввести.

**Що це.** Елемент для зміни числа кнопками зменшити / збільшити.

**Назви в системах.** Прикладів: 20, систем: 19. Найчастіші назви: Stepper (6), Number input (4), Quantity (2), Number field (2), Nudger (1), Numeric input (1). Також кажуть: Nudger, Quantity, Counter.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** На component.gallery «Stepper» — це числовий лічильник; у частини систем (Material) «stepper» — індикатор кроків. Не плутайте: індикатор кроків — запис «Індикатор кроків».

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/number-field) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/spinbutton) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/05b495-quantity) (a11y); [Carbon Design System](https://carbondesignsystem.com/components/number-input/usage/).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Date input — поле дати

- **id:** pat-in-012
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Date input](https://component.gallery/components/date-input), [Polaris: Date field](https://shopify.dev/docs/api/app-home/web-components/forms/date-field), [Helsinki Design System: Date input](https://hds.hel.fi/components/date-input), [GOV.UK Design System: Date input](https://design-system.service.gov.uk/components/date-input/)

**Правило.** Відому дату (народження, документа) зручніше ввести полями день / місяць / рік, ніж шукати в календарі.

**Що це.** Введення дати, часто розбите на окремі поля для дня, місяця й року.

**Назви в системах.** Прикладів: 18, систем: 16. Найчастіші назви: Date input (9), Date (1), Datetime Local (1), DateField (1), DateInput (1), Input: Date (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Застосування до «відомих дат» — практика GOV.UK, не з цієї сторінки.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/date-field) (a11y); [Helsinki Design System](https://hds.hel.fi/components/date-input) (a11y); [GOV.UK Design System](https://design-system.service.gov.uk/components/date-input/).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Datepicker — календар (datepicker)

- **id:** pat-in-013
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Datepicker](https://component.gallery/components/datepicker), [Atlassian Design System: Date time picker](https://atlassian.design/components/datetime-picker/examples), [Polaris: Date picker](https://shopify.dev/docs/api/app-home/web-components/forms/date-picker), [Material Design: Date picker](https://m3.material.io/components/date-pickers/overview)

**Правило.** Календар — для дат поруч із сьогоднішньою, де важливий день тижня; для далеких дат він повільніший за поле.

**Що це.** Візуальний вибір дати через вигляд календаря.

**Назви в системах.** Прикладів: 44, систем: 36. Найчастіші назви: Date picker (12), Datepicker (10), Calendar (5), Date Picker (2), DatePicker (2), Date time picker (1). Також кажуть: Calendar, Datetime picker.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Межі застосування — практика, не з джерела.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlassian.design/components/datetime-picker/examples) (a11y); [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/date-picker) (a11y); [Material Design](https://m3.material.io/components/date-pickers/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/datepicker) (a11y); [shadcn/ui](https://ui.shadcn.com/docs/components/calendar).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Color picker — вибір кольору

- **id:** pat-in-014
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Color picker](https://component.gallery/components/color-picker), [Polaris: Color field](https://shopify.dev/docs/api/app-home/web-components/forms/color-field), [Fluent UI: ColorPicker](https://developer.microsoft.com/en-us/fluentui#/controls/web/colorpicker), [Workday Canvas Design System: Color Input](https://canvas.workday.com/components/inputs/color-input)

**Правило.** Вибір кольору показує і зразок, і значення, яке можна ввести текстом.

**Що це.** Поле для вибору кольору.

**Назви в системах.** Прикладів: 18, систем: 13. Найчастіші назви: Color picker (5), Color Picker (2), Color (1), Color palette picker (1), ColorPicker (1), SwatchColorPicker (1).

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Правило — моє узагальнення прикладів, не текст джерела.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/color-field) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/colorpicker) (a11y); [Workday Canvas Design System](https://canvas.workday.com/components/inputs/color-input) (a11y); [Visa Product Design System](https://design.visa.com/components/color-selector/) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.

### File upload — завантаження файлу

- **id:** pat-in-015
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: File upload](https://component.gallery/components/file-upload), [Polaris: Drop zone](https://shopify.dev/docs/api/app-home/web-components/forms/drop-zone), [ONS Design System: Upload](https://ons-design-system.netlify.app/components/upload/), [W3C design system: File input](https://design-system.w3.org/styles/forms.html#file-input)

**Правило.** Завантаження файлу працює і кнопкою, і перетягуванням; перетягування — лише додаток.

**Що це.** Поле, через яке людина завантажує файл зі свого пристрою.

**Назви в системах.** Прикладів: 32, систем: 28. Найчастіші назви: Upload (3), File Uploader (3), File input (3), File upload (3), File picker (3), File Upload (2). Також кажуть: File input, File uploader, Dropzone.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Правило — узагальнення, не текст джерела; див. mobile-007 (у жестів є видима альтернатива).

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/drop-zone) (a11y); [ONS Design System](https://ons-design-system.netlify.app/components/upload/) (a11y); [W3C design system](https://design-system.w3.org/styles/forms.html#file-input) (a11y); [Elisa Design System](https://designsystem.elisa.fi/9b207b2c3/p/530d48-fileupload) (a11y).

**Звʼязок із принципами.** mobile-007.

### Search input — поле пошуку

- **id:** pat-in-016
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Search input](https://component.gallery/components/search-input), [Polaris: Search field](https://shopify.dev/docs/api/app-home/web-components/forms/search-field), [Material Design: Search](https://m3.material.io/components/search/overview), [Fluent UI: SearchBox](https://developer.microsoft.com/en-us/fluentui#/controls/web/searchbox)

**Правило.** Пошук — видиме поле, а не лише іконка, коли пошук — головний спосіб знайти контент.

**Що це.** Поле, куди людина вводить запит, щоб знайти контент.

**Назви в системах.** Прикладів: 30, систем: 27. Найчастіші назви: Search (10), Search input (5), SearchField (2), Search bar (2), Search Input (2), Search field (2). Також кажуть: Search.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Приклади з гайдлайнами.** [Polaris](https://shopify.dev/docs/api/app-home/web-components/forms/search-field) (a11y); [Material Design](https://m3.material.io/components/search/overview) (a11y); [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/searchbox) (a11y); [Helsinki Design System](https://hds.hel.fi/components/search-input) (a11y).

**Звʼязок із принципами.** nav-007.

### Rating — рейтинг

- **id:** pat-in-017
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Rating](https://component.gallery/components/rating), [Fluent UI: Rating](https://developer.microsoft.com/en-us/fluentui#/controls/web/rating), [eBay MIND Patterns: Star rating](https://ebay.gitbook.io/mindpatterns/input/star-rating), [Spectrum: Rating](https://spectrum.adobe.com/page/rating/)

**Правило.** Рейтинг має два режими — показати й поставити; показаний рейтинг дублюйте текстом «4,2 / 5».

**Що це.** Показ чи встановлення оцінки (зазвичай зірками) для товару чи іншої сутності.

**Назви в системах.** Прикладів: 19, систем: 18. Найчастіші назви: Rating (11), Star rating (2), Rate (1), Ratings (1), Morningstar ESG Risk Rating (1), Morningstar Rating (1).

**Анатомія і поведінка.** Неінтерактивний: одна оцінка чи середня. Інтерактивний: людина ставить свою. Буває, що потрібні обидва.

**Доступність.** Показаний рейтинг потребує текстового відповідника (alt, прихований текст, `aria-label`), а дробові зірки краще підписати й видимо. Встановлення — це група радіокнопок 0–5: Tab заходить і виходить, стрілки змінюють оцінку на одну зірку.

**Приклади з гайдлайнами.** [Fluent UI](https://developer.microsoft.com/en-us/fluentui#/controls/web/rating) (a11y); [eBay MIND Patterns](https://ebay.gitbook.io/mindpatterns/input/star-rating) (a11y); [Spectrum](https://spectrum.adobe.com/page/rating/).

**Звʼязок із принципами.** немає прямого принципу в базі.

### Rich text editor — редактор форматованого тексту

- **id:** pat-in-018
- **категорія:** патерн
- **статус:** active
- **додано / перевірено:** 2026-12-08 / 2026-12-08
- **звірено:** так
- **джерела:** [component.gallery: Rich text editor](https://component.gallery/components/rich-text-editor), [Atlassian Design System: Editor](https://atlaskit.atlassian.com/packages/editor/editor-core)

**Правило.** Редактор форматованого тексту — один з найскладніших компонентів; не будуйте свій, якщо можна взяти перевірений.

**Що це.** Інтерфейс для редагування тексту з форматуванням (жирний, заголовки, списки), зазвичай у режимі WYSIWYG.

**Назви в системах.** Прикладів: 5, систем: 5. Найчастіші назви: Editor (2), Markdown editor (1), WYSIWYG (1), Rich Text Editor (1). Також кажуть: RTE, wysiwyg editor.

**Анатомія і поведінка.** Стаття переважно історична: від розмітки на зразок TeX до WYSIWYG-редакторів WordStar, Word, MacWrite і Bravo (Xerox PARC), далі — редактори для вебу. Практичних порад з побудови в прочитаній частині мало.

**Доступність.** Сторінка component.gallery для цього компонента не має статті, лише визначення і приклади. Вимоги беріть з прикладів з позначкою «a11y» нижче.

**Застереження.** Друга половина правила («бери перевірений») — мій висновок зі слів статті про складність, не пряма порада джерела.

**Приклади з гайдлайнами.** [Atlassian Design System](https://atlaskit.atlassian.com/packages/editor/editor-core) (a11y).

**Звʼязок із принципами.** немає прямого принципу в базі.
