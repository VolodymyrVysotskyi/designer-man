import json
B="http://127.0.0.1:4321"
def P(s,e): return {"status":s,"evidence":e}
C={}
# focus
C["chk-focus-01"]=P("pass","Home: домінує слово MARKET і темна кнопка Contact (blur-тест на око); кейс: H1 129.6 px (desktop) і сцена. Домінанта збігається з метою екрана.")
C["chk-focus-02"]=P("partial","Кейс desktop: три залиті темні кнопки в одному екрані — «Close ✕», «Run sessions» і плаваюча «Feedback» (primaryCandidates: 3). Home: дві — Contact і Feedback.")
C["chk-focus-03"]=P("partial","Home, перший екран: ім'я VOLODYA, фраза «Who pays, and for what.» і тепер три посилання на проєкти (Muscreators, WizzPay, IN1). Ніде не сказано, ким є автор і що він робить (це є лише в <title>). Кейс: заголовок + рядок суті («Automated unmoderated tests on coded prototypes…») — тут усе зрозуміло.")
C["chk-focus-04"]=P("fail","Кейс (шаблон): 8 розмірів (11/12/14/15/16/19 + заголовок), пари з різницею ≤ 2 px: 11/12, 12/14, 14/15, 15/16 (mobile ще 16/18, 18/19). Home: 15.12/16. Системно по всіх 13 кейсах.")
C["chk-focus-05"]=P("partial","Одна гарнітура (Inter Tight), текст кейса 19 px / 1.5 — добре. Але 4 ваги (400, 600, 700, 800; 700 — 5 місць, майже як 600) і 11 px у 4 місцях.")
# group
C["chk-group-01"]=P("pass","Кейс: підпис рядка (ROLE, WHY…) ліворуч на одній лінії з текстом, роздільні лінії між рядками; відступи в рядку < між рядками. Home mobile: рядки кейсів відокремлені лініями.")
C["chk-group-02"]=P("pass","Клікабельне: підкреслені посилання, залиті/контурні кнопки, картки related з рамкою. Неклікабельні рядки кейса без рамок і підкреслень.")
C["chk-group-03"]=P("pass","Контейнерів не більше двох рівнів: сцена в рамці 1.5 px, related-картки. Групування тримається простором.")
# grid
C["chk-grid-01"]=P("pass","Лівий край 40 px (desktop) / 16 px (mobile) на всіх екранах; колонка підписів і колонка тексту кейса однакові.")
C["chk-grid-02"]=P("partial","Відступи поза шкалою 4/8: home — 6px×5, 7.56, 17.09, 18.14, 28.8; кейс — 6px×12, 10px×2, 14px×12, 54px×1. Більшість значень зі шкали (4, 8, 12, 16, 20, 24, 40, 48).")
C["chk-grid-03"]=P("pass","Простір навколо ключових блоків є: слово, смуги, рамка сцени. Немає перевантажених кутів.")
C["chk-grid-04"]=P("pass","over85cpl порожній на всіх екранах; рядок кейса ≈ 55–65 знаків.")
# cons
C["chk-cons-01"]=P("pass","Логотип зліва вгорі веде на головну, перемикач мови, Contact, Close — на звичних місцях. Нестандартне — смуги-аккордеон як головна навігація (свідоме рішення автора: власний «постер»), «Назад» працює за DESIGN.md (кнопкою браузера не перевірялось).")
C["chk-cons-02"]=P("partial","Кнопки однієї ролі мають різну висоту: scene-кнопки 40 px, Close/Back 48 px, Contact 44 px. 4-та related-картка 92 px заввишки проти 88 у решти (заголовок переноситься).")
C["chk-cons-03"]=P("pass","Кейс: «RESEARCH · NOW · NDA» угорі, «CASE 4 OF 4 IN RESEARCH» внизу, Close і Back to the processes; колір сторінки = колір процесу. Home: відкрита смуга позначена aria-expanded.")
# cog
C["chk-cog-01"]=P("pass","Home: 4 смуги + 3 кейси відкритої смуги + Contact = 8 вибірів, згрупованих по смугах. Кейс: 4 related.")
C["chk-cog-02"]=P("partial","Тема за замовчуванням завжди Snow (defaultLook), `prefers-color-scheme: dark` не враховується; Harbour є, але потрібно вибрати вручну. Відкрита за замовчуванням смуга Market — розумний дефолт.")
C["chk-cog-03"]=P("na","Немає багатокрокового сценарію, де треба щось пам'ятати.")
C["chk-cog-04"]=P("partial","Назви смуг (Market, Research, Design, Code) — процес автора, зрозумілий продуктовій аудиторії. Назви кейсів — бренди (Muscreators, IN1, WizzPay); що це за продукт, видно лише в hover-картці («Music-to-press assistant»), на мобільному її немає.")
C["chk-cog-05"]=P("na","Помилок, підтверджень чи попереджень на екранах немає.")
# int
C["chk-int-01"]=P("partial","Великі слова смуг (RESEARCH, DESIGN, CODE) — кнопки (.hit), але нічим не виглядають клікабельними: немає стрілки, підкреслення чи підпису. Тут hover/focus стани є. Канвас сцен тягнеться без видимої ознаки (лише рядок-підказка).")
C["chk-int-02"]=P("pass","smallerThan24 порожній на всіх екранах; найменша ціль 37×44 (посилання IN1).")
C["chk-int-03"]=P("pass","Hover-картка з'являється одразу, кнопки реагують (:active scale); дія сцени дає видимий рух. Текстова підказка сцени тепер лише для скрінрідерів (aria-live).")
C["chk-int-04"]=P("na","Полів введення на захоплених екранах немає (форма фідбеку не публічна).")
C["chk-int-05"]=P("na","Багатокрокових процесів немає.")
# copy
C["chk-copy-01"]=P("pass","Кнопки: «Contact →», «Close ✕», «Run sessions», «Swap variant», «Back to the processes» — дієслово/об'єкт. Заголовок кейса починається з суті.")
C["chk-copy-02"]=P("pass","Кейс: 11 рядків із підписами, абзаци ≤ 4 рядків (19 px), ключове — на початку.")
C["chk-copy-03"]=P("na","Полів із підписами немає.")
# a11y
C["chk-a11y-01"]=P("pass","Ефективний контраст (opacity враховано): Snow home min 4.54:1, UK home 9.05:1, кейс 10.87:1; Harbour min 6.85:1. Підпис-застереження сцени (було 3.81:1) прибрано з кейса.")
C["chk-a11y-02"]=P("pass","Посилання підкреслені, стани кнопок розрізняються заливкою/контуром, смуги — словом і номером; палітри мають aria-label.")
C["chk-a11y-03"]=P("partial","Tab-порядок логічний (логотип → палітра → мова → Contact → смуги → кейси; кейс: Close → сцена → related → Back → Feedback). Але кільце фокусу = currentColor: на темних залитих кнопках воно майже збігається з фоном сторінки: Contact outline rgb(241,240,244), Close і Run sessions rgb(207,206,213), кнопка Feedback rgb(242,242,242). Фокус майже не відрізнити від спокою.")
C["chk-a11y-04"]=P("pass","320 px і 720 px (≈ 200 %): scrollWidth = clientWidth на home EN/UK і кейсі, елементів за межами немає.")
# mob
C["chk-mob-01"]=P("pass","Усі інтерактивні елементи на 390 px ≥ 44×44 (виміряно на home EN/UK і кейсі).")
C["chk-mob-02"]=P("partial","Функції не залежать від hover, але дескриптор кейса (що це за проєкт) показується лише в hover/focus-картці; на тач-екрані його немає.")
C["chk-mob-03"]=P("pass","Mobile перебудований: рядки кейсів зі списком і роками, слово сторінки по ширині, сцена на весь кадр, кнопки під полотном. overflowX = false.")
C["chk-mob-04"]=P("na","Полів введення немає.")
# flow
C["chk-flow-01"]=P("pass","Шапка, розміри слів, кнопки, відступи однакові на home EN/UK; кейс використовує ту саму гарнітуру, лінійки й палітру процесу.")
C["chk-flow-02"]=P("pass","З кейса є Close і «Back to the processes»; місце позначене (case N of M). Кнопка «Назад» браузера не перевірялась.")
C["chk-flow-03"]=P("pass","Обрана палітра (Harbour) і мова переходять на кейс (перевірено: localStorage look → case рендериться в Harbour; /uk/ веде на /uk/ кейси).")
C["chk-flow-04"]=P("pass","Кожен екран має власну цінність; проміжних екранів немає.")
# ds
C["chk-ds-01"]=P("partial","Дизайн-система — DESIGN.md + palettes.ts. Відхилення від власних правил: 11 px у 4 місцях проти «12 px floor»; розміри 14/15/16 між кроками. Попереднє порушення (підпис сцени з opacity, 3.81:1) усунене.")
C["chk-ds-02"]=P("pass","Компоненти за призначенням: .btn залитий для головної дії, контурний — для другорядної, картки related — для переходів.")
# exp
C["chk-exp-01"]=P("na","Екрани успіху, порожніх станів і помилок (404) не знімалися.")
C["chk-exp-02"]=P("pass","Туру немає; підказка сцени — в момент потреби в рамці.")

