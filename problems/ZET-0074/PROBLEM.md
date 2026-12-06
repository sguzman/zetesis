# ZET-0074 — Generating-Function Structural Signatures

- Status: paused (parked candidate).
- Field: Discrete analysis · Sequence reconstruction.
- Owner authorization: historical excavation and curated intake only, 2026-12-03 local date; no research execution authorized.
- Source: H13; [excavation ledger](../../audit/2026-12-03-historical-excavation/CONSOLIDATION.tsv), [candidate comparison](../../audit/2026-12-03-historical-excavation/CANDIDATE-COMPARISON.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivation and provenance

Historical [wtf-even-is-this.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/wtf-even-is-this.wls#L5-L175) explores generating functions and denominator roots; [gen-funcs.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/gen-funcs.wls#L259-L271) explores Fibonacci generating-function cells. Only independent non-Collatz material is in scope.

## Proposed question

Under specified recurrence-order and observation bounds, which rational generating-function signatures identify a sequence or its recurrence, and how sensitive is recovery to finite or perturbed samples?

## Candidate formalization

For a sequence over Q, write A(z)=Σ a_k z^k=P(z)/Q(z), Q(0)=1, with coprime numerator/denominator and explicit degree bounds. Compare exact prefix reconstruction, denominator roots and recurrence coefficients. Define perturbations separately over R or C.

Agent-proposed reconstruction, not a claim that the owner specified these exact definitions.

## Preliminary context and limitations

Rational generating functions correspond to eventually constant-coefficient linear recurrences. Without a class restriction, finite prefixes cannot identify infinite sequences. Pole multiplicities matter; roots of a finite digit polynomial are not evidence of integer divisors. Distinct from local Gaussian probes and approximation (ZET-0003/0013).

No novelty claim, literature audit, executed experiment, independently verified theorem or checked formal proof is asserted. Historical scratch cells are not verified results.

## Possible first bounded task (not authorized)

If resumed, establish an exact finite-prefix reconstruction baseline for bounded degrees, generate ambiguity examples outside the bound, and compare stability with established recurrence-recovery methods.

## Disposition

Intake complete (1/5 milestones); all subsequent milestones parked. No implementation or external publication authorized. No obligation to resume.

## Coefficient dynamics program intake — 2026-12-06

Owner approved preserving these selected directions as future tracks of this existing problem, not resuming it or authorizing a campaign. Existing status, milestones and completed evidence remain unchanged.

- 11. Integer sequence transformations — Represent sequences using generating functions and derive formulas for repeated sequence transformations.

Related: [ZET-0083](../ZET-0083/PROBLEM.md), [ZET-0091](../ZET-0091/PROBLEM.md), [ZET-0096](../ZET-0096/PROBLEM.md), [ZET-0097](../ZET-0097/PROBLEM.md). [Program index](../../docs/research-programs/coefficient-dynamics/README.md) · [complete selection ledger](../../docs/research-programs/coefficient-dynamics/INTAKE.tsv). No new research or website publication.
