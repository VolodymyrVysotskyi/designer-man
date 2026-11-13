import os, html
L="http://127.0.0.1:4321"
S=[
("funnel","Testing platform","Redo реалізації","/research/testing-platform/","Сесії-октаедри проходять 4 екрани прототипу. Під екранами — колонки з кількістю, що дійшла; екран, де застрягли, стає жирним.","Run sessions · Swap variant",
 "Читається за секунду: воронка. Підписи не накладаються.","Лічильник «11» над першою колонкою дотикається до краю екрана «Open»; на мобільному кадр не знято.", "ok"),
("release","Muscreators","Redo реалізації","/market/muscreators/","3 треки-диски → ворота асистента → 3 пітч-листи для преси.","Assistant · New release",
 "Три групи підписані (Tracks / Assistant / Press).","Диски можуть на мить налізти один на одного в польоті на desktop — перевірити очима.", "warn"),
("ecosystem","Design lab","Redo реалізації","/code/design-lab/","Три загони, агенти читають дозволені продукти; «Build a tool» додає продукт, «Add a rule» закриває один кліткою.","Build a tool with AI · Add a rule",
 "Сцена займає ~96 % ширини; підписані лише загони й вибраний продукт — купи підписів нема.","Метафора «правило = клітка» неочевидна без підказки.", "ok"),
("corridor","WizzPay","Redo повністю","/market/wizzpay/","Два ринки (UAE, India), одна арка «One app»; монета їде туди, зворотну доріжку закриває бар’єр «Limits».","Send to India · Open the way back",
 "Простіша історія: дві сторони, один міст, бар’єр.","Після «Send» арка виглядає порожньою, монети на кадрі нема — момент «доїхала» слабкий.", "warn"),
("wallet","IN1","Redo повністю (перша ітерація)","/market/in1/","Один продукт проходить Market → Build → Release → After; місяці лічаться кнопкою Iterate.","Launch · Iterate",
 "Є сюжет «від ринку до релізу й після», ~90 % ширини.","На мобільному верх кадру ~1/5 порожній; продукт нахиляється в русі. Є запасна ідея «кришталеве зерно».", "warn"),
("migrate","Bank relaunch","Redo повністю","/research/bank-relaunch/","27 маленьких кубиків збираються в один 3×3×3 куб шар за шаром. Одна кнопка «Зібрати».","Зібрати / Assemble",
 "Саме те, що ви описали: одна кнопка, кубики → куб.","Куб лише 20–25 % ширини кадру на desktop; всередині щільно; повторне натискання розсипає куб, а підпис кнопки не змінюється.", "warn"),
("tower","Swiss banking","Redo повністю","/design/swiss-business-banking/","Платіж іде від телефона через ворота Onboarding/Payments у Ledger; аудитор іде назад по сліду.","Send a payment · Run an audit",
 "Найчистіша з нових: один шлях, дві кнопки.","Займає ~60 % ширини — можна більше.", "ok"),
("onboard","International neobank","Redo повністю (перша ітерація)","/design/international-neobank/","Хмара ринкових сигналів → ґратка стратегії → blueprint застосунку → передача «Design team» (фінальний дизайн малюють інші).","Run the research · Hand over",
 "Сенс кейсу (моя частина закінчується на blueprint) тепер у кадрі.","Blueprint виходить за рамку підлоги; на мобільному хмара частково над верхнім краєм підлоги. Є запасна ідея «воронка з трьох ґраток».", "bad"),
("feeds","Research agent","Без змін (за вашим рішенням)","/research/research-agent/","Стара сцена, не чіпав.","Ask","—","—","ok"),
]
tag={"ok":("Готово до перегляду","#1d7a46"),"warn":("Є зауваження","#a86a00"),"bad":("Потребує правки","#b3261e")}
cards=""
for k,t,r,u,idea,btn,good,bad,st in S:
    def im(vp,x):
        p=f"img/{k}-{vp}-{x}.jpg"
        return f'<figure><img src="{p}" alt="{t} {vp} {x}" loading="lazy"></figure>' if os.path.exists(p) else ""
    lab,col=tag[st]
    cards+=f'''<section class="card" id="{k}">
<header><div><h2>{t}</h2><p class="sub">{r}</p></div><span class="st" style="--c:{col}">{lab}</span></header>
<div class="shots"><div class="d"><span>Старт</span>{im("desktop","a")}</div><div class="d"><span>Після дії</span>{im("desktop","b")}</div>
<div class="m"><span>Mobile</span>{im("mobile","a")}{im("mobile","b")}</div></div>
<dl><dt>Що показує</dt><dd>{idea}</dd><dt>Кнопки</dt><dd>{btn}</dd><dt>Що працює</dt><dd>{good}</dd><dt>Що не так</dt><dd>{bad}</dd></dl>
<a class="open" href="{L}{u}">Відкрити локально ↗</a></section>'''
rows="".join(f'<tr><td><a href="#{k}">{t}</a></td><td>{r}</td><td><span class="dot" style="background:{tag[st][1]}"></span>{tag[st][0]}</td></tr>' for k,t,r,u,i,b,g,bd,st in S)
open("index.html","w").write(f'''<!doctype html><html lang="uk"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Сцени портфоліо — звіт</title>
<style>
:root{{--bg:#f6f6f4;--fg:#18181a;--mut:#55555c;--line:#dcdcd8;--card:#fff}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--fg);font:16px/1.5 system-ui,-apple-system,sans-serif}}
main{{max-width:1100px;margin:0 auto;padding:32px 20px 80px}}h1{{font-size:32px;margin:0 0 4px}}.lead{{color:var(--mut);margin:0 0 24px}}
table{{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden;margin-bottom:32px}}
td,th{{padding:10px 14px;text-align:left;border-bottom:1px solid var(--line)}}th{{font-size:13px;color:var(--mut)}}tr:last-child td{{border:0}}
.dot{{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px}}a{{color:#0b57d0}}
.card{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:20px;margin-bottom:24px}}
.card header{{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}}h2{{margin:0;font-size:22px}}.sub{{margin:2px 0 14px;color:var(--mut);font-size:14px}}
.st{{font-size:13px;font-weight:600;color:var(--c);border:1.5px solid var(--c);border-radius:99px;padding:3px 10px;white-space:nowrap}}
.shots{{display:grid;grid-template-columns:1fr 1fr 200px;gap:12px;align-items:start}}.shots span{{display:block;font-size:12px;color:var(--mut);margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:.06em}}
figure{{margin:0 0 8px}}img{{width:100%;height:auto;border:1px solid var(--line);border-radius:8px;display:block}}
dl{{display:grid;grid-template-columns:120px 1fr;gap:6px 16px;margin:16px 0}}dt{{font-weight:600;font-size:14px;color:var(--mut)}}dd{{margin:0}}
.open{{font-weight:600;text-decoration:none}}
@media(max-width:800px){{.shots{{grid-template-columns:1fr}}dl{{grid-template-columns:1fr}}}}
</style><main>
<h1>Сцени портфоліо: що вийшло</h1>
<p class="lead">8 сцен переписано, 1 без змін. Скріни зняті на локальному сервері (headless Chrome, тому темп анімації я не бачив). Нічого не закомічено й не задеплоєно.</p>
<table><tr><th>Сцена</th><th>Рішення</th><th>Стан</th></tr>{rows}</table>
{cards}
<section class="card"><h2>Глобальні речі, ще не виправлені</h2><dl>
<dt>Підписи в полотні</dt><dd>10–11 px, нижче правила 12 px.</dd>
<dt>Дисклеймер сцени</dt><dd>«An abstract schematic…» 11 px, контраст 3.81:1.</dd>
<dt>Фокус-кільце</dt><dd>невидиме на темних кнопках.</dd>
<dt>Кейси</dt><dd>лишились плейсхолдери «[Team]», «[Result…]» і рядок про онбординг у International neobank.</dd>
<dt>Далі</dt><dd>ваш відгук по кожній сцені → апрув → ще один прогін фідбек-сесії → переробка основного звіту.</dd></dl></section>
</main></html>''')
