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
STATUS_FACTOR = {"pass": 0.0, "partial": 0.5, "fail": 1.0}
BLOCK_ORDER = ["focus", "group", "grid", "cons", "cog", "int", "copy", "a11y", "mob", "flow", "ds", "exp"]
# Пріоритет користувача: візуальна якість і доступність
BLOCK_WEIGHT = {"focus": 1.5, "group": 1.5, "grid": 1.5, "cons": 1.5, "a11y": 1.5}
CRITICAL_BLOCK_CAP, CRITICAL_OVERALL_CAP = 49, 59


def load_checks() -> dict:
    text = CHECKS.read_text(encoding="utf-8")
    checks = {}
    for m in re.finditer(r"^### (.+)\n- \*\*id:\*\* (chk-([a-z0-9]+)-\d+).*?\*\*серйозність:\*\* (\w+)", text, re.M):
        title, cid, block, sev = m.groups()
        checks[cid] = {"title": title.strip(), "block": block, "severity": sev}
    return checks


def score(review: dict, checks: dict) -> dict:
    results = review.get("checks", {})
    unknown = sorted(set(results) - set(checks))
    missing = sorted(set(checks) - set(results))
    blocks, critical_anywhere = {}, False
    for block in BLOCK_ORDER:
        total = penalty = 0.0
        critical_fail = False
        for cid, meta in checks.items():
            if meta["block"] != block:
                continue
            r = results.get(cid, {})
            status = r.get("status")
            if status not in STATUS_FACTOR:  # na або без статусу
                continue
            sev = r.get("severity") or meta["severity"]
            w = SEVERITY_WEIGHT[sev]
            total += w
            penalty += w * STATUS_FACTOR[status]
            if sev == "critical" and status == "fail":
                critical_fail = True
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
    counts = {k: sum(1 for r in results.values() if r.get("status") == k) for k in ("pass", "partial", "fail", "na")}
    return {"overall": overall, "blocks": blocks, "counts": counts, "unknown_checks": unknown, "missing_checks": missing}


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    path = Path(sys.argv[1])
    review = json.loads(path.read_text(encoding="utf-8"))
    checks = load_checks()
    result = score(review, checks)
    review["scores"] = {k: result[k] for k in ("overall", "blocks", "counts")}
    # Назви й серйозність перевірок — щоб вʼювер не парсив чекліст удруге
    review["checklist"] = {cid: {"title": m["title"], "block": m["block"], "severity": m["severity"]} for cid, m in checks.items()}
    path.write_text(json.dumps(review, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"overall {result['overall']} · " + " ".join(f"{b}:{s}" for b, s in result["blocks"].items() if s is not None))
    if result["missing_checks"]:
        print("⚠ без статусу (рахуються як na):", ", ".join(result["missing_checks"]))
    if result["unknown_checks"]:
        print("⚠ невідомі id:", ", ".join(result["unknown_checks"]))


if __name__ == "__main__":
    main()
