import json,re,glob,html,os
W={"critical":10,"major":5,"minor":2,"polish":1}
# ---------- СЦЕНИ ----------
SC={ # id: (назва, серйозність, джерело)
 "sc-01":("Ідею сцени видно за секунду без легенди","major","DESIGN.md · vh-009"),
 "sc-02":("Вміст заповнює кадр, масштаб придатний (оцінка на око)","major","DESIGN.md · composition-006/007"),
 "sc-03":("Підписи не накладаються й не вилазять із рамки","major","DESIGN.md «labels never overflow or pile up»"),
 "sc-04":("Підписи читабельні: ≥ 12 px і контраст ≥ 4.5:1","major","ty-001 · cl-001"),
 "sc-05":("Кожна кнопка дає видимий відгук ≤ 400 мс","major","ux-law-022 · chk-int-03"),
 "sc-06":("Кнопки: ціль ≥ 44 px на mobile, ≥ 24 px на desktop","major","chk-mob-01 · chk-int-02"),
 "sc-07":("Перетягування: пружина, структура тримається, нічого не розлітається","minor","DESIGN.md «Scene quality»"),
 "sc-08":("Усе зміст-несуче доступне без перетягування й без миші","major","cand-a11y-08 · WCAG 2.5.7, 2.1.1"),
 "sc-09":("Є текстовий опис сцени (aria-label), полотно сховане від AT","major","WCAG 1.1.1"),
 "sc-10":("reduced-motion: сцена в усталеному стані","minor","mo-002 · DESIGN.md"),
}
P,Pa,F_,N="pass","partial","fail","na"
common={"sc-06":(P,"mobile 44 px; desktop 40 px (≥ 24 — проходить, нижче 44 з DESIGN.md)"),
        "sc-09":(P,"section.scene має aria-label з описом; canvas aria-hidden=true"),
        "sc-10":(P,"за кодом wire3d.ts: reduced → усталений стан (на живому не емулювалось)"),
        "sc-04":(Pa,"підпис-застереження 11 px, opacity .6 = 3.81:1 (Snow); підписи в полотні ≈ 11 px на desktop")}