def W(screen,vp,sel,note=None,index=None,box=None):
    d={"screen":screen,"viewport":vp}
    if sel: d["selector"]=sel
    if index is not None: d["index"]=index
    if box: d["box"]=box
    if note: d["note"]=note
    return d

F=[]
def f(id,check,sev,title,where,ev,why,laws,fix):
    F.append({"id":id,"check":check,"severity":sev,"title":title,"where":where,"evidence":ev,"why":why,"laws":laws,"fix":{"text":fix}})
f("F1","chk-a11y-03","major","Кільце фокусу невидиме на темних залитих кнопках",
  [W("03","desktop","a.btn.close","Close: outline rgb(207,206,213) на фоні ≈ той самий"),W("03","desktop","section.scene button","Run sessions",0),W("01","desktop","button.ct","Contact: outline rgb(241,240,244) на шапці rgb(240,240,246)"),W("03","desktop","button.fab","Feedback: outline 2px rgb(242,242,242)")],
  "Tab-прохід: outline 3px solid currentColor (Feedback — 2px); у залитих кнопок currentColor — колір тексту (світлий) = колір сторінки; на кадрах фокус не відрізнити від спокою.",
  "WCAG 2.4.7 (Focus Visible) і 1.4.11: індикатор фокусу ≥ 3:1 проти сусідніх кольорів. Користувач клавіатури не бачить, де він, саме на головних діях.",["cl-002","al-021"],
  "Кільце фокусу брати від фону сторінки (`outline-color: var(--fg)` або подвійне кільце), а не від `currentColor` кнопки; контраст ≥ 3:1 проти сторінки.")
