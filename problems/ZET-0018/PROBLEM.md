# ZET-0018 — Complex Representations of Curve Geometry

- Status: paused (parked candidate).
- Field: Complex analysis · Differential geometry.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M039: f[x]+f'[x] I
- M040: f[x]+ ArcCurvature[{x,f[x]},x] I
- M050: using complex numbers to model curvature
- M068: Destructuring a real curve into holomorphic function. Re[f(x)] is scaling and Im[f(x)] is rotation

## Proposed mathematical question

Can complex-valued encodings of real curves provide useful descriptions of tangent, curvature and deformation?

## Candidate formalization

For a planar arc-length-parametrized C² curve z(s) in C, define its complex tangent T=z'(s) and signed curvature κ through T'=iκT. Compare this with graph encodings f+i f' and f+i curvature. Ask what information each encoding preserves and what reconstruction is possible.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

A smooth function is not automatically the restriction of a holomorphic function; restrictions along a real interval must be real analytic. Real and imaginary parts of a holomorphic function on an open domain obey Cauchy–Riemann constraints. Complex multiplication can encode planar rotation and scaling, but a general complex-valued encoding is not automatically a holomorphic extension.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Start with lines, circles and regular graphs, distinguish complex-valued data from holomorphic functions, and compare with the curvature approximation problem ZET-0004.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
