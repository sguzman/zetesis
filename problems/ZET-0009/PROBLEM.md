# ZET-0009 — Space-Filling Curves and Hitting Times

- Status: paused (parked candidate).
- Field: Geometry · Algorithms.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M024: Curve-filling (space filling) curve
- M035: Function that spits out number of rounds needed for a space curve to hit a random (a,b) in R^2

## Proposed mathematical question

Can a space-filling traversal provide useful quantitative guarantees for reaching a target region?

## Candidate formalization

Fix a specific Hilbert or Peano construction and its finite-resolution cell traversal. For a target dyadic cell define the first traversal index that visits it. Investigate worst-case, distributional or locality bounds and the relationship to the limiting continuous surjection.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

A continuous space-filling curve can cover a square, but sampling finitely many parameter values does not hit every exact point. 'Number of rounds' must refer to a specified refinement, sampling or traversal model. A fixed enumeration of grid cells is a baseline, not by itself a novel result.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Define a finite traversal precisely, derive hitting-index bounds for cells and neighborhoods, and distinguish exact real targets from finite-resolution targets.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
