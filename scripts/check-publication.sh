#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
[[ -s _site/index.html ]] || { echo "Build the archive first" >&2; exit 1; }
expected=0
while IFS=$'\t' read -r id status title next_action || [[ -n "$id" ]]; do
  [[ "$id" == id ]] && continue
  [[ -f "problems/$id/PUBLIC.md" ]] || continue
  expected=$((expected+1))
  page="_site/problems/$id/index.html"
  test -s "$page"
  grep -Fq "href=\"problems/$id/\"" _site/index.html
  grep -Fq 'href="../../#problems"' "$page"
  grep -Fq '../../style.css' "$page"
  grep -Fq 'AI-assisted provisional formulation' "$page"
  completed=$(awk -F '\t' '{total += $2} END {print total+0}' "problems/$id/PROGRESS.tsv")
  grep -Fq "Research milestones · $completed/5 ($((completed*20))%)" "$page"
  grep -Fq "value=\"$completed\"" "$page"
done < problems/registry.tsv
actual=$(find _site/problems -mindepth 2 -maxdepth 2 -name index.html -type f | wc -l)
[[ "$actual" -eq "$expected" ]] || { echo "Page count mismatch: $actual != $expected" >&2; exit 1; }
grep -Fq "<strong>$expected</strong><span>Published questions</span>" _site/index.html
printf 'Verified navigation, disclosure and milestone data for all %s public pages.\n' "$expected"
