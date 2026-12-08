# Патерни

Конкретні UI-компоненти: що це, як їх називають у різних системах, анатомія, доступність, приклади з гайдлайнами. Категорія «патерн»: **рівня A/B/C немає**. Правила з доказами живуть у `principles/`, тут — довідник, на який вони посилаються. Формат — `templates/pattern.md`.

## Правила
- Один компонент — один запис; файли за групою (навігація, поля, стан…). id — `pat-<група>-NNN`.
- Основне джерело — [The Component Gallery](https://component.gallery/) (Iain Bean, 60 компонентів, 95 систем). Тексти, розмітку й скриншоти не копіюємо: визначення своїми словами, посилання на приклади.
- «Правило» — висновок упорядника. Усе, що не зі сторінки джерела (власна практика, загальне правило доступності, виправлення помилки джерела), позначається в «Застереженні».
- Помилки й застаріле в джерелі не переносимо мовчки: пишемо, що не так, і ставимо `звірено: ні`, доки рутина не звірить з першоджерелом (ARIA APG, MDN, WCAG).
- Правило з патерна, підтверджене стандартом чи дослідженням, переноситься в `principles/` з рівнем A/B; запис патерна посилається на нього.
- Хто читає: скіл `design-build` (крок правил), коли блок містить компонент; `design-review` — щоб звірити назву й поведінку.

## Індекс

| Група | id | Компонент | Приклади |
|---|---|---|---|
| [Навігація](navigation.md) | pat-nav-001 | Navigation — навігація | 62 |
| [Навігація](navigation.md) | pat-nav-002 | Header — шапка | 38 |
| [Навігація](navigation.md) | pat-nav-003 | Footer — підвал | 19 |
| [Навігація](navigation.md) | pat-nav-004 | Breadcrumbs — хлібні крихти | 55 |
| [Навігація](navigation.md) | pat-nav-005 | Pagination — пагінація | 48 |
| [Навігація](navigation.md) | pat-nav-006 | Tabs — вкладки | 80 |
| [Навігація](navigation.md) | pat-nav-007 | Skip link — посилання «перейти до вмісту» | 14 |
| [Навігація](navigation.md) | pat-nav-008 | Link — посилання | 64 |
| [Навігація](navigation.md) | pat-nav-009 | Tree view — дерево | 14 |
| [Дії й перемикачі](actions.md) | pat-act-001 | Button — кнопка | 118 |
| [Дії й перемикачі](actions.md) | pat-act-002 | Button group — група кнопок | 35 |
| [Дії й перемикачі](actions.md) | pat-act-003 | Dropdown menu — випадне меню | 49 |
| [Дії й перемикачі](actions.md) | pat-act-004 | Segmented control — сегментований перемикач | 28 |
| [Дії й перемикачі](actions.md) | pat-act-005 | Toggle — перемикач (switch) | 60 |
| [Поля й форми](inputs.md) | pat-in-001 | Form — форма | 21 |
| [Поля й форми](inputs.md) | pat-in-002 | Fieldset — група полів (fieldset) | 32 |
| [Поля й форми](inputs.md) | pat-in-003 | Label — підпис поля | 15 |
| [Поля й форми](inputs.md) | pat-in-004 | Text input — текстове поле | 72 |
| [Поля й форми](inputs.md) | pat-in-005 | Textarea — багаторядкове поле | 52 |
| [Поля й форми](inputs.md) | pat-in-006 | Select — випадний список (select) | 82 |
| [Поля й форми](inputs.md) | pat-in-007 | Combobox — комбобокс (автодоповнення) | 37 |
| [Поля й форми](inputs.md) | pat-in-008 | Checkbox — чекбокс | 84 |
| [Поля й форми](inputs.md) | pat-in-009 | Radio button — радіокнопки | 85 |
| [Поля й форми](inputs.md) | pat-in-010 | Slider — повзунок | 38 |
| [Поля й форми](inputs.md) | pat-in-011 | Stepper — степер (лічильник) | 20 |
| [Поля й форми](inputs.md) | pat-in-012 | Date input — поле дати | 18 |
| [Поля й форми](inputs.md) | pat-in-013 | Datepicker — календар (datepicker) | 44 |
| [Поля й форми](inputs.md) | pat-in-014 | Color picker — вибір кольору | 18 |
| [Поля й форми](inputs.md) | pat-in-015 | File upload — завантаження файлу | 32 |
| [Поля й форми](inputs.md) | pat-in-016 | Search input — поле пошуку | 30 |
| [Поля й форми](inputs.md) | pat-in-017 | Rating — рейтинг | 19 |
| [Поля й форми](inputs.md) | pat-in-018 | Rich text editor — редактор форматованого тексту | 5 |
| [Стан і зворотний звʼязок](feedback.md) | pat-fb-001 | Alert — сповіщення (alert) | 108 |
| [Стан і зворотний звʼязок](feedback.md) | pat-fb-002 | Toast — тост | 41 |
| [Стан і зворотний звʼязок](feedback.md) | pat-fb-003 | Spinner — спінер | 66 |
| [Стан і зворотний звʼязок](feedback.md) | pat-fb-004 | Skeleton — скелетон | 30 |
| [Стан і зворотний звʼязок](feedback.md) | pat-fb-005 | Progress bar — смуга прогресу | 40 |
| [Стан і зворотний звʼязок](feedback.md) | pat-fb-006 | Progress indicator — індикатор кроків | 38 |
| [Стан і зворотний звʼязок](feedback.md) | pat-fb-007 | Empty state — порожній стан | 16 |
| [Шари поверх контенту](overlays.md) | pat-ov-001 | Modal — модальне вікно | 82 |
| [Шари поверх контенту](overlays.md) | pat-ov-002 | Drawer — висувна панель | 38 |
| [Шари поверх контенту](overlays.md) | pat-ov-003 | Popover — поповер | 50 |
| [Шари поверх контенту](overlays.md) | pat-ov-004 | Tooltip — тултіп | 74 |
| [Контент і дані](content.md) | pat-ct-001 | Card — картка | 77 |
| [Контент і дані](content.md) | pat-ct-002 | Table — таблиця | 73 |
| [Контент і дані](content.md) | pat-ct-003 | List — список | 67 |
| [Контент і дані](content.md) | pat-ct-004 | Badge — бейдж / тег | 123 |
| [Контент і дані](content.md) | pat-ct-005 | Avatar — аватар | 38 |
| [Контент і дані](content.md) | pat-ct-006 | Heading — заголовок | 29 |
| [Контент і дані](content.md) | pat-ct-007 | Quote — цитата | 11 |
| [Контент і дані](content.md) | pat-ct-008 | Icon — іконка | 45 |
| [Контент і дані](content.md) | pat-ct-009 | File — файл | 6 |
| [Контент і дані](content.md) | pat-ct-010 | Accordion — акордеон | 101 |
| [Контент і дані](content.md) | pat-ct-011 | Carousel — карусель | 22 |
| [Каркас, медіа і службове](layout.md) | pat-lay-001 | Stack — стек (відступи) | 10 |
| [Каркас, медіа і службове](layout.md) | pat-lay-002 | Separator — роздільник | 34 |
| [Каркас, медіа і службове](layout.md) | pat-lay-003 | Hero — героїчний блок (hero) | 9 |
| [Каркас, медіа і службове](layout.md) | pat-lay-004 | Image — зображення | 29 |
| [Каркас, медіа і службове](layout.md) | pat-lay-005 | Video — відео | 15 |
| [Каркас, медіа і службове](layout.md) | pat-lay-006 | Visually hidden — візуально прихований текст | 11 |
