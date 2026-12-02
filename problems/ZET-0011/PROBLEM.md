# ZET-0011 — Linear Homotopy, Invertibility and Semigroup Laws

- Status: paused (parked candidate).
- Field: Topology · Operator theory.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M081: When does linear homotopy allow homeomorphism?
- M090: Linear homotopy as a semigroup of bounded linear operators

## Proposed mathematical question

When does linear interpolation between maps preserve invertibility, and when can it be interpreted as a semigroup?

## Candidate formalization

Given f,g between suitable real vector spaces, consider H_t=(1-t)f+t g for t in [0,1]. Find sufficient conditions for H_t to remain a homeomorphism. For bounded linear A, test T_t=I+t(A-I) against the additive semigroup law for s,t≥0 with s+t≤1.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

On a real interval, strictly increasing continuous endpoint-preserving self-homeomorphisms interpolate to another such homeomorphism. In R², id and -id are homeomorphisms but their midpoint is the zero map. For T_t, the difference T_sT_t-T_(s+t)=st(A-I)^2, so the linear path is generally not a semigroup.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Formalize low-dimensional examples and sufficient conditions. Distinguish homotopy from isotopy and semigroup embedding; cross-reference fractional iteration ZET-0005.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
