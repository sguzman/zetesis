#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
fail() { printf 'ERROR: %s\n' "$*" >&2; exit 1; }

for f in README.md AGENTS.md STATUS.md docs/RESEARCH.md docs/REPRODUCIBILITY.md problems/README.md problems/registry.tsv templates/PROBLEM.md templates/LOG.md flake.nix flake.lock; do
  [[ -s "$f" ]] || fail "missing or empty $f"
done
registry=problems/registry.tsv
awk -F '\t' '
  NR == 1 {
    if ($0 != "id\tstatus\ttitle\tnext_action") { print "Invalid registry header" > "/dev/stderr"; exit 1 }
    next
  }
  NF != 4 || $1 !~ /^ZET-[0-9][0-9][0-9][0-9]$/ || $1 == "ZET-0000" ||
    $2 !~ /^(inbox|formalizing|exploring|proving|paused|concluded|graduated)$/ ||
    $3 !~ /[^[:space:]]/ || $4 !~ /[^[:space:]]/ {
      print "Invalid registry row " NR > "/dev/stderr"; exit 1
  }
  seen[$1]++ { print "Duplicate ID " $1 > "/dev/stderr"; exit 1 }
' "$registry"
while IFS=
  [[ "$id" == id ]] && continue
  for f in PROBLEM.md LOG.md; do
    [[ -s "problems/$id/$f" ]] || fail "missing or empty problems/$id/$f"
  done
done < "$registry"
shopt -s nullglob
for d in problems/*/; do
  id=${d#problems/}
  id=${id%/}
  awk -F '\t' -v id="$id" 'NR > 1 && $1 == id { found=1 } END { exit !found }' "$registry" ||
    fail "unregistered problem directory $d"
done
printf 'Registry structure valid (%s problems).\n' "$(awk 'END { print NR-1 }' "$registry")"
\t' read -r id status title next_action || [[ -n "$id" ]]; do
  [[ "$id" == id ]] && continue
  for f in PROBLEM.md LOG.md; do
    [[ -s "problems/$id/$f" ]] || fail "missing or empty problems/$id/$f"
  done
done < "$registry"
shopt -s nullglob
for d in problems/*/; do
  id=${d#problems/}
  id=${id%/}
  awk -F '\t' -v id="$id" 'NR > 1 && $1 == id { found=1 } END { exit !found }' "$registry" ||
    fail "unregistered problem directory $d"
done
printf 'Registry structure valid (%s problems).\n' "$(awk 'END { print NR-1 }' "$registry")"
