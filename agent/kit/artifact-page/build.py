#!/usr/bin/env python3
"""build.py <сторінка.src.html> <вихід.html>
Джерело: <title>, <meta name="claude:search">, далі лише вміст <main class="k-page">…</main>.
Скрипт додає doctype, шрифт Geist (data:), kit.css і kit.js. Вихід самодостатній."""
import base64, pathlib, re, sys
here = pathlib.Path(__file__).resolve().parent
src, out = sys.argv[1], sys.argv[2]
body = pathlib.Path(src).read_text(encoding="utf-8")
ranges = {
    "cyrillic": "U+301,U+400-45F,U+490-491,U+4B0-4B1,U+2116",
    "cyrillic-ext": "U+462-463,U+46A-46B,U+472-475,U+492-4FF,U+20B4",
    "latin": "U+0000-00FF,U+131,U+152-153,U+2BB-2BC,U+2C6,U+2DA,U+2DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212",
    "latin-ext": "U+100-2BA,U+2BD-2C5,U+1E00-1E9F,U+1EF2-1EFF",
}
faces = "".join(
    "@font-face{font-family:Geist;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}"
    % (base64.b64encode((here / "fonts" / f"geist-{n}-wght-normal.woff2").read_bytes()).decode(), r)
    for n, r in ranges.items())
head = "".join(re.findall(r"<title>.*?</title>|<meta [^>]*>", body, re.S))
body = re.sub(r"<title>.*?</title>\s*|<meta [^>]*>\s*", "", body, flags=re.S)
html = ('<!DOCTYPE html>\n<html lang="uk">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
        + head + "\n<style>" + faces + "\n" + (here / "kit.css").read_text(encoding="utf-8") + "</style>\n</head>\n<body>\n"
        + body + "\n<script>\n" + (here / "kit.js").read_text(encoding="utf-8") + "</script>\n</body>\n</html>\n")
pathlib.Path(out).write_text(html, encoding="utf-8")
print(out, len(html) // 1024, "KB")
