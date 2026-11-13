import json,html
e=html.escape
rev=json.load(open("review.json")); sc=json.load(open("scenes.json")); rules=json.load(open("rules.json"))
ST={"pass":("✓","pass"),"partial":("◐","partial"),"fail":("✕","fail"),"na":("–","na")}
cands=[("cand-int-06","Макет не зсувається при завантаженні","na","CLS не вимірювався"),
("cand-mob-05","Інтерактивне не під системними зонами","na","Не знімалось з інсетами"),
("cand-mob-06","Макет витримує найбільший системний шрифт","pass","200 % (720 px) без втрат"),
("cand-mob-07","У жесту є видима альтернатива","partial","Сцени: частину взаємодій — лише перетягуванням"),
("cand-mob-08","Темна тема без білих плям","partial","Harbour ок (контраст ≥ 5.79), але не береться з системи"),
("cand-cons-04","Головні розділи видимі без меню","pass","Чотири слова на першому екрані"),
("cand-cons-05","«Назад» повертає і не губить введене","na","Не перевірялось"),
("cand-cons-06","Набір розділів однаковий на всіх ширинах","pass","Ті самі 4 розділи на 1440 і 390"),
("cand-copy-04","Посилання зрозумілі без контексту","pass","Назви кейсів і «Back to the processes»; «тут/докладніше» немає"),
("cand-copy-05","Одна річ — одна назва","pass","EN/UK відповідають; процеси називаються однаково на home і кейсі"),
("cand-copy-06","Підтвердження називає дію і наслідок","na","Діалогів немає"),
("cand-focus-06","Важливе не схоже на рекламу","pass","Банерів немає"),
("cand-a11y-05","Є заява про доступність","fail","Посилання/сторінки заяви немає (grep HTML і i18n)"),
("cand-a11y-06","Повідомити про барʼєр можна доступним способом","fail","Механізму немає (є лише Contact)"),
("cand-a11y-07","Фокус не закритий липкими елементами","na","Липка шапка не перевірялась з Tab на довгих сторінках"),
("cand-a11y-08","Альтернатива перетягуванню","partial","wallet, ecosystem, release — перетягування основне"),
("cand-a11y-09","Допомога в одному місці","na","Чату/допомоги немає"),
("cand-a11y-10","Без повторного введення","na","Немає форм"),
("cand-a11y-11","Вхід без когнітивного тесту","na","Входу немає"),
("cand-a11y-12","Не перевизначати налаштування платформи","pass","forced-color-adjust не використовується; reduced-motion поважається")]
def badge(s): c,k=ST[s]; return f'<span class="b {k}">{c} {s}</span>'
def tally(items):
    t={"pass":0,"partial":0,"fail":0,"na":0}
    for s in items: t[s]+=1
    return t
# scenes
scene_rows=""
checks=sc["scene_checks"]
for k,v in sc["scenes"].items():
    cells="".join(f'<td title="{e(c["evidence"])}">{ST[c["status"]][0]}</td>' for c in v["checks"].values())
    scene_rows+=f'<tr><td><a href="#s-{k}"><b>{k}</b></a><br><small>{e(v["title"])}</small></td><td class="num">{v["score"]}</td>{cells}</tr>'
scene_head="".join(f'<th title="{e(v["title"])}">{k[3:]}</th>' for k,v in checks.items())
scene_leg="".join(f'<li><b>{k}</b> ({v["severity"]}) {e(v["title"])} <small>— {e(v["source"])}</small></li>' for k,v in checks.items())
scene_blocks=""
for k,v in sc["scenes"].items():
    ev="".join(f'<tr><td>{c}</td><td>{badge(x["status"])}</td><td>{e(x["evidence"])}</td></tr>' for c,x in v["checks"].items() if x["status"]!="na" or x["evidence"])
    scene_blocks+=f'<section id="s-{k}" class="sc"><h3>{k} <span class="sc-n">{v["score"]}</span></h3><p class="sub">{e(v["title"])}</p><img src="states/sheet-{k}.png" alt="{k}: desktop idle / після дії / перетягування; mobile — те саме"><table class="ev"><tbody>{ev}</tbody></table></section>'
