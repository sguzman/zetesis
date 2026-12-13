#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
out="$(mktemp)"
trap 'rm -f "$out"' EXIT
node --version
for n in 02 03 04 05; do
  timeout 60s node "scripts/e${n}_grid.js" > "$out"
  cmp "results/E${n}-grid.json" "$out"
  echo "E${n} byte-identical reproduction passed"
  node -e 'const x=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")); console.log("assertions="+x.assertions)' "$out"
done