S={
"ecosystem":("Design lab · code/design-lab",{
 "sc-01":(P,"Загони команд, агенти й продукти читаються за підписами Product team / Marketing / Engineering"),
 "sc-02":(Pa,"Desktop: вміст ≈ 50 % ширини рамки, підписи дрібні; mobile заповнює кадр"),
 "sc-03":(Pa,"Під час перетягування підписи Motion і 3D накладаються; на mobile «Product team» перекриває рамку продукту"),
 "sc-05":(P,"Підказка змінюється одразу («Automated: export.», «New rule…»)"),
 "sc-07":(P,"Продукт перетягується, інші тримаються"),
 "sc-08":(Pa,"Два кнопкові сценарії є, але перетягування агентів — основна взаємодія без альтернативи")}),
"corridor":("WizzPay · market/wizzpay",{
 "sc-01":(P,"Чат як коридор UAE ↔ India, перекази — повідомлення; підписи читаються"),
 "sc-02":(Pa,"Desktop: вміст ≈ 45 % рамки; mobile добре"),
 "sc-03":(Pa,"Mobile: бульбашки з підписами накладаються одна на одну («Thank you», «Got it, thanks!»)"),
 "sc-05":(P,"Підказка змінюється: «The reverse corridor…», «Bills from the same chat.»"),
 "sc-07":(P,"Нитка чату стає на місце"),
 "sc-08":(P,"Усі три сценарії запускаються кнопками")}),
"wallet":("IN1 · market/in1",{
 "sc-01":(F_,"Desktop: вміст — крихітний купчик карток і монет ≈ 10 % кадру; без дослідження незрозуміло, що це"),
 "sc-02":(F_,"Desktop і mobile: 85–90 % кадру порожні"),
 "sc-03":(P,"Лише Fiat і Crypto, не накладаються"),
 "sc-05":(F_,"«Add a card» / «Add crypto»: підказка не змінюється, змін у кадрі не видно за 3.5 с"),
 "sc-07":(P,"Весь застосунок ковзає разом з вмістом"),
 "sc-08":(Pa,"Кнопки додають, але «кинути й нахилити» — лише перетягуванням")}),
"migrate":("Bank relaunch · research/bank-relaunch",{
 "sc-01":(P,"Old app → New app 0/16, провальні сценарії позначені (!)"),
 "sc-02":(Pa,"Desktop ≈ 45 % ширини, підписи дрібні; mobile добре"),
 "sc-03":(P,"Два підписи, не накладаються"),
 "sc-05":(P,"«Moved what is ready; fix the rest first.» одразу"),
 "sc-07":(P,"Куб перетягується в слот"),
 "sc-08":(Pa,"«Migrate» запускає перенос, але виправлення (!) — тап по маленькому об'єкту в полотні")}),
"feeds":("Research agent · research/research-agent",{
 "sc-01":(P,"Три потоки (News, Top-100 apps, Blockchain) втягуються в агента, лічильник «knows N»"),
 "sc-02":(Pa,"Desktop ≈ 45 % ширини; mobile добре"),
 "sc-03":(Pa,"Mobile: частина частинок виходить за праву межу рамки під час руху"),
 "sc-05":(P,"Лічильник «knows» росте, сфера збільшується"),
 "sc-07":(P,"Агент тягнеться, потік реагує"),
 "sc-08":(Pa,"«Ask» є, але головна взаємодія — перетягування агента")}),
"funnel":("Testing platform · research/testing-platform",{
 "sc-01":(P,"Раннер, чотири кроки Open→Form→Confirm→Done, варіант A/B"),
 "sc-02":(P,"Desktop ≈ 65 % ширини — найкраще заповнення; mobile добре"),
 "sc-03":(Pa,"Mobile: підписи Form / Confirm / Done лежать на краях екранів і перекривають їхній вміст"),
 "sc-05":(Pa,"Підказка «Sessions running…» миттєво, але сесій у моїх кадрах (headless, 3.5 с) не видно — не підтверджено"),
 "sc-07":(N,"Перетягування не змінює кадр — нічого перетягувати"),
 "sc-08":(P,"Обидві дії — кнопки")}),
"onboard":("International neobank · design/international-neobank",{
 "sc-01":(Pa,"Картки, монети, документи, «Onboarding» і лічильник — метафора тяжка без пояснення"),
 "sc-02":(Pa,"Desktop ≈ 35 %; mobile — вміст у нижній половині, верх порожній"),
 "sc-03":(F_,"Mobile: 6+ підписів «Account» утворюють накладену купу, не читаються"),
 "sc-05":(P,"Лічильник «Accounts opened» змінюється"),
 "sc-07":(P,"Купа тримається, об'єкти розсуваються"),
 "sc-08":(P,"Єдина дія — кнопка Onboard")}),
"release":("Muscreators · market/muscreators",{
 "sc-01":(Pa,"Диск Release, кільця-треки, куби Press — читається після підказки, не одразу"),
 "sc-02":(Pa,"Desktop ≈ 50 %; mobile добре"),
 "sc-03":(P,"Три підписи, не накладаються"),
 "sc-05":(Pa,"Кнопки «Assistant» / «New release»: підказка не змінилась, зміна в кадрі непомітна"),
 "sc-07":(P,"Кільця тягаються, куби лишаються"),
 "sc-08":(Pa,"Головна дія — кинути трек на редактор; кнопки лише запускають показ")}),
"tower":("Swiss business banking · design/swiss-business-banking",{
 "sc-01":(P,"Вежа модулів Onboarding→Accounts→Payments→Workflows, пунктирні майбутні модулі"),
 "sc-02":(Pa,"Desktop ≈ 25 % ширини; mobile добре"),
 "sc-03":(P,"Підписи на модулях, не накладаються"),
 "sc-05":(P,"Підказка змінюється («Onboarding.», «Bill pay…»), модуль додається"),
 "sc-07":(P,"Модуль ковзає, вежа тримається"),
 "sc-08":(P,"Додавання — кнопка")}),
}
out={}
for k,(title,cells) in S.items():
    ch={}
    for cid in SC:
        ch[cid]=cells.get(cid) or common.get(cid) or (N,"")
    pen=0;tot=0
    for cid,(st,ev) in ch.items():
        if st==N: continue
        w=W[SC[cid][1]];tot+=w
        pen+= w if st==F_ else (w*.5 if st==Pa else 0)
    out[k]={"title":title,"score":round(100*(1-pen/tot)),"checks":{c:{"status":s,"evidence":e} for c,(s,e) in ch.items()}}
overall=round(sum(v["score"] for v in out.values())/len(out))
json.dump({"scene_checks":{k:{"title":v[0],"severity":v[1],"source":v[2]} for k,v in SC.items()},"scenes":out,"overall":overall},open("scenes.json","w"),ensure_ascii=False,indent=2)
print({k:v["score"] for k,v in out.items()},overall)

