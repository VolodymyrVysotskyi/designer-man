import json, os, base64, io, html
from PIL import Image
SRC="../2026-11-07-portfolio-full/states4/"
W={"critical":10,"major":5,"minor":2,"polish":1}
SC={
"sc-01":("Ідея сцени читається за секунду","major"),
"sc-02":("Вміст заповнює кадр, масштаб придатний","major"),
"sc-03":("Немає «бруду»: об'єкти не налазять один на одного й не виходять за кадр","major"),
"sc-04":("Підписи в полотні читабельні (≥ 12 px, ≥ 4.5:1)","major"),
"sc-05":("Кнопка дає видиму реакцію ≤ 400 мс","major"),
"sc-06":("Кнопки: ≥ 44 px на mobile, ≥ 24 px на desktop","major"),
"sc-07":("Перетягування: пружина, об'єкти не залишають сцену","minor"),
"sc-08":("Усе змістовне доступне без перетягування","major"),
"sc-09":("Текстовий опис сцени для скрінрідера, полотно сховане","major"),
"sc-10":("reduced-motion: усталений стан (за кодом)","minor"),
}
P,Pa,F,N="pass","partial","fail","na"
common={"sc-04":(N,"У полотні тепер немає тексту (SHOW_TEXT=false): перевіряти нічого"),
 "sc-06":(P,"Кнопки 40 px desktop / 44 px mobile"),
 "sc-09":(P,"aria-label на секції, підказка в aria-live (видима підказка прибрана), canvas aria-hidden"),
 "sc-10":(P,"За кодом wire3d.ts reduced → усталений стан; на живому не емулювалось")}
