#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
out="$(mktemp)"
trap 'rm -f "$out"' EXIT
node --version
for n in 02 03 04 05; do
  timeout 60s node "scripts/d${n}_grid.js" > "$out"
  cmp "results/D${n}-grid.json" "$out"
  echo "D${n} byte-identical reproduction passed"
  node -e 'const x=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8")); console.log("assertions="+(x.assertions??x.explicitAssertions))' "$out"
done
