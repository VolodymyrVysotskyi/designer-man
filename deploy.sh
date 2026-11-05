#!/usr/bin/env bash
# Публічний деплой вʼювера на Vercel (designer-man.vercel.app).
# Публікується лише dist/index.html — база знань без ревʼю чужих сайтів і без сирих файлів репозиторію.
set -euo pipefail
cd "$(dirname "$0")"
python3 viewer/build.py --public --out dist/index.html
cd dist
vercel deploy --prod --yes
