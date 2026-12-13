#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out="$(mktemp)"
trap 'rm -f "$out"' EXIT
lean --version
timeout 60s lake env lean EntitlementIdentity.lean 2>&1 | tee "$out"
if grep -E 'sorryAx|declaration uses .sorry.' "$out"; then
  echo "Unacceptable admitted proof" >&2; exit 1
fi
for theorem in settle_mem settle_replay settle_idempotent old_members_preserved rotation_key period_distinct independent_slot_distinct two_keys_settle event_accounting balanced_error_witness before_entry at_exit historical_rate correction_delta identifier_link_monotone scope_distinct fault_threshold_bound affirmative_rule conflict_defers unanimity_abstention; do
  grep -E "^'Zetesis\\.EntitlementIdentity\\.${theorem}' (depends on axioms:|does not depend on any axioms)" "$out" >/dev/null
done
while IFS= read -r line; do
  axioms="${line#*depends on axioms: }"
  axioms="${axioms//[\[\],]/ }"
  for ax in $axioms; do
    case "$ax" in propext|Quot.sound|Classical.choice) ;; *) echo "Unexpected axiom: $ax" >&2; exit 1;; esac
  done
done < <(grep 'depends on axioms:' "$out")
echo "20 theorem audit entries present; no unexpected axioms."
