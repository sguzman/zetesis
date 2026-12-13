#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out="$(mktemp)"
trap 'rm -f "$out"' EXIT
lean --version
timeout 60s lake env lean Composition.lean 2>&1 | tee "$out"
if grep -E 'sorryAx|declaration uses .sorry.' "$out"; then
  echo "Unacceptable admitted proof" >&2; exit 1
fi
for theorem in partition_value partition_equal_value normalized_numerators_sum supplement_preserves_baseline grant_currency_isolation settled_family_key_replay sum_zipAdd rounded_allocation_conserves remainder_identity normalized_add_membership_conserves; do
  grep -E "^'Zetesis\\.Composition\\.${theorem}' (depends on axioms:|does not depend on any axioms)" "$out" >/dev/null
done
while IFS= read -r line; do
  axioms="${line#*depends on axioms: }"
  axioms="${axioms//[\[\],]/ }"
  for ax in $axioms; do
    case "$ax" in propext|Quot.sound|Classical.choice) ;; *) echo "Unexpected axiom: $ax" >&2; exit 1;; esac
  done
done < <(grep 'depends on axioms:' "$out")
echo "10 theorem audit entries present; no unexpected axioms."
