# ZET-0004 — Curvature, Information and Polygonal Approximation

- Status: paused (parked candidate).
- Field: Geometry · Approximation theory.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M013: Multiplying by x as inbuing of curvature
- M014: All single-term polynomials have complete curvature of 2
- M015: Curvature as a measure of information
- M016: Curvature as a program to steer function
- M030: Curves are an infinite series of linear terms
- M031: The more curvy, the more linear terms is needed to duplicated it

## Proposed mathematical question

Can curvature control the complexity of approximating a curve by finitely many straight segments?

## Candidate formalization

For regular C² planar curves on a compact interval, define N_epsilon as the minimum number of segments in a polygonal approximation within a chosen error metric. Investigate upper and lower bounds in terms of arc length, curvature, and its distribution. Specify whether information means approximation complexity or coding length.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

For a graph f, total absolute curvature on [a,b] is ∫|f''|/(1+f'²) dx. Under this convention the graph of x² on the whole real line has total curvature π, not 2; constant and linear monomials have zero curvature. The historical phrase 'complete curvature' is undefined and could mean another normalization. Multiplication by x does not generally increase curvature.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Begin with line segments, circular arcs and graphs with bounded second derivative. Use a precise distance such as uniform graph error before extending to geometric distances. Preserve both counterexamples and positive bounds.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
