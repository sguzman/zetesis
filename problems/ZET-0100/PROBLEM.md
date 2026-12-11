# ZET-0100 — Analytic Residuals of Logical and Mathematical Conjectures

- Status: paused (parked candidate).
- Field: Logic · Analysis · Generating functions.
- Owner authorization: 2026-12-06, register and cross-reference the agreed research questions only. No general campaign or website publication authorized.
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Motivation and proposed question

Encode counterexamples or unresolved instances of a countable family of mathematical claims as nonnegative residual coefficients. Investigate whether their disappearance can be certified through independently tractable equations, bounds or invariants.

## Candidate formalization (assistant-assisted intake)

For a countable indexed family and a decidable bounded success predicate H_t(n) that is nondecreasing in t and records success by t, set B_t(n)=1-H_t(n), G_t(z)=Σ_{n≥1} B_t(n) z^n for |z|<1. Dominated convergence yields G_inf(z); for any real r∈(0,1), G_inf(r)=0 iff every instance eventually succeeds. The first nonzero coefficient of G_inf locates the least failing index, if any. This is an elementary reformulation, not a decision procedure. More general predicates require separate hypotheses; failure to find a proof does not imply falsity.

## Possible first bounded task (not authorized)

Start with terminating and deliberately nonterminating toy maps, compare exact recurrences and certified tail bounds; seek independently justified sufficient conditions for zero residual or rigorous obstructions. Finite precision cannot rule out arbitrary high-index failures. No general undecidability bypass. Collatz-specific work belongs in sguzman/collatz-research; C06 already established full-support survival equivalences; C11 is the parked natural extension, not a new independent discovery.

## Related research

- [ZET-0006](../ZET-0006/PROBLEM.md)
- [ZET-0029](../ZET-0029/PROBLEM.md)
- [ZET-0028](../ZET-0028/PROBLEM.md)
- [ZET-0072](../ZET-0072/PROBLEM.md)
- [ZET-0074](../ZET-0074/PROBLEM.md)
- [ZET-0099](../ZET-0099/PROBLEM.md)

- [Dedicated Collatz research](https://github.com/sguzman/collatz-research): canonical location of Collatz-specific computations, proofs and future campaign results; see C06 and parked C11. Zetesis retains general method and index only.

No new external literature audit, checked proof, experiment, novelty or conjecture solution claimed.

## Disposition

Intake complete (1/5); subsequent milestones parked. No PUBLIC.md or external publication authorized.

## Central synthesis — 2026-12-10
The owner activated [ZET-0101](../ZET-0101/PROBLEM.md) for finite representations of unbounded logical computation and exact integral zero detection. This entry remains parked; no separate campaign or progress change.
