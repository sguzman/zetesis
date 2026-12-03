# ZET-0014 — Nested Quadrature and Certified Error

- Status: formalizing (Campaign A setup; A01 ready).
- Field: Numerical analysis.
- Owner authorization: historical intake 2026-12-02; explicitly resumed 2026-12-03 for bounded mathematical research, Lean verification and a paper.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: A01, freeze nested residual quadrature specification.
- Research budget: bounded CPU-only campaign; see CAMPAIGN.md.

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

## 2026-12-03 — Campaign A activation and bounded setup

Owner explicitly requested development of this historical nested Riemann-sum idea, including formalization, research, Lean and a paper. Original M057 line reopened and verified at pinned source commit. Proposed local residual refinement on uniform left grids, exact identity and Lipschitz certificate targets, and a finite-sample obstruction. Six packages defined, with isolated Lean verification and concise manuscript as explicit deliverables. No new proof or literature review undertaken; proposed statements unverified. Local PATH checked: no Lean/Lake/elan/Nix/Rust tools; latexmk/pdflatex present. Hosted CI is candidate for actual Lean verification. A01 ready on next continuation; progress 1/5, formalizing. Other 69 topics parked. No external submission authorized.

[Campaign](CAMPAIGN.md) · [Candidate model](MODEL.md) · [Queue](QUEUE.tsv) · [Claims](CLAIMS.tsv) · [Handoff](HANDOFF.md)
