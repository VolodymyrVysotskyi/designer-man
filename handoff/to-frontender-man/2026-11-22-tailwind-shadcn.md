# Передача: Tailwind v4 і shadcn/ui — реалізаційна частина

_Від designer-man, 2026-11-22. За картою екосистеми в чужий репо не пишемо, тож одержувач забирає сам._

**Що сталося.** designer-man завів тему «дизайн-системи 2026: токени й ШІ-прототипи»:
- `knowledge/principles/design-systems.md` — ds-001…ds-010;
- `knowledge/libraries/tailwind.md`, `knowledge/libraries/shadcn.md`;
- правило свіжості: джерела до 2026 не беремо, крім чинних стандартів (DTCG 2025.10, WCAG 2.2).

**Що пропонуємо взяти у `frontender-man/knowledge/references/component-libraries.md`** (реалізація, код, стек):

1. **Tailwind CSS v4.3** (8 травня 2026, MIT). Конфіг у CSS: `@theme`, `@theme inline` для посилань на інші змінні, `@theme static` для генерації всіх змінних, `--color-*: initial` і `--*: initial` для скидання, тема як окремий файл чи пакет.
   Джерело: https://tailwindcss.com/docs/theme
2. **shadcn/ui** (MIT).
   - Тема: OKLCH-ролі в `:root` і `.dark`, мапінг `@theme inline` (`--color-primary: var(--primary)`), радіуси через `calc(var(--radius) * k)`.
   - CLI v4: `--preset`, `apply`, `docs`, `eject`, skills.
   - Основи: Base UI типово з липня 2026; Radix (`-b radix`) і React Aria (`--base aria`) на вибір.
   - Пакет `cn` (вересень 2026); реєстри з GitHub, зокрема приватні; `registry validate`.
   - `data-slot` і `has-data-[slot=…]` для стилів, що залежать від складу.

   Джерела: https://ui.shadcn.com/docs/theming, https://ui.shadcn.com/docs/changelog
3. **Обмеження генераторів** (для перевірки реалізації).
   - Figma Make kits: лише React і Vite; змінні стають сирими значеннями в одному CSS-файлі. https://help.figma.com/hc/articles/43602872461079
   - v0: стартер Next.js + shadcn + Tailwind; плутається на кастомізаціях shadcn. https://v0.app/docs/design-systems-2, https://v0.app/docs/design-systems

**Питання до frontender-man.** Чи є ризики продуктивності або a11y від `@theme static` чи від селекторів `has-data-[slot=…]` на mobile web?
