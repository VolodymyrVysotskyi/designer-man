#!/usr/bin/env python3
"""Збирає вхідний пакет для проходу перевірок: стислий чекліст і зведення вимірів.

    python3 agent/skills/design-review/pack.py REVIEW_DIR [--no-ds] [--single]

Чекліст береться з knowledge/checks/review-core.md: id, серйозність, тип, правило,
як перевірити, id законів. Назви файлів і посилання на джерела прибрано.
--single: пропустити блок flow (один екран). --no-ds: пропустити блок ds (немає дизайн-системи).
Виміри — зі всіх NN-<vp>.json у теці ревʼю.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
CHECKS = ROOT / "knowledge" / "checks" / "review-core.md"
BLOCK = re.compile(r"^### (.+)\n((?:- .*\n?)+)", re.M)


def link_free(s: str) -> str:
    return re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)


def checklist(skip: set) -> str:
    out = []
    for m in BLOCK.finditer(CHECKS.read_text(encoding="utf-8")):
        title, body = m.groups()
        idm = re.search(r"\*\*id:\*\* (chk-([a-z0-9]+)-\d+).*?\*\*серйозність:\*\* (\w+)(?: · \*\*тип:\*\* (\w+))?", body)
        if not idm:
            continue
        cid, block, sev, kind = idm.groups()
        if block in skip:
            continue
        rule = re.search(r"\*\*Правило\.\*\* (.+)", body)
        how = re.search(r"\*\*Як перевірити\.\*\* (.+)", body)
        laws = re.search(r"\*\*закони:\*\* (.+)", body)
        law_ids = re.findall(r"\b(?:ux-law|composition|gestalt)-\d+", laws.group(1)) if laws else []
        out.append(f"{cid} [{sev}/{kind or 'евристика'}] {title.strip()}\n"
                   f"  П: {link_free(rule.group(1)) if rule else ''}\n"
                   f"  Як: {link_free(how.group(1)) if how else ''}\n"
                   f"  закони: {', '.join(law_ids)}")
    return "\n".join(out)


def measures(review_dir: Path) -> str:
    out = []
    for f in sorted(review_dir.glob("[0-9][0-9]-*.json")):
        if f.stem.count("-") != 1:
            continue
        d = json.loads(f.read_text(encoding="utf-8"))
        d = d.get("measure", d)
        t, c, g = d["typography"], d["contrast"], d["targets"]
        out.append(
            f"== {f.stem} ({d['viewport']})\n"
            f"розміри шрифту: {', '.join(sorted(t['fontSizes'], key=lambda x: float(x[:-2])))}; майже однакові пари: {t['nearDuplicateSizes'] or 'немає'}; ваги: {', '.join(t['weights'])}\n"
            f"контраст нижче порогу: {c['failingCount']} з {c['textElements']} " + (str([(x['el'], x['ratio'], x['need']) for x in c['failing']]) if c["failing"] else "") + "\n"
            f"цілі < 24 px (без inline): {g['smallCount']} з {g['interactive']} " + (str([(x['el'], f"{x['w']}×{x['h']}") for x in g["smallerThan24"]]) if g["smallerThan24"] else "") + "\n"
            f"заливні кнопки: {d['primaryCandidates'] or 'немає'}\n"
            f"відступи поза 4-pt шкалою: {d['spacing']['offFourPointScale'] or 'немає'}\n"
            f"рядки > 85 символів: {[(x['el'], x['cpl']) for x in d['lineLength']['over85cpl']] or 'немає'}\n"
            f"горизонтальний скрол: {d['overflowX'] or 'немає'}\n"
            f"заголовки: {d['headings']}")
    return "\n".join(out)


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        sys.exit(__doc__)
    skip = set()
    if "--single" in sys.argv:
        skip.add("flow")
    if "--no-ds" in sys.argv:
        skip.add("ds")
    print("# ЧЕКЛІСТ\n" + checklist(skip) + "\n\n# ВИМІРИ\n" + measures(Path(args[0])))


if __name__ == "__main__":
    main()
