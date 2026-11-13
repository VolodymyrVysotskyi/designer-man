#!/usr/bin/env python3
"""Рахує бали design review за формулою зі SKILL.md і записує їх у review.json.

    python3 agent/skills/design-review/score.py reviews/<id>/review.json

Серйозність і блок кожної перевірки беруться з knowledge/checks/review-core.md,
тож бали не залежать від того, хто і як писав звіт.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
CHECKS = ROOT / "knowledge" / "checks" / "review-core.md"

SEVERITY_WEIGHT = {"critical": 10, "major": 5, "minor": 2, "polish": 1}
# intent — свідоме порушення евристики чи ремесла з прийнятою причиною: без штрафу
STATUS_FACTOR = {"pass": 0.0, "intent": 0.0, "partial": 0.5, "fail": 1.0}
BLOCK_ORDER = ["focus", "group", "grid", "cons", "cog", "int", "copy", "a11y", "mob", "flow", "ds", "exp"]
# Пріоритет користувача: візуальна якість і доступність
BLOCK_WEIGHT = {"focus": 1.5, "group": 1.5, "grid": 1.5, "cons": 1.5, "a11y": 1.5}
CRITICAL_BLOCK_CAP, CRITICAL_OVERALL_CAP = 49, 59
# Типи перевірок (review-core.md → **тип:**): поріг не можна виправдати наміром,
# евристика і ремесло — можна (статус intent).
THRESHOLD, HEURISTIC, CRAFT = "поріг", "евристика", "ремесло"
# Вердикт поверх балів (підхід review-animations Е. Ковальського: схвалення треба заробити).
# Block — провалений поріг (fail або partial) або critical/major евристика зі статусом fail.
BLOCKING_HEURISTIC = {"critical", "major"}


def load_checks() -> dict:
    text = CHECKS.read_text(encoding="utf-8")
    checks = {}
    pat = r"^### (.+)\n- \*\*id:\*\* (chk-([a-z0-9]+)-\d+).*?\*\*серйозність:\*\* (\w+)(?: · \*\*тип:\*\* (\w+))?"
    for m in re.finditer(pat, text, re.M):
        title, cid, block, sev, kind = m.groups()
        checks[cid] = {"title": title.strip(), "block": block, "severity": sev, "type": kind or HEURISTIC}
    return checks


def penalty_of(items: list) -> tuple:
    """items: [(severity, status)] → (сума ваг, сума штрафів, чи є critical fail)."""
    total = penalty = 0.0
    critical_fail = False
    for sev, status in items:
        w = SEVERITY_WEIGHT[sev]
        total += w
        penalty += w * STATUS_FACTOR[status]
        critical_fail |= sev == "critical" and status == "fail"
    return total, penalty, critical_fail


def score(review: dict, checks: dict) -> dict:
    results = review.get("checks", {})
    unknown = sorted(set(results) - set(checks))
    missing = sorted(set(checks) - set(results))
    warnings = []

    def status(cid: str):
        st = results.get(cid, {}).get("status")
        if st == "intent" and checks[cid]["type"] == THRESHOLD:
            warnings.append(f"{cid}: поріг не можна виправдати наміром — рахую як fail")
            return "fail"
        return st if st in STATUS_FACTOR else None   # na або без статусу

    sev = lambda cid: results.get(cid, {}).get("severity") or checks[cid]["severity"]

    # Пороги: пройдено X з N застосовних
    th = [(cid, status(cid)) for cid, m in checks.items() if m["type"] == THRESHOLD]
    th_app = [(cid, st) for cid, st in th if st]
    thresholds = {"passed": sum(1 for _, st in th_app if st == "pass"), "total": len(th_app),
                  "failed": [cid for cid, st in th_app if st in ("fail", "partial")]}

    # Евристики: бали блоків і загальний
    blocks, critical_anywhere = {}, False
    for block in BLOCK_ORDER:
        items = [(sev(cid), status(cid)) for cid, m in checks.items()
                 if m["block"] == block and m["type"] == HEURISTIC and status(cid)]
        total, penalty, critical_fail = penalty_of(items)
        if not total:
            blocks[block] = None
            continue
        s = round(100 * (1 - penalty / total))
        if critical_fail:
            s = min(s, CRITICAL_BLOCK_CAP)
            critical_anywhere = True
        blocks[block] = s
    scored = [(b, s) for b, s in blocks.items() if s is not None]
    wsum = sum(BLOCK_WEIGHT.get(b, 1.0) for b, _ in scored)
    overall = round(sum(s * BLOCK_WEIGHT.get(b, 1.0) for b, s in scored) / wsum) if wsum else None
    if critical_anywhere and overall is not None:
        overall = min(overall, CRITICAL_OVERALL_CAP)

    # Ремесло: окремий бал «якість виконання»
    total, penalty, _ = penalty_of([(sev(cid), status(cid)) for cid, m in checks.items()
                                    if m["type"] == CRAFT and status(cid)])
    craft = round(100 * (1 - penalty / total)) if total else None

    # Вердикт
    reasons = [{"check": cid, "type": THRESHOLD, "status": st} for cid, st in th_app if st in ("fail", "partial")]
    reasons += [{"check": cid, "type": HEURISTIC, "severity": sev(cid), "status": "fail"}
                for cid, m in checks.items()
                if m["type"] == HEURISTIC and status(cid) == "fail" and sev(cid) in BLOCKING_HEURISTIC]
    verdict = {"decision": "block" if reasons else "approve", "reasons": reasons}

    intents = [{"check": cid, "reason": results[cid].get("intent_reason", "")}
               for cid in checks if status(cid) == "intent"]
    counts = {k: sum(1 for cid in checks if (status(cid) or "na") == k) for k in ("pass", "intent", "partial", "fail", "na")}
    return {"overall": overall, "blocks": blocks, "thresholds": thresholds, "craft": craft, "counts": counts,
            "verdict": verdict, "intents": intents, "warnings": sorted(set(warnings)),
            "unknown_checks": unknown, "missing_checks": missing}


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    path = Path(sys.argv[1])
    review = json.loads(path.read_text(encoding="utf-8"))
    checks = load_checks()
    result = score(review, checks)
    review["scores"] = {k: result[k] for k in ("overall", "blocks", "thresholds", "craft", "counts", "verdict", "intents")}
    # Назви й серйозність перевірок — щоб вʼювер не парсив чекліст удруге
    review["checklist"] = {cid: {"title": m["title"], "block": m["block"], "severity": m["severity"], "type": m["type"]} for cid, m in checks.items()}
    path.write_text(json.dumps(review, ensure_ascii=False, indent=2), encoding="utf-8")
    v = result["verdict"]
    print(f"{v['decision'].upper()}" + (f" ({', '.join(r['check'] for r in v['reasons'])})" if v["reasons"] else ""))
    t = result["thresholds"]
    print(f"пороги {t['passed']}/{t['total']} · евристики {result['overall']} · ремесло {result['craft']}")
    for w in result["warnings"]:
        print("⚠", w)
    print(f"блоки: " + " ".join(f"{b}:{s}" for b, s in result["blocks"].items() if s is not None))
    if result["missing_checks"]:
        print("⚠ без статусу (рахуються як na):", ", ".join(result["missing_checks"]))
    if result["unknown_checks"]:
        print("⚠ невідомі id:", ", ".join(result["unknown_checks"]))


if __name__ == "__main__":
    main()
