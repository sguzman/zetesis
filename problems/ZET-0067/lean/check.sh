#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out="$(mktemp)"
trap 'rm -f "$out"' EXIT
lean --version
timeout 60s lake env lean Issuance.lean 2>&1 | tee "$out"
if grep -E 'sorryAx|declaration uses .sorry.' "$out"; then
  echo "Unacceptable admitted proof" >&2; exit 1
fi
for theorem in eligible_grant ineligible_grant scheduled_eq stock_closed fixed_budget_cancel distinct_count_obstruction total_append nested_weak nested_strict equal_duration positive_price_witness unequal_value_witness account_collision_witness; do
  grep -E "^'Zetesis\\.Issuance\\.${theorem}' (depends on axioms:|does not depend on any axioms)" "$out" >/dev/null
done
# Permit only the standard Lean axioms, if any; fail on unexpected dependencies.
while IFS= read -r line; do
  axioms="${line#*depends on axioms: }"
  axioms="${axioms//[\[\],]/ }"
  for ax in $axioms; do
    case "$ax" in propext|Quot.sound|Classical.choice) ;; *) echo "Unexpected axiom: $ax" >&2; exit 1;; esac
  done
done < <(grep 'depends on axioms:' "$out")
echo "13 theorem audit entries present; no unexpected axioms."
