#!/usr/bin/env python3
"""Збирає checks у review.json із короткого файлу вердиктів і рахує бали.

    python3 agent/skills/design-review/finish.py REVIEW_DIR/review.json verdicts.json [--single] [--no-ds]

verdicts.json — лише відхилення від «pass»:
{
  "fail":    {"chk-a11y-01": "доказ: число, елемент, вʼюпорт"},
  "partial": {"chk-grid-04": "доказ"},
  "na":      {"chk-mob-04": "причина"},
  "intent":  {"chk-cons-01": "Ефект: … Компенсація: …"},
  "pass":    {"chk-a11y-04": "оцінка за CSS"}          // необовʼязково: лише коли pass треба пояснити
}
Усе, чого немає у файлі, стає pass. Знахідки, сильні сторони й решта полів review.json
лишаються як були. Блоки flow (--single) і ds (--no-ds) стають na автоматично.
Потім запускає score.py.
"""
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from score import load_checks  # noqa: E402


def main() -> None:
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 2:
        sys.exit(__doc__)
    review_path, verdict_path = Path(args[0]), Path(args[1])
    verdicts = json.loads(verdict_path.read_text(encoding="utf-8"))
    review = json.loads(review_path.read_text(encoding="utf-8")) if review_path.exists() else {}
    checks = load_checks()
    auto_na = set()
    if "--single" in sys.argv:
        auto_na.add("flow")
    if "--no-ds" in sys.argv:
        auto_na.add("ds")
    unknown = sorted({c for st in verdicts.values() for c in st} - set(checks))
    if unknown:
        sys.exit(f"невідомі id: {', '.join(unknown)}")
    result = {}
    for cid, meta in checks.items():
        for status in ("fail", "partial", "intent", "na", "pass"):
            if cid in verdicts.get(status, {}):
                note = verdicts[status][cid]
                result[cid] = {"status": status, "evidence": note} if status != "intent" else \
                    {"status": status, "evidence": note, "intent_reason": note}
                break
        else:
            result[cid] = {"status": "na", "evidence": "блок не застосовний"} if meta["block"] in auto_na \
                else {"status": "pass", "evidence": "—"}
    review["checks"] = result
    review_path.write_text(json.dumps(review, ensure_ascii=False, indent=2), encoding="utf-8")
    subprocess.run([sys.executable, str(HERE / "score.py"), str(review_path)], check=True)


if __name__ == "__main__":
    main()