# ---------- ПРАВИЛА ПО ТЕМАХ ----------
R={}
def add(topic,s):
    for line in s.strip().split("\n"):
        i,st,ev=line.split("|",2); R.setdefault(topic,{})[i.strip()]=(st.strip(),ev.strip())
add("composition","""
composition-001|pass|3 рівні: слово смуги / фраза / посилання; кейс: H1 / лід / рядки
composition-002|partial|Пари 11/12, 12/13, 13/14, 14/15 px на кейсі
composition-003|pass|Лівий край 40 px (desktop) / 16 px (mobile) скрізь
composition-004|pass|Підпис ближче до свого значення; відступи в групі < між групами
composition-005|partial|Висота кнопок 40/44/48 px; related-картки 88 і 92 px
composition-006|pass|Постер: слово ліворуч, фігура праворуч; кейс — сцена і колонка
composition-007|pass|Простір навколо слів, рамки сцени й рядків
composition-008|partial|Значення поза шкалою: 6, 10, 14, 54, 7.56, 17.09
composition-009|partial|Home — одна домінанта; кейс — дві залиті кнопки (Close, Run sessions)
composition-010|pass|Рядки кейса: ключове слово/підпис першими; рядок ≈ 60 знаків
composition-011|na|Міф про золотий перетин; перевірки не потребує
""")
add("gestalt","""
gestalt-006|na|Замикання: не застосовується
gestalt-007|pass|Єдині лінії вирівнювання (40 px)
gestalt-008|pass|Підказка-hint на сцені відокремлена фоном; hover-картка з тінню й рамкою
gestalt-009|pass|У сценах пов'язані частини рухаються разом (drag)
gestalt-010|pass|Лівий край, довгих центрованих текстів немає
""")
add("layout-spacing","""
layout-001|partial|Крок 4/8 переважно, але 6/10/14/54 px
layout-002|pass|Внутрішні відступи ≤ зовнішніх (підпис↔текст < рядок↔рядок)
layout-003|pass|Mobile й desktop — окремі розкладки (список з роками / слова в ряд)
layout-004|na|Брейкпоінти не вимірювались; reflow 320/720 px — ок
layout-005|pass|over85cpl порожній, ≈ 60 знаків
layout-006|na|Безпечні зони (inset) не знімались
layout-007|na|CLS не вимірювався
layout-008|pass|Великі слова вирівняні по лівій лінії тексту
layout-009|pass|Просторо — споживчий сценарій
layout-010|partial|Ритм: 4/8/12/16/20/24 + 6/10/14 поза шкалою
layout-011|na|Міф про прокрутку
""")
add("visual-hierarchy","""
vh-001|pass|Другорядне приглушене (роки, підписи рядків)
vh-002|partial|Вага й колір працюють, але приглушення opacity ламає AA (.fine 3.81:1)
vh-003|pass|Підписи рядків (ROLE, WHY) тихіші за значення
vh-004|pass|Малі підписи структури vs великі слова — вигляд ≠ рівень заголовка
vh-005|partial|Close залитий як головна дія, хоча третинна (F4)
vh-006|pass|Яскравих акцентів немає; нейтральний постер
vh-007|pass|Смуги розрізняються світлотою й словом, не лише відтінком
vh-008|pass|Банерів/реклами немає
vh-009|partial|Тест 5 секунд: що це за сайт — не сказано (F5)
vh-010|pass|У hover-картці й рядку кейса ≤ 3 рівні
vh-011|na|Міф
""")
add("navigation","""
nav-001|pass|Чотири розділи-слова видимі одразу; гамбургера немає
nav-002|pass|Відкрита смуга позначена aria-expanded; на кейсі «CASE N OF M»
nav-003|partial|Назви кейсів — бренди без видимого опису (F8)
nav-004|partial|Шлях є текстом «RESEARCH · NOW», не посиланням; є Close/Back
nav-005|na|Нижньої панелі немає; 4 розділи як смуги
nav-006|pass|Ті самі розділи в тому ж порядку на всіх ширинах
nav-007|na|Пошуку немає, контенту мало
nav-008|na|«Назад» браузера не перевірялось
nav-009|pass|VOLODYA — посилання на головну
nav-010|na|Мегаменю немає
nav-011|na|Міф
""")
add("mobile","""
mobile-001|pass|Усі цілі на 390 px ≥ 44×44
mobile-002|partial|Contact у шапці зверху; кнопки сцен знизу — добре
mobile-003|na|Вебсторінка
mobile-004|na|Безпечні зони не знімались
mobile-005|pass|Reflow на 200 % без втрат
mobile-006|na|Полів введення немає
mobile-007|partial|Перетягування в сценах без повної кнопкової альтернативи (wallet, ecosystem, release)
mobile-008|partial|Harbour є, але не за замовчуванням і не за prefers-color-scheme (F12)
mobile-009|na|Немає форм
mobile-010|na|Вебсторінка
mobile-011|na|Міф
""")
add("ux-writing","""
writing-001|pass|«Contact», «Close», «Run sessions» — ключове слово першим
writing-002|pass|Кнопки: дієслово + об'єкт
writing-003|na|Помилок на екранах немає
writing-004|pass|Прості речення у рядках кейса
writing-005|pass|«Back to the processes», назви кейсів у посиланнях
writing-006|pass|EN/UK відповідають; одна річ — одна назва
writing-007|na|Порожніх станів немає
writing-008|na|Підтверджень немає
writing-009|na|Полів немає
writing-010|pass|Цифри: «18 respondents», «2021 — now»
writing-011|na|Міф
""")
add("typography","""
ty-001|partial|Основний текст кейса 19 px ✓; 11 px у 5 місцях (мітки, підпис сцени)
ty-002|pass|Текст 1.5; заголовки тісні
ty-003|fail|8 розмірів, 4 пари з різницею 1 px (F3)
ty-004|pass|Одна гарнітура — Inter Tight
ty-005|partial|4 ваги (400/600/700/800); 700 ≈ 600
ty-006|pass|Вирівнювання за лівим краєм
ty-007|pass|Великі літери лише в коротких мітках з розрядкою
ty-008|partial|Великі слова −.045em: у кирилиці пари Н-Н-Я щільні (T5 аудиту)
ty-009|pass|Текст масштабується до 200 % без втрат (720 px)
ty-010|partial|Шапка `max(13px, 1.05vw)` без верхньої межі → 15.12 px на 1440
ty-011|partial|swap є, підгонки метрик резервного шрифту немає (T6 аудиту, не перезнімалось)
ty-012|pass|tabular-nums на роках і числах
ty-013|pass|Є ґ, є, і, ї, апостроф ʼ — перевірено на /uk/
ty-014|pass|Лапки «», апострофи типографські
ty-015|pass|`<html lang>` виставлено
ty-016|na|Міф
ty-017|na|Експериментальне
""")
add("color","""
cl-001|partial|Snow: усе ≥ 4.5:1 крім .fine (3.81:1); Harbour: усе проходить (min 5.79)
cl-002|partial|Кільце фокусу невидиме на темних кнопках (F1); межі кнопок ≥ 3:1
cl-003|pass|Смуги — слово + номер; посилання підкреслені
cl-004|pass|Ролі: --bg, --fg, смуги; палітри змінюють значення ролей
cl-005|partial|Нейтралі є, `--accent` ніде не застосований (C2 аудиту)
cl-006|partial|Шкали відтінків із фото; кроки нерівні (Snow Design→Code Δ0.03)
cl-007|pass|Нейтралі злегка тоновані (холодно-графітові)
cl-008|na|Статусних кольорів немає
cl-009|partial|Harbour — пара Snow, але ґрунт #020203 майже чорний
cl-010|pass|Розрізнення не на парах червоний/зелений
cl-011|partial|Нерівна ступінчастість у OKLCH (C4 аудиту)
cl-012|pass|Текст на сцені — у плашках-пілюлях із фоном
cl-013|pass|Hover/active — однаково (інверсія, scale .96)
cl-014|na|Міф
cl-015|na|Міф
cl-016|na|Експериментальне
""")
add("accessibility-law","""
al-001|na|Правова рамка (EAA), не вимога до екрана
al-002|na|Правова рамка
al-003|na|Правова рамка
al-004|na|Правова рамка
al-005|partial|POUR: сприйняття ок, керованість — фокус невидимий на 3 кнопках, сцени без клавіатури
al-006|na|Немає e-commerce/банкінгу
al-007|na|Інформація про доступність: немає (грепом), застосовність не оцінювалась
al-008|na|Правова рамка
al-009|na|Правова рамка
al-010|na|Правова рамка
al-011|na|Правова рамка
al-012|na|WAD — публічний сектор
al-013|na|WAD
al-014|na|Заяви про доступність немає (cand-a11y-05)
al-015|na|Механізму звернень немає (cand-a11y-06)
al-016|na|Правова рамка
al-017|na|Правова рамка
al-018|na|Довідка по стандарту
al-019|partial|`forced-color-adjust` не використовується (ок); forced-colors і текстовий інтервал 1.4.12 не знімались
al-020|na|Нативних застосунків немає
al-021|partial|2.5.8 ціль ≥ 24 ✓; 2.5.7 перетягування — сцени ✗/частково; 2.4.11 не перевірено
al-022|partial|Покрито: 1.4.3 (частково), 1.4.10 ✓, 1.4.11 (частково), 2.4.7 (частково), 2.5.8 ✓, 1.3.1 ✗ на home (немає заголовків); решта не прогонялась автоматичним аудитором
al-023|partial|Ціль WCAG 2.2 AA заявлена у DESIGN.md; факт — з відхиленнями вище
""")
add("ai-ux","""
ai-001|na|AI-інтерфейсу в портфоліо немає
ai-002|na|AI-інтерфейсу немає
ai-003|na|Агентів, що діють за користувача, немає
ai-004|na|Агентів немає
""")
add("motion","""
mo-001|na|Тривалості не вимірювались (hover .18 s у CSS ✓)
mo-002|pass|prefers-reduced-motion вимикає анімації й круг-reveal (global.css), сцени — усталений стан
mo-003|partial|Сцени й фігура постера рухаються самі (idle) без пауза-механізму, окрім reduced-motion
mo-004|pass|Спалахів немає
mo-005|na|Не перевірялось (canvas)
""")
add("laws-of-ux","""
ux-law-001|pass|Близькість: підписи й групи
ux-law-002|pass|Схоже = клікабельне
ux-law-003|pass|Рамка сцени, related-картки
ux-law-004|na|Лінії-зʼєднання не використовуються як UI
ux-law-005|pass|Прості форми
ux-law-006|partial|Home — ізоляція Contact ✓; кейс — два залиті елементи (F4)
ux-law-007|na|Не критерій (не знижуємо вимог через красу)
ux-law-008|pass|Увага йде на слово смуги й Contact
ux-law-009|na|Немає кроків
ux-law-010|pass|Вибір ≤ 7±2 у групі
ux-law-011|pass|Кейс розбитий на підписані рядки
ux-law-012|pass|Мало елементів на екрані
ux-law-013|na|Меню з 4 пунктів
ux-law-014|na|Не стосується
ux-law-015|partial|Mental model: мета сайту не названа на home (F5)
ux-law-016|partial|Дефолт теми (F12)
ux-law-017|pass|8 варіантів на home
ux-law-018|na|Не стосується
ux-law-019|na|Рівень C
ux-law-020|na|Рівень C
ux-law-021|pass|Цілі ≥ 44 px
ux-law-022|pass|Відгук ≤ 300 мс
ux-law-023|na|Немає прогресу
ux-law-024|na|Немає фінального екрана
ux-law-025|na|Не стосується
ux-law-026|na|Рівень C
ux-law-027|partial|Смуги-аккордеон замість звичайного меню — свідоме відхилення
ux-law-028|na|Не стосується
ux-law-029|na|Немає введення
ux-law-030|na|Туру немає
""")
# titles
titles={}
for f in glob.glob("../../knowledge/principles/*.md"):
    t=open(f).read()
    for blk in re.split(r'\n### ',t)[1:]:
        m=re.search(r'id:\*\*\s*([\w-]+)',blk)
        if m: titles[m.group(1)]=blk.split('\n')[0]
for g in ["gestalt-006","gestalt-007","gestalt-008","gestalt-009","gestalt-010"]:
    titles.setdefault(g,{"gestalt-006":"Closure","gestalt-007":"Continuity","gestalt-008":"Figure–Ground","gestalt-009":"Common Fate","gestalt-010":"Symmetry & Order"}[g])
tally={}
rules={}
for t,d in R.items():
    rules[t]=[{"id":i,"title":titles.get(i,""),"status":s,"evidence":e} for i,(s,e) in d.items()]
    for s,_ in d.values(): tally[s]=tally.get(s,0)+1
json.dump(rules,open("rules.json","w"),ensure_ascii=False,indent=2)
print(tally,sum(tally.values()))
miss=[i for t in rules for i in [r['id'] for r in rules[t]] if i not in titles]; print('no title',miss[:10])
