# Designer Man — інструкції для Claude

Проєкт: база знань з дизайну, з якої будується незалежний дизайн-агент. Мова контенту — українська; терміни можна лишати англійською (affordance, design tokens).

## Правила роботи з базою
- `knowledge/inbox/` — тільки дописувати, ніколи не редагувати минулі дні.
- `knowledge/principles/` — одна тема на файл. Кожна практика оформлена за `templates/principle.md`.
- Кожне твердження має джерело (URL) і рівень доказовості A/B/C (див. README).
- У principles — тільки A і B. C лишається в inbox. Виняток: `laws-of-ux.md` — це повний каталог, тому закони рівня C там лишаються з чесною позначкою.
- Не видаляти застарілі практики — ставити `status: deprecated` і пояснення, чим замінено.
- Перед додаванням — шукати дублікати (`grep -ri`) і зливати, а не плодити.
- Не вигадувати джерела й цифри. Немає джерела — немає запису.

## Теми (principles/)
**Фундамент:** composition, gestalt, laws-of-ux
**Теми:** visual-hierarchy, typography, color, layout-spacing, interaction, forms, navigation, accessibility, motion, design-systems, ux-writing, ai-ux, mobile, data-viz, research-methods

## Рутина
Щодня о 9:00 — дайджест у inbox (scheduled task `designer-man-daily-digest`). Неділя — додатково курація.

## Вʼювер
Після будь-якої зміни в `knowledge/` або `README/ROADMAP` — `python3 viewer/build.py` і закомітити `viewer/index.html` разом зі змінами. Формат записів (`### Назва`, `**id:**`, `**рівень:**`, `**статус:**`, `**Правило.**`, `**Перевірка.**`) — це контракт парсера, не ламати.
