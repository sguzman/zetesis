# ZET-0076 — Competing Impulse Dynamics

- Status: paused (parked candidate).
- Field: Dynamical systems · Hybrid systems.
- Owner authorization: historical excavation and curated intake only, 2026-12-03 local date; no research execution authorized.
- Source: H47; [excavation ledger](../../audit/2026-12-03-historical-excavation/CONSOLIDATION.tsv), [candidate comparison](../../audit/2026-12-03-historical-excavation/CANDIDATE-COMPARISON.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivation and provenance

The 2023 manuscript [Aggression as Behavioral Iteration](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/data/done/aggression-as-iteration-rate/src/index.tex#L256-L292) proposes normalized competing impulse strengths and alternative action thresholds. [Lines 417–450](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/data/done/aggression-as-iteration-rate/src/index.tex#L417-L450) summarize assumptions and empirical questions.

## Proposed question

How do normalization, thresholds, evolution and reset rules influence action selection, deadlock and switching in a finite competing-drive model?

## Candidate formalization

Let x lie in the simplex Δ^{n-1}; action i qualifies when x_i≥θ. Specify a simplex-preserving evolution, explicit reset and tie-breaking, and a rule when no action qualifies. This is an abstract mathematical model, not an empirical or clinical explanation.

Agent-proposed reconstruction, not a claim that the owner specified these exact definitions.

## Preliminary context and limitations

For θ≤1/n some state permits multiple actions; for θ>1/n the uniform state permits none; θ>1/2 gives at most one qualifying action. These are elementary model constraints. Strategic repeated games (ZET-0039) and adaptation contrast dynamics (ZET-0061) differ from the simplex event-selection question. Historical biological assertions are unvalidated.

No novelty claim, literature audit, executed experiment, independently verified theorem or checked formal proof is asserted. Historical scratch cells are not verified results.

## Possible first bounded task (not authorized)

If resumed, choose n=2 or 3 and a bounded deterministic evolution/reset, characterize event existence and ties, then examine periodic switching or deadlock. No human data collection or biological inference.

## Disposition

Intake complete (1/5 milestones); all subsequent milestones parked. No implementation or external publication authorized. No obligation to resume.