# rules
tot={"pass":0,"partial":0,"fail":0,"na":0}
rule_html=""
for t,items in rules.items():
    tt=tally([r["status"] for r in items]); 
    for s,n in tt.items(): tot[s]+=n
    rows="".join(f'<tr class="r-{r["status"]}"><td>{r["id"]}</td><td>{e(r["title"][:70])}</td><td>{badge(r["status"])}</td><td>{e(r["evidence"])}</td></tr>' for r in items)
    rule_html+=f'<details {"open" if tt["fail"] or tt["partial"] else ""}><summary><b>{t}</b> <span class="mini">{tt["pass"]} ✓ · {tt["partial"]} ◐ · {tt["fail"]} ✕ · {tt["na"]} –</span></summary><table class="ev"><tbody>{rows}</tbody></table></details>'
ct=tally([c[2] for c in cands])
cand_rows="".join(f'<tr><td>{c[0]}</td><td>{e(c[1])}</td><td>{badge(c[2])}</td><td>{e(c[3])}</td></tr>' for c in cands)
sc_over=sc["overall"]; sco=rev["scores"]
blocks=" · ".join(f'{k} {v}' for k,v in sco["blocks"].items() if v is not None)
H=f'''<!doctype html><html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Портфоліо: повний прохід 2026-11-07</title>
<style>
:root{{--bg:#f0f0f6;--fg:#1c1c20;--mut:#55555e;--pan:#dcdce4;--line:#1c1c20}}
*{{box-sizing:border-box}}body{{margin:0;font:16px/1.5 "Inter Tight",system-ui,sans-serif;background:var(--bg);color:var(--fg)}}
main{{max-width:1180px;margin:0 auto;padding:32px 24px 96px}}h1{{font-size:clamp(34px,6vw,72px);line-height:.95;letter-spacing:-.03em;font-weight:800;margin:0 0 12px;text-transform:uppercase}}
h2{{font-size:28px;margin:56px 0 8px;letter-spacing:-.02em;border-top:3px solid var(--line);padding-top:16px}}h3{{margin:0;font-size:22px}}.sub{{color:var(--mut);margin:2px 0 12px}}
.tiles{{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin:24px 0}}.tile{{border:1.5px solid var(--line);padding:14px}}.tile b{{display:block;font-size:44px;line-height:1;letter-spacing:-.02em}}.tile span{{font-size:14px;color:var(--mut)}}
table{{border-collapse:collapse;width:100%;font-size:14px}}td,th{{border-bottom:1px solid #b9b9c4;padding:6px 8px;text-align:left;vertical-align:top}}.num{{font-weight:800;font-size:20px}}
.matrix{{display:block;overflow-x:auto}}td{{overflow-wrap:anywhere}}.matrix td,.matrix th{{text-align:center}}.matrix td:first-child,.matrix th:first-child{{text-align:left}}
.b{{font-weight:700;font-size:12px;letter-spacing:.04em;white-space:nowrap}}.b.pass{{color:#1c1c20}}.b.partial{{color:#6a4d00}}.b.fail{{color:#9a1c1c}}.b.na{{color:#777}}
img{{max-width:100%;border:1.5px solid var(--line);display:block;margin:8px 0 12px}}.sc{{margin:32px 0}}.sc-n{{font-size:14px;border:1.5px solid var(--line);padding:2px 8px;margin-left:8px;vertical-align:middle}}
details{{margin:10px 0;border:1.5px solid var(--line);background:var(--pan)}}summary{{padding:10px 14px;cursor:pointer;font-size:16px}}details table{{background:var(--bg)}}.mini{{color:var(--mut);font-size:13px;margin-left:8px}}
.ev td:first-child{{white-space:nowrap;color:var(--mut)}}.legend{{font-size:14px;color:var(--mut)}}a{{color:inherit}}small{{color:var(--mut)}}
tr.r-na td{{color:#777}}
</style></head><body><main>
<p class="sub">Designer Man · повний прохід за оновленою базою знань · 2026-11-07 · live volodya-portfolio.vercel.app · Snow + Harbour · desktop 1440 / mobile 390 · Tab, hover, 200 %, 320 px</p>
<h1>Портфоліо:<br>повний прохід</h1>
<div class="tiles">
<div class="tile"><b>{sco["overall"]}</b><span>Сайт (home EN/UK + шаблон кейса), 44 перевірки review-core · <a href="report.html">ілюстрований звіт →</a></span></div>
<div class="tile"><b>{sc_over}</b><span>Сцени, середнє 9 сцен (10 сценових перевірок кожна)</span></div>
<div class="tile"><b>{tot["pass"]}/{tot["pass"]+tot["partial"]+tot["fail"]}</b><span>Правил по темах пройдено ({tot["partial"]} частково, {tot["fail"]} ✕, {tot["na"]} не застосовні з 166)</span></div>
<div class="tile"><b>{ct["pass"]}/{20-ct["na"]}</b><span>Кандидатів у перевірки пройдено ({ct["fail"]} ✕, {ct["partial"]} ◐, {ct["na"]} –)</span></div>
</div>
<p>Блоки review-core: {blocks}. Головні знахідки: невидиме кільце фокусу на темних кнопках; підпис сцени 3.81:1; немає шкали розмірів; «Й» у «ДИЗАЙН» налізає на смугу вище (поза чеклістом); на home немає заголовків; сцени <b>wallet</b> (55) і <b>onboard</b> (72) мають найбільше проблем.</p>

<h2>1. Сайт: 44 перевірки</h2>
<p>Повна сторінка зі знімками, картою маркерів і кропами: <a href="report.html"><b>report.html</b></a>. Статуси 44 перевірок, 13 знахідок, 4 пропозиції поза чеклістом.</p>

<h2>2. Сцени: 9 окремих екранів</h2>
<p class="sub">Окрема шкала: перевірки sc-01…10 — це 44 перевірки, що стосуються сцени, плюс власні правила «Scene quality» з DESIGN.md портфоліо. Ті самі ваги й формула (major 5, minor 2; partial = ½). Наведіть на клітинку — доказ.</p>
<table class="matrix"><thead><tr><th>сцена</th><th>бал</th>{scene_head}</tr></thead><tbody>{scene_rows}</tbody></table>
<ul class="legend">{scene_leg}</ul>
{scene_blocks}

<h2>3. Правила по темах: усі 166 записів бази</h2>
<p class="sub">Кожне правило з principles/ отримало статус на Snow і Harbour. «–» — не застосовне (правова рамка, нативні платформи, міфи, форми) або не перевірялось, причина в доказі.</p>
{rule_html}

<h2>4. Кандидати в перевірки (без балів)</h2>
<table class="ev"><tbody>{cand_rows}</tbody></table>

<h2>Що не охоплено</h2>
<ul><li>12 решти сторінок кейсів не знімались окремо (шаблон один); контент кожного не оцінювався.</li>
<li>Кнопка «Назад» браузера, CLS, forced-colors, текстовий інтервал 1.4.12, форма фідбеку й адмінка не перевірялись.</li>
<li>Контраст 8 інших палітр — у попередньому аудиті 2026-11-06 (`.yr` з opacity .7 там провалює AA).</li>
<li>Анімація сцен знімалась у headless Chrome: сесії funnel у кадрах не видно, оцінка sc-05 для funnel «не підтверджено».</li>
<li>Масштаб вмісту сцен (sc-02) — оцінка на око.</li></ul>
</main></body></html>'''
open("full-pass.html","w").write(H); print(len(H))
