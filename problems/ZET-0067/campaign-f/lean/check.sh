#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out="$(mktemp)"
trap 'rm -f "$out"' EXIT
lean --version
timeout 60s lake env lean DistributiveFairness.lean 2>&1 | tee "$out"
if grep -E 'sorryAx|declaration uses .sorry.' "$out"; then
  echo "Unacceptable admitted proof" >&2; exit 1
fi
for theorem in equal_add_gap relative_gap_cross zero_shortfall two_shortfall_bound uniform_two_floor_bound normalized_residual rounding_complement cohort_duration population_two_periods nested_schedules catchup_monotone discount_witness quote_witness guarded_transfer stock_burn_balance estate_transfer half_retention_low half_retention_high capacity_money capacity_goods capacity_entitlements baseline_shortfall_bound priority_attains target_count_tradeoff prefix_required terminal_not_prefix; do
  grep -E "^'Zetesis\\.DistributiveFairness\\.${theorem}' (depends on axioms:|does not depend on any axioms)" "$out" >/dev/null
done
while IFS= read -r line; do
  axioms="${line#*depends on axioms: }"
  axioms="${axioms//[\[\],]/ }"
  for ax in $axioms; do
    case "$ax" in propext|Quot.sound|Classical.choice) ;; *) echo "Unexpected axiom: $ax" >&2; exit 1;; esac
  done
done < <(grep 'depends on axioms:' "$out")
echo "26 theorem audit entries present; no unexpected axioms."
