# ZET-0013 — Exponential and Harmonic Function Approximation

- Status: paused (parked candidate).
- Field: Analysis · Approximation theory.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M023: Sinify a function
- M056: For every class of functions (harmonics, elliptic, polynomials), there is a function involving the exponent of e that can emulate it to some degree

## Proposed mathematical question

What function classes can be represented or approximated using a constrained family of exponentials or sinusoids, and at what cost?

## Candidate formalization

On compact real intervals, examine approximation of continuous functions by finite sums of e^(kx), with integer k≥0, and compare with trigonometric approximations on suitable periodic domains. Specify norms, allowed parameters and complexity/error bounds.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

Writing u=e^x converts continuous-function approximation on a compact x-interval into polynomial approximation on a compact positive u-interval. This supplies a density baseline by the polynomial approximation theorem, not a novel universal identity. The intended meaning of 'sinify' and 'elliptic' remains ambiguous.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Start with a restricted class and prove or recover density and quantitative approximation estimates. Do not equate uniform approximation with exact representation or global approximation on R.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
