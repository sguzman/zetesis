# ZET-0003 — Gaussian Cursor and Local Functional Analysis

- Status: paused (parked candidate).
- Field: Analysis · Integral transforms.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M001: Convolution with $e^{-x^2}$ as a _cursor_
- M002: Convolution $\int{e^{-x^2}f(x)(g(x-t))}dt$ as incremental application of function `f(x)` onto `g(x)` substrate
- M011: Deconstructing a function by dot product of its derivative to other function
- M012: Scanning line across a function with dot product
- M020: Integral transforms extract and count properties of functions
- M074: General Integral transform for destructuring constructed algebraic objects

## Proposed mathematical question

Can Gaussian-windowed correlations recover local features of a function with controllable spatial resolution and stability?

## Candidate formalization

For sigma>0, define G_sigma as a normalized Gaussian. As a candidate repair of the original notation, study C(u,v)=∫G_sigma(t-u) f(t) g(t-v) dt for bounded continuous functions or suitable L² functions. Determine which local features C identifies as sigma varies, and what conditions allow recovery from a family of probes.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

The original item 2 integrates g(x-t) with respect to t while the other factors depend only on x. For integrable g over the whole real line this is merely e^(-x²) f(x) times the integral of g, not localized function composition. A moving integration window or correlation must be specified. Gaussian approximate identities, windowed transforms and inner products are established starting points.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Start with smooth compactly supported f and g=1 on the support; derive localization bounds for Gaussian convolution. Then define what it means for a derivative probe to identify a feature. Do not conflate correlation with function composition.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