f("F3","chk-focus-04","major","Немає шкали розмірів шрифту: 8 розмірів, пари з різницею 1 px",
  [W("03","desktop","dl dt",None,0),W("03","desktop","section.scene .btn")],
  "03-desktop.json: fontSizes 11/12/14/15/16/19 + 129.6/25.92; nearDuplicateSizes 11/12, 12/14, 14/15, 15/16 (mobile ще 16/18, 18/19). Home: 15.12/16.",
  "composition-002 / ty-003: слабка різниця (13 vs 14 px) читається як помилка, а не як задум.",["composition-002","ty-003"],
  "Зібрати допоміжні розміри до 12 · 14 · 16 · 19 (11→12, 15→14 або 16, 18→19).")
f("F4","chk-focus-02","major","На кейсі три залиті primary-кнопки в одному екрані: Close, Run sessions і Feedback",
  [W("03","desktop","a.btn.close",None),W("03","desktop","section.scene button",None,0)],
  "primaryCandidates на кейсі: «a.btn Close ✕», «button.btn Run sessions», «button.fab Feedback» — усі три залиті графітом на першому екрані 1440×900; на home — Contact і Feedback.",
  "ux-law-006 (Von Restorff): коли виділено дві дії, жодна не виграє. «Close» — вихід, а не мета сторінки.",["ux-law-006","vh-005"],
  "Close зробити контурним/текстовим (третинний рівень); Feedback — менш важкою (контурна або менша), залитою лишити Run sessions у сцені або Contact.")
f("F5","chk-focus-03","major","З першого екрана home не видно, ким є автор і що тут робити",
  [W("01","desktop","#market .tg",None)],
  "Перший екран: «VOLODYA», «Who pays, and for what.», три посилання на проєкти, MARKET/RESEARCH/DESIGN/CODE, Contact. Слова «дизайнер/продакт/що роблю» немає; опис є лише в <title>.",
  "ux-law-015 / vh-009 (5-секундний тест): відвідувач має назвати, що це і що тут робити; питання без відповіді змушує вгадувати.",["vh-009","ux-law-015"],
  "Один рядок ролі поруч з іменем (як у <title>: «builds products end to end») або перед фразою-питанням.")