S=[
("funnel","Testing platform","Воронка: сесії проходять 4 екрани","/research/testing-platform/","Run sessions · Swap variant",
 {"sc-01":(P,"Сесії-октаедри ідуть по доріжці через 4 екрани: воронка читається"),
  "sc-02":(P,"≈ 60 % ширини кадру на desktop"),
  "sc-03":(P,"Desktop чисто. Mobile: куб варіанта стоїть упритул до колонки"),
  "sc-05":(Pa,"Кадр відразу після кліку «Run sessions» ще без змін; сесії з'являються пізніше. Перевірити очима, headless повільний"),
  "sc-07":(P,"Група сесій тримається доріжки"),
  "sc-08":(P,"Усе запускається кнопками")},
 "частково","Видно воронку з екранів; що за кроки і де відвал — без підписів і лічильників не сказати."),
("release","Muscreators","Три треки → ворота асистента → преса","/market/muscreators/","Assistant · New release",
 {"sc-01":(Pa,"Диски, ворота й стрілка: «щось проходить крізь ворота»; що це трек і що за ворота — не видно"),
  "sc-02":(P,"Підлога ≈ 60 % ширини, об'єкти ≈ 30 %"),
  "sc-03":(Pa,"Три диски на старті частково перекривають один одного; диск проходить крізь стійку воріт"),
  "sc-05":(P,"Диск рушає до воріт одразу"),
  "sc-07":(P,"Диски повертаються на місце"),
  "sc-08":(P,"Кнопки Assistant / New release")},
 "ні","Без підписів це три плоскі диски й арка. Сенс «трек → асистент → преса» зник разом із текстом."),
("ecosystem","Design lab","Три загони, агенти читають продукти, правила-клітки","/code/design-lab/","Build a tool with AI · Add a rule",
 {"sc-01":(F,"Без підписів загонів і агентів незрозуміло, хто тут хто"),
  "sc-02":(P,"≈ 96 % ширини"),
  "sc-03":(Pa,"Під час перетягування октаедр агента налазить на продукт; агенти торкаються продуктів"),
  "sc-05":(P,"Новий продукт з'являється одразу"),
  "sc-07":(Pa,"Продукт, що тягнеш, вилазить за межі свого загону"),
  "sc-08":(P,"Обидва сценарії на кнопках")},
 "ні","Без підписів «Product team / Marketing / Engineering» це три однакові ряди плиток з ромбами."),
("corridor","WizzPay","Два ринки, одна арка, зворотний шлях закритий","/market/wizzpay/","Send to India · Open the way back",
 {"sc-01":(Pa,"Два майданчики, арка, монета їде з одного на інший; що за країни — невідомо"),
  "sc-02":(P,"≈ 75 % ширини"),
  "sc-03":(Pa,"Desktop чисто. Mobile: багато ліній, ящик із хрестом накладається на монету"),
  "sc-05":(P,"Монета їде відразу"),
  "sc-07":(P,"Все повертається"),
  "sc-08":(P,"Три сценарії на кнопках")},
 "частково","Арка між двома майданчиками читається як «прохід»; UAE/India і «Limits» без підписів — ні."),
("wallet","IN1","Один продукт проходить Market → Build → Release → After","/market/in1/","Launch · Iterate",
 {"sc-01":(Pa,"Телефон-продукт їде через 4 еліпси-етапи; без підписів етапи безіменні"),
  "sc-02":(P,"≈ 95 % ширини"),
  "sc-03":(Pa,"Mobile: октаедри на старті налізли на телефон і край підлоги; продукт нахилений"),
  "sc-05":(P,"Продукт рушає відразу"),
  "sc-07":(Pa,"Продукт, який тягнеш, виїжджає за підлогу"),
  "sc-08":(P,"Launch/Iterate")},
 "частково","Рух зліва направо через чотири зупинки видно; що за зупинки — ні."),
("migrate","Bank relaunch","27 маленьких кубиків збираються в один куб","/research/bank-relaunch/","Зібрати",
 {"sc-01":(P,"Хаос кубиків → один великий куб: читається без слів"),
  "sc-02":(P,"Куб ≈ 43 % ширини на desktop, майже вся ширина на mobile"),
  "sc-03":(P,"Кубики перетинаються лише під час збирання; готовий куб чистий, на mobile впритул до країв"),
  "sc-05":(P,"Кубики летять до місць одразу"),
  "sc-07":(P,"Куб розсипається й збирається знову"),
  "sc-08":(P,"Одна кнопка")},
 "так","Єдина сцена, яка читається повністю без підписів."),
("tower","Swiss banking","Платіж лишає слід, аудитор іде назад","/design/swiss-business-banking/","Send a payment · Run an audit",
 {"sc-01":(Pa,"Телефон → ворота → стос: «платіж іде крізь етапи»; що за етапи — ні"),
  "sc-02":(P,"≈ 60 % ширини"),
  "sc-03":(Pa,"Mobile: ворота налізають одне на одне й на стос; кільце аудитора перетинає ворота"),
  "sc-05":(P,"Монета їде відразу"),
  "sc-07":(P,"Все повертається"),
  "sc-08":(P,"Обидві дії на кнопках")},
 "частково","Слід платежу видно; «аудитор іде назад» — лише як велике кільце."),
("onboard","International neobank","Шум сигналів → ґратка стратегії → blueprint → передача","/design/international-neobank/","Run the research · Hand over",
 {"sc-01":(Pa,"Хмара → ґратка → екран застосунку читається як «упорядкування»; хто кому передає — ні"),
  "sc-02":(Pa,"Підлога ≈ 65 % ширини, а сам вміст дрібний і лишає велику порожню зону"),
  "sc-03":(P,"Чисто на desktop і mobile"),
  "sc-05":(P,"Хмара збирається в ґратку одразу"),
  "sc-07":(P,"Все повертається"),
  "sc-08":(P,"Обидві дії на кнопках")},
 "частково","Пунктир-межа й «Design team» були головним сенсом кейсу (моя частина закінчується на blueprint); тепер без підписів цього не видно."),
("feeds","Research agent","Три потоки втягуються в агента (без змін)","/research/research-agent/","Ask",
 {"sc-01":(Pa,"Куля й частинки; лічильник «knows» і назви потоків зникли"),
  "sc-02":(P,"≈ 55 % ширини"),
  "sc-03":(Pa,"У перетягуванні один елемент виходить за верхній край кадру"),
  "sc-05":(P,"Частинки летять одразу"),
  "sc-07":(P,"Агент тягнеться"),
  "sc-08":(Pa,"«Ask» є, але головна взаємодія — перетягування")},
 "частково","Куля в оточенні частинок; що вона знає й звідки — без підписів невидно."),
]
def score(d):
    tot=pen=0
    for k,(s,_) in d.items():
        s=s[0]; w=W[SC[k][1]]
        if s==N: continue
        tot+=w; pen+= w if s==F else (w/2 if s==Pa else 0)
    return round(100*(1-pen/tot))
