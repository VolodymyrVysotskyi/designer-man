# Звіт і публікація

Читай, лише коли потрібен HTML-звіт або посилання. Для вердикту й балів він не потрібен.

Запиши `REVIEW_DIR/<id>/review.json` за схемою з `agent/skills/design-review/report-schema.md`. Потім:

```bash
node agent/skills/design-review/capture.mjs boxes REVIEW_DIR/<id>/review.json   # координати для кропів і маркерів
node agent/skills/design-review/judge.mjs REVIEW_DIR/<id>/review.json            # суддя для порогів (SKILL.md, 4.1), якщо ще не запускався
python3 agent/skills/design-review/score.py REVIEW_DIR/<id>/review.json
python3 agent/skills/design-review/report.py REVIEW_DIR/<id>                     # report.html + report.artifact.html
```

`boxes` пише попередження для кожного селектора, який не знайшовся. Виправ селектор або задай `box` руками й запусти знову, поки попереджень не лишиться.

**Публікація посиланням.** Опублікуй `REVIEW_DIR/<id>/report.artifact.html` через інструмент Artifact. Файли картинок `report.py` виводить готовою мапою для параметра `files`. Перший раз передай `icon: "review"` і `description` одним реченням. URL запиши в `review.json → published_url`. При повторному ревʼю того самого id публікуй з цим `url`, щоб посилання не змінилось. Artifact приватний, доки користувач сам ним не поділиться.

У чаті дай коротко: **вердикт** (Approve / Block і id перевірок, що блокують), фільтр карток (скільки знахідок підтвердив суддя, скільки спростовано, нестабільні, спірні на нараду), пороги «X з N», бал евристик, якість виконання, свідомі порушення (якщо є, одним рядком кожне), що так (1–2 рядки), таблицю топ-знахідок і посилання. Таблиця — справжня markdown-таблиця, а не список:

| # | Було | Стало | Чому |
|---|---|---|---|
| F1 | контраст `3.72:1`, 12 px | `≥ 4.5:1` | WCAG 1.4.3, тут юридична згода | Код чи «після» — лише якщо попросять.