f("F6","chk-int-01","major","Слова смуг — кнопки, але не виглядають клікабельними",
  [W("01","desktop","#research .hit",None)],
  "Закрита смуга: лише слово 116 px; жодної стрілки, підкреслення чи підпису; focus/hover є, але першого виявлення немає.",
  "ux-law-002/027: інтерактивне має виглядати інтерактивним; відкриті смуги й Contact мають ознаки, закриті — ні.",["ux-law-027","ux-law-002"],
  "Дрібний сигнал на закритій смузі (стрілка ↗ або «Open» поруч зі словом) без зміни постера.")
f("F7","chk-mob-02","major","Що за проєкт — лише в hover/focus-картці, на тачі немає",
  [W("01","mobile","#market .cs a",None,0)],
  "Mobile: список «Muscreators ↗ 2021 — now» без дескриптора; на desktop картка: PROJECT = MUSIC-TO-PRESS ASSISTANT.",
  "mobile-011/nav-003: інформація, що відкриває сенс назви-бренду, не має залежати від hover.",["mobile-007","nav-003"],
  "На mobile показувати дескриптор другим рядком у списку смуги.")
f("F8","chk-cog-04","minor","Назви кейсів — бренди без пояснення",
  [W("01","desktop","#market .cs a",None,0)],
  "Muscreators, WizzPay, IN1 без опису у видимому стані; опис — лише картка при наведенні.",
  "nav-003: назви мають казати, що шукає користувач, мовою користувача.",["nav-003","ux-law-015"],
  "Показувати суть у два слова поруч з назвою.")
f("F9","chk-focus-05","polish","Чотири ваги шрифту; 700 мало відрізняється від 600",
  [W("03","desktop","dl dt",None,0)],
  "weights: 400×11, 600×23, 700×5, 800×1.","ty-005: 2–3 накреслення; vh-002.",["ty-005"],
  "700→600 або 800; лишити 400/600/800.")
f("F10","chk-grid-02","polish","Відступи поза шкалою 4/8: 6, 10, 14, 54",
  [W("03","desktop",".rel",None)],
  "spacing.offFourPointScale: 6px×10, 14px×12, 54px×1; home 7.56, 17.09, 18.14, 28.8.","composition-008 / layout-001.",["layout-001"],
  "6→8, 14→12/16, 54→48/56.")
f("F11","chk-cons-02","polish","Кнопки однієї ролі різної висоти: 40/44/48; related-картка 92 проти 88",
  [W("03","desktop",".rel a",None,3),W("03","desktop","section.scene button",None,0)],
  "Scene .btn 40 px, Close/Back 48 px, Contact 44 px; 4-та related-картка 92 px.","composition-005.",["composition-005"],
  "Єдина висота кнопки (44–48) і рівна висота related-карток (min-height).")
f("F12","chk-cog-02","minor","Тема за замовчуванням ігнорує системну темну",
  [W("01","desktop","button.dot",None,0)],
  "defaultLook={palette:'snow'}; prefers-color-scheme не читається; Harbour — після ручного вибору.","mobile-008, cl-009.",["mobile-008","cl-009"],
  "Без збереженого вибору брати Harbour при prefers-color-scheme: dark (рішення автора: DESIGN.md каже Default Snow).")
f("F13","chk-ds-01","minor","Власні правила DESIGN.md порушені: 11 px у чотирьох місцях",
  [W("03","desktop",".rn",None,0)],
  "DESIGN.md: «12px floor»; на кейсі fontSizes: 11px×4 (мітки рядків, .rn).","cl-004: значення з системи, не поза нею.",["cl-004","ty-001"],
  "11→12 px у чотирьох місцях; тоді система й факт збігаються.")
f("F14","chk-grid-02","polish","—","",[],"","","")  # placeholder removed below
F=[x for x in F if x["id"]!="F14"]

