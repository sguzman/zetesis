# ZET-0015 — Distributional Zero Detection and Root Counting

- Status: paused (parked candidate).
- Field: Analysis · Distributions.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M058: Using the Dirac Delta function as a zero-detector. Feed it a formula that = 0. Integrate it dirac delta function; then what results is a step function that takes a step function that takes a step at every 0

## Proposed mathematical question

How can an integral involving a Dirac delta detect or count roots, including difficult or multiple roots?

## Candidate formalization

For a smooth real f with finitely many simple zeros r in a compact interval, investigate the distribution δ(f(x)) and cumulative count N(t) obtained from integrating |f'(x)|δ(f(x)) over a region. Set endpoint conventions and explore regularization or multiplicity handling.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

At isolated simple zeros the standard change-of-variables identity is δ(f(x))=∑δ(x-r)/|f'(r)|, so the unweighted integral does not generally count roots. Multiplying by |f'| yields unit weights for simple zeros. For f(x)=x² at 0, the simple-root formula does not apply.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Begin with simple-root examples and carefully defined mollified deltas. Determine when an approximation converges and what additional information is needed for multiple or nonisolated zeros.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
