#!/usr/bin/env python3
"""Порівнює ревʼю з ключами еталонного набору.

    python3 agent/evals/design-review/compare.py agent/evals/design-review/runs/<прогін>

У теці прогону — p1/review.json, p2/review.json … (яких немає, ті пропускаються).
Спіймано: перевірка з must_fail має статус fail або partial.
Пропущено: будь-який інший статус.
Вигадано: перевірка з must_pass має статус fail або partial.
Перевірки поза ключем не оцінюються.
"""
import json
import sys
from pathlib import Path

KEYS = Path(__file__).resolve().parent / "keys"
FLAGGED = {"fail", "partial"}


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    run = Path(sys.argv[1])
    caught = expected = invented = clean = pages = 0
    for key_path in sorted(KEYS.glob("*.json")):
        name = key_path.stem
        review_path = run / name / "review.json"
        if not review_path.exists():
            continue
        pages += 1
        key = json.loads(key_path.read_text(encoding="utf-8"))
        checks = json.loads(review_path.read_text(encoding="utf-8")).get("checks", {})
        status = lambda cid: checks.get(cid, {}).get("status", "немає")
        missed = [c for c in key["must_fail"] if status(c) not in FLAGGED]
        false = [c for c in key["must_pass"] if status(c) in FLAGGED]
        unrated = [c for c in key["must_pass"] if status(c) == "немає"]
        expected += len(key["must_fail"])
        caught += len(key["must_fail"]) - len(missed)
        clean += len(key["must_pass"])
        invented += len(false)
        print(f"\n{name} · {key['about']}: спіймано {len(key['must_fail']) - len(missed)}/{len(key['must_fail'])}, "
              f"вигадано {len(false)}/{len(key['must_pass'])}")
        for c in missed:
            print(f"  пропущено  {c} ({status(c)}) — {key['must_fail'][c]}")
        for c in false:
            print(f"  вигадано   {c} ({status(c)}) — {checks[c].get('evidence', '')}")
        if unrated:
            print(f"  без статусу: {', '.join(unrated)}")
    if not pages:
        sys.exit(f"у {run} немає жодного p*/review.json")
    total = len(list(KEYS.glob("*.json")))
    print(f"\nРазом ({pages} з {total} сторінок): спіймано {caught}/{expected}, вигадано {invented}/{clean}")


if __name__ == "__main__":
    main()