S=[
 {"text":"Домінанта чітка: слово смуги і темна кнопка Contact за blur-тестом; Contact доступний завжди.","check":"chk-focus-01","where":[W("01","desktop","button.ct")]},
 {"text":"Reflow без втрат: 320 px і 200 % (720 px) без горизонтального скролу на home EN/UK і кейсі; усі цілі на mobile ≥ 44 px.","check":"chk-a11y-04","where":[W("03","mobile","section.scene button",None,0)]},
 {"text":"Кейс-шаблон читається: підписи рядків ліворуч, текст 19 px / 1.5, лінії між рядками, довжина рядка в нормі.","check":"chk-group-01","where":[W("03","desktop","dl")]},
]
OUT=[
 {"text":"Українське «Й» у «ДИЗАЙН» досі налізає на смугу вище: дуга Й торкається ніжок Д зі слова «ДОСЛІДЖЕННЯ» (desktop 1440). Відомий T1 з аудиту 2026-11-06 — не виправлено.","proposed_check":"Діакритика великих літер (Й, Ї, Є) має запас над рядком; перевірка на скриншоті кириличної версії."},
 {"text":"На home немає жодного заголовка (h1–h6): назви смуг — кнопки зі span. На кейсі є лише H1. Скрінрідер не має структури home.","proposed_check":"Є рівно один h1 і логічна ієрархія заголовків на кожному екрані."},
 {"text":"Плаваюча кнопка Feedback (52×52, нижній правий кут) перекриває нижній правий кут рамки сцени на кейсі й сусідить з «Back to the processes»; на mobile налізає на сцену.","proposed_check":"Плаваючі елементи не перекривають вміст і дії на жодній ширині."},
 {"text":"Полотно сцен не отримує фокус з клавіатури; частина взаємодій — лише перетягування, поруч кнопки.","proposed_check":"Для перетягування є альтернатива одним натисканням (WCAG 2.5.7)."},
]
for n,x in enumerate(F,1): x['id']=f'F{n}'
S.append({'text':'Контраст тексту проходить скрізь: Snow home min 4.54:1, кейс 10.87:1, Harbour min 6.85:1 (з урахуванням opacity). Дрібне застереження сцени, яке мало 3.81:1, прибрано.','check':'chk-a11y-01','where':[W('03','desktop','h1')]})
import os
cap=json.load(open("capture.json"))
scr=cap["screens"]
def sh(n):
    return {"desktop":f"{n}-desktop.png","desktop_full":f"{n}-desktop-full.png","mobile":f"{n}-mobile.png","mobile_full":f"{n}-mobile-full.png"}
flow=[
 {"n":"01","name":"Головна EN","url":B+"/","shots":sh("01")},
 {"n":"02","name":"Головна UK","url":B+"/uk/","shots":sh("02")},
 {"n":"03","name":"Кейс-шаблон (Testing platform)","url":B+"/research/testing-platform/","shots":sh("03")},
]
R={"id":"2026-11-09-portfolio-main","title":"Портфоліо — основний звіт: головна EN/UK і шаблон кейса","date":"2026-11-09","lang":"uk","flow":flow,
 "context":{"goal":"Відвідувач розуміє, хто автор, відкриває кейс і пише через Contact","audience":"Фаундери, продакт-лідери, рекрутери","platform":"desktop 1440 + mobile 390; Snow і Harbour; Tab, hover, 200 %, 320 px","design_system":"DESIGN.md + src/data/palettes.ts (Inter Tight, 10 палітр, 12 px floor, AA)",
  "assumptions":["13 сторінок кейсів — один шаблон; знято й виміряно research/testing-platform","9 сцен оцінені окремо (scenes.md), у цей бал не входять","Палітри Snow і Harbour; решта 8 — аудит 2026-11-06","Контраст рахувався з урахуванням opacity (власний скрипт drive.mjs contrast), бо measure.js opacity не враховує","Форма фідбеку й адмінка не публічні й не оцінювались","Кнопка «Назад» браузера не перевірялась","Захоплення в headless Chrome: частину анімацій (сесії у funnel) у кадрах не видно"]},
 "summary":"Сайт тримає композицію й адаптивність: чітка домінанта, reflow без втрат, кейс-шаблон читається. Головні вади — доступність і дисципліна системи: кільце фокусу невидиме на темних кнопках (Contact, Close, Run sessions), підпис сцени має 3.81:1, а розміри шрифту й відступи не зводяться до шкали навіть за власним DESIGN.md.",
 "strengths":S,"findings":F,"outside_checklist":OUT,"checks":C,"rating":None,"published_url":None}
json.dump(R,open("review.json","w"),ensure_ascii=False,indent=2)
print(len(C),"checks",len(F),"findings")
