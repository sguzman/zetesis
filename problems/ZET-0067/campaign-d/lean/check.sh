#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out="$(mktemp)"
trap 'rm -f "$out"' EXIT
lean --version
timeout 60s lake env lean ProductiveEconomy.lean 2>&1 | tee "$out"
if grep -E 'sorryAx|declaration uses .sorry.' "$out"; then
  echo "Unacceptable admitted proof" >&2; exit 1
fi
for theorem in transfer_conserves trade_goods_conserve guarded_debit grant_independent_of_labor recipe_input_bound recipe_output_balance reuse_rejection supplier_rejection redemption_preserves_surplus covered_issue funding_preserves_coverage no_unfunded_positive_issue cohort_accounting zero_feedback unit_gain double_gain_two_step zero_input_zero_output; do
  grep -E "^'Zetesis\\.ProductiveEconomy\\.${theorem}' (depends on axioms:|does not depend on any axioms)" "$out" >/dev/null
done
while IFS= read -r line; do
  axioms="${line#*depends on axioms: }"
  axioms="${axioms//[\[\],]/ }"
  for ax in $axioms; do
    case "$ax" in propext|Quot.sound|Classical.choice) ;; *) echo "Unexpected axiom: $ax" >&2; exit 1;; esac
  done
done < <(grep 'depends on axioms:' "$out")
echo "17 theorem audit entries present; no unexpected axioms."
