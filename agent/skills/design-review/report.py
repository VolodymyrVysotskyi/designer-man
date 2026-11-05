#!/usr/bin/env python3
"""Збирає HTML-звіт ревʼю з review.json і capture.json.

    python3 agent/skills/design-review/report.py reviews/<id>

Пише у папку ревʼю:
  report.html           — для локального перегляду (з doctype)
  report.artifact.html  — для публікації як Artifact (без doctype: його додає платформа)
Картинки беруться з повних скриншотів (NN-<vp>-full.png) у тій самій папці.
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
TEMPLATE = HERE / "report-template.html"


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    folder = Path(sys.argv[1]).resolve()
    review = json.loads((folder / "review.json").read_text(encoding="utf-8"))
    capture = json.loads((folder / "capture.json").read_text(encoding="utf-8"))

    widths = {"desktop": 1440, "mobile": 390}
    dims = {}
    for s in capture["screens"]:
        for vp, v in s["viewports"].items():
            dims.setdefault(s["n"], {})[vp] = {"w": v.get("width", widths[vp]), "h": v["pageHeight"], "img": v["full"]}
    review["dims"] = dims

    payload = json.dumps(review, ensure_ascii=False).replace("</", "<\\/")
    title = review.get("title") or review["id"]
    body = TEMPLATE.read_text(encoding="utf-8").replace("/*__DATA__*/null", payload).replace("/*__TITLE__*/", title)
    lang = "en" if review.get("lang") == "en" else "uk"

    (folder / "report.artifact.html").write_text(body, encoding="utf-8")
    local = f'<!doctype html>\n<html lang="{lang}">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"></head>\n<body>\n{body}\n</body>\n</html>\n'
    (folder / "report.html").write_text(local, encoding="utf-8")

    images = sorted({d["img"] for v in dims.values() for d in v.values()})
    print(f"✓ {folder.name}/report.html")
    print("Artifact: file_path=report.artifact.html, files=" + json.dumps({i: str(folder / i) for i in images}, ensure_ascii=False))


if __name__ == "__main__":
    main()