def img(path,w):
    if not os.path.exists(path): return ""
    im=Image.open(path).convert("RGB"); im=im.resize((w,int(im.height*w/im.width)))
    b=io.BytesIO(); im.save(b,"JPEG",quality=78)
    return '<img alt="" src="data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()+'">'
ICON={P:("✓","pass"),Pa:("◐","partial"),F:("✕","fail"),N:("–","na")}
cards=""; rows=""; allsc=[]
for key,name,idea,url,btn,ch,meaning,mtext in S:
    d={k:ch.get(k,common.get(k)) for k in SC}
    d={k:(v,SC[k][1]) for k,v in d.items()}
    sc=score(d); allsc.append(sc)
    mcol={"так":"#1d7a46","частково":"#a86a00","ні":"#b3261e"}[meaning]
    rows+=f'<tr><td><a href="#{key}">{name}</a></td><td class="n">{sc}</td><td><b style="color:{mcol}">{meaning}</b></td><td>{sum(1 for v in d.values() if v[0]==F)} fail · {sum(1 for v in d.values() if v[0]==Pa)} partial</td></tr>'
    li="".join(f'<tr class="{ICON[v[0]][1]}"><td>{k}</td><td class="ic">{ICON[v[0]][0]}</td><td>{html.escape(SC[k][0])}<div class="ev">{html.escape(v[1])}</div></td></tr>' for k,(v,_) in {k:(d[k][0] if False else d[k],0) for k in d}.items()) if False else ""
    li="".join(f'<tr class="{ICON[d[k][0][0]][1]}"><td>{k}</td><td class="ic">{ICON[d[k][0][0]][0]}</td><td>{html.escape(SC[k][0])}<div class="ev">{html.escape(d[k][0][1])}</div></td></tr>' for k in SC)
    ds=[f"{SRC}scene-{key}-desktop-{x}.png" for x in ("idle1","act0","drag")]
    ms=[f"{SRC}scene-{key}-mobile-{x}.png" for x in ("idle1","act0","drag")]
    cards+=f'''<section class="card" id="{key}"><header><div><h2>{name}</h2><p class="sub">{idea}</p></div><div class="sc">{sc}<small>/100</small></div></header>
<div class="shots d">{"".join(f"<figure>{img(p,440)}<figcaption>{c}</figcaption></figure>" for p,c in zip(ds,["Старт","Після кнопки","Перетягування"]))}</div>
<div class="shots m">{"".join(f"<figure>{img(p,150)}</figure>" for p in ms)}</div>
<div class="mean" style="border-color:{mcol}"><b>Сенс без підписів: <span style="color:{mcol}">{meaning}</span>.</b> {html.escape(mtext)}</div>
<table class="ck">{li}</table><p class="btn">Кнопки: {btn}. <a href="http://127.0.0.1:4321{url}">Відкрити локально ↗</a></p></section>'''
overall=round(sum(allsc)/len(allsc))
open("index.html","w").write(f'''<!doctype html><html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Сцени портфоліо — звіт 2026-11-09</title>
<style>
:root{{--bg:#f6f6f4;--fg:#18181a;--mut:#55555c;--line:#dcdcd8}}*{{box-sizing:border-box}}
body{{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,sans-serif}}main{{max-width:1120px;margin:0 auto;padding:32px 20px 80px}}
h1{{font-size:30px;margin:0 0 4px}}.lead{{color:var(--mut);margin:0 0 20px;max-width:70ch}}a{{color:#0b57d0}}
table.sum{{width:100%;border-collapse:collapse;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-bottom:28px}}
.sum td,.sum th{{padding:10px 14px;text-align:left;border-bottom:1px solid var(--line)}}.sum th{{font-size:13px;color:var(--mut)}}.n{{font-weight:700}}
.card{{background:#fff;border:1px solid var(--line);border-radius:14px;padding:20px;margin-bottom:24px}}.card header{{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}}
h2{{margin:0;font-size:22px}}.sub{{margin:2px 0 14px;color:var(--mut);font-size:14px}}.sc{{font-size:34px;font-weight:700;line-height:1}}.sc small{{font-size:14px;color:var(--mut);font-weight:400}}
.shots{{display:flex;gap:10px;margin-bottom:10px;align-items:flex-start}}.d figure{{flex:1}}.m figure{{width:150px;flex:none}}figure{{margin:0}}img{{width:100%;height:auto;border:1px solid var(--line);border-radius:6px;display:block}}
figcaption{{font-size:12px;color:var(--mut);margin-top:3px}}.mean{{border-left:4px solid;padding:6px 12px;margin:12px 0;background:#fafaf8}}
.ck{{width:100%;border-collapse:collapse;font-size:14px}}.ck td{{padding:6px 8px;border-top:1px solid var(--line);vertical-align:top}}.ck td:first-child{{color:var(--mut);width:56px}}.ic{{width:26px;font-weight:700}}
.pass .ic{{color:#1d7a46}}.partial .ic{{color:#a86a00}}.fail .ic{{color:#b3261e}}.na{{color:var(--mut)}}.ev{{color:var(--mut);font-size:13px}}.btn{{font-size:14px;color:var(--mut)}}
@media(max-width:800px){{.shots{{flex-wrap:wrap}}}}
</style><main>
<h1>Сцени портфоліо: звіт від 2026-11-09</h1>
<p class="lead">Усі 9 сцен перезняті виправленим драйвером на локальній збірці з усіма правками (текст у полотні вимкнено, Bank relaunch з великим кубом, Onboard виправлений). Середній бал {overall}/100. Бали за формулою Designer Man; питання «чи читається сенс без підписів» окреме, без балів. Темп анімації я не бачив у реальному часі (headless).</p>
<table class="sum"><tr><th>Сцена</th><th>Бал</th><th>Сенс без підписів</th><th>Статуси</th></tr>{rows}</table>
{cards}
<section class="card"><h2>Загальне по сценах</h2><ul>
<li><b>Прибравши весь текст із полотна, ви виправили бруд</b> (накладання підписів, купи однакових підписів, дрібний шрифт, застереження 3.81:1) — але ціною сенсу: з 9 сцен без підписів читається повністю лише Bank relaunch, у 6 — частково, у 2 — ні (Muscreators, Design lab).</li>
<li><b>Видима підказка під сценою зникла</b>: тепер вона лише для скрінрідерів. Сенс має нести рух і кнопки; текстом його більше ніде не пояснено.</li>
<li><b>Лишилося «бруду»</b> на mobile: Swiss banking (ворота налізають одне на одне), WizzPay (щільні лінії), IN1 (октаедри на телефоні). На desktop здебільшого чисто.</li>
<li><b>Можливий компроміс</b> (рішення за вами): повернути по одному мінімальному підпису там, де сенс зникає (Muscreators, Design lab), або пояснити сцену одним рядком у тексті кейса.</li></ul></section>
</main></html>''')
print(overall,allsc)
