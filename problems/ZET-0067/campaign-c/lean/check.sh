#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out="$(mktemp)"
trap 'rm -f "$out"' EXIT
lean --version
timeout 60s lake env lean Economics.lean 2>&1 | tee "$out"
if grep -E 'sorryAx|declaration uses .sorry.' "$out"; then
  echo "Unacceptable admitted proof" >&2; exit 1
fi
for theorem in scaled_stock_deviation positive_deficit_step two_period_prefix priority_upper_bound priority_fills_reserve segregated_capacity pool_reserve_bound pool_quote_bound uniform_cost uniform_resource_bound capacity_frontier quote_not_execution_witness shared_reserve_witness terminal_solvency_witness; do
  grep -E "^'Zetesis\\.Economics\\.${theorem}' (depends on axioms:|does not depend on any axioms)" "$out" >/dev/null
done
while IFS= read -r line; do
  axioms="${line#*depends on axioms: }"
  axioms="${axioms//[\[\],]/ }"
  for ax in $axioms; do
    case "$ax" in propext|Quot.sound|Classical.choice) ;; *) echo "Unexpected axiom: $ax" >&2; exit 1;; esac
  done
done < <(grep 'depends on axioms:' "$out")
echo "14 theorem audit entries present; no unexpected axioms."
