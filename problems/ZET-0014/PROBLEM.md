# ZET-0014 — Nested Quadrature and Certified Error

- Status: paused (parked candidate).
- Field: Numerical analysis.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M057: Nested riemann sum: While taking a riemann sum, use another riemann to calculate the error of the raw sum

## Proposed mathematical question

Can multilevel or nested Riemann sums provide a rigorous error estimate for an integral?

## Candidate formalization

For an integral over [a,b], define Q_k using a specified nested quadrature grid and consider estimators derived from Q_(k+1)-Q_k. Determine assumptions under which a computable estimator bounds |I-Q_k|, and construct failure cases without those assumptions.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

A smooth nonnegative bump supported between all finitely sampled nodes can make both sample sums zero while its integral is positive. Agreement of two nested sums alone is not a certificate. For Lipschitz functions, mesh-size error bounds give a baseline; adaptive quadrature and extrapolation are established topics.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Begin with Lipschitz or C² function classes and a known derivative bound. Compare rigorous upper bounds with heuristic difference estimates; preserve adversarial examples.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
