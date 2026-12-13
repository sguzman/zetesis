#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
out="$(mktemp)"
trap 'rm -f "$out"' EXIT
python3 --version
node --version
timeout 60s python3 scripts/c02_grid.py > "$out"
diff -u results/C02-grid.txt "$out"
echo "C02 reproduced: $(cat "$out")"
for n in 03 04 05; do
  timeout 60s node "scripts/c${n}_grid.js" > "$out"
  diff -u "results/C${n}-grid.txt" "$out"
  echo "C${n} reproduced: $(cat "$out")"
done
