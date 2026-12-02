# ZET-0020 — An Algebra of Equations and Valid Rewrites

- Status: paused (parked candidate).
- Field: Algebra · Logic.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M025: An equation as a manipulatible algebraic object
- M041: x ^2 == c; algebraic diff between sqrt and div by x

## Proposed mathematical question

Can equations be treated as manipulable objects whose transformations explicitly preserve or refine their solution sets?

## Candidate formalization

Fix a domain and define an equation as a pair of expressions with solution set {x:L(x)=R(x)}. Study transformations equipped with implications or equivalence witnesses, and track assumptions for inverse operations, division, squaring and branch selection.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

Dividing x²=0 by x silently discards the actual solution x=0; over the reals, squaring x=1 admits x=-1 as an extra solution. Taking a square root requires a domain/branch convention. Equational reasoning and verified term rewriting already provide related frameworks.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Start with univariate real equations and transformations annotated by side conditions. Formalize which rules preserve solutions exactly and which generate candidates requiring checking.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
