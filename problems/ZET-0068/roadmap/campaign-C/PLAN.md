# Campaign C — Identity, entitlement and beneficiary claims

**State: parked; planning only; execution requires explicit owner authorization.**

## Research question

How can virtual entity accrual be distinguished from the right to claim historical or future balances, without conflating account control with ownership?

## Dependencies and baseline

A complete; B's observation contract preferred; can use A-v1 assumed finality if B is not run.

A05's effective-dated entitlement alternatives, virtual balances and source-scoped entity IDs. Synthetic principals, control assertions and lifecycle events only.

## Work packages and exit criteria

| Package | Investigation | Deliverable and stopping condition |
| --- | --- | --- |
| C01 | Freeze principal, entity, account, control assertion, accrual lot and effective-period semantics; identify conflicting ownership interpretations. | C-SPEC.md; explicit states and competing policy definitions, no final legal entitlement choice. |
| C02 | Compare current-controller, activity-period beneficiary and adjudicated historical claim rules; specify synthetic freshness, binding, revocation and transfer semantics. | C-POLICIES.md; case table including rotation, loss, disputed and unclaimed states. |
| C03 | Specify and implement abstract claim/release state machine with unique claim identity and conservation checks. | C-FIXTURES.tsv, research-only Rust evaluator/tests; executed evidence or explicit blocker. |
| C04 | Enumerate bounded event histories: claim replay, overlapping claims, transfers, revocation, stale assertions and disputed balances. | C-EXPERIMENT.md with reproducible bounded traces and counterexamples; no actual identities. |
| C05 | Analyze privacy, custody and recovery assumptions; compare candidate minimal disclosure models; orient against at most eight primary sources. | C-ASSUMPTIONS.md and C-SOURCES.md; trust/residual-risk matrix and source provenance. |
| C06 | Audit conservation and exclusivity arguments; compare entitlement variants and interface requirements for D/E/G. | C-CONCLUSION.md; unresolved governance/ownership choices and stop. |

## Scope and bounds

No real account challenge, credentials, signing keys, custody, withdrawals, identity lookup or legal determination. No permission to contact third parties.

Apply [roadmap resource ceilings and activation gate](../INDEX.md). Use [candidate obligations](CANDIDATES.md) and [parked queue](QUEUE.tsv). At activation, freeze exact definitions and hypotheses, assign evidence classes, and resolve material owner choices before executing the affected package. Results belong to this campaign; do not retroactively alter A-v1 or its evidence. A new model variant must be separately versioned. Stop after C06, even if all attempted results are negative or blocked. No future campaign is implied by completion.
