# ZET-0078 — General Syntactic Duality

- Status: paused (parked candidate).
- Field: Algebra · Mathematical logic.
- Owner authorization: historical excavation and curated intake only, 2026-12-03 local date; no research execution authorized.
- Source: math-research lines 140–167; [excavation ledger](../../audit/2026-12-03-historical-excavation/CONSOLIDATION.tsv), [candidate comparison](../../audit/2026-12-03-historical-excavation/CANDIDATE-COMPARISON.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivation and provenance

Historical motivations include “Theorems and their dual theorems”, “Dual[Dual] = Identity” and “What is the dual of a number?” ([pinned source](https://github.com/sguzman/math-research/blob/704b140efc5760d1e60380cf95727619cc9ee2bc/README.md#L140-L167)). The source also mentions projective and categorical duality; these are not assumed equivalent.

## Proposed question

Under what conditions does an involutive transformation of a typed expression grammar preserve or reverse a specified semantic relation and transfer valid statements?

## Candidate formalization

Fix a many-sorted term grammar with a signature involution, compatible type mapping and specified model semantics. Extend dual recursively to terms and formulas, possibly reversing argument order where stipulated. Require D²=id and explicitly define the relation between interpretation of a term and its dual.

Agent-proposed reconstruction, not a claim that the owner specified these exact definitions.

## Preliminary context and limitations

Commutativity, symmetry, self-duality and involution are different notions. Boolean De Morgan duality and categorical opposites illustrate different established dualities. A syntactic involution need not preserve truth without a corresponding model transformation. ZET-0070 specializes to combinator bases; this question concerns general typed grammar and semantics.

No novelty claim, literature audit, executed experiment, independently verified theorem or checked formal proof is asserted. Historical scratch cells are not verified results.

## Possible first bounded task (not authorized)

If resumed, choose Boolean algebra or a tiny typed equational language, define the dual map, test involution and semantic preservation, and isolate counterexamples to overly broad historical claims.

## Disposition

Intake complete (1/5 milestones); all subsequent milestones parked. No implementation or external publication authorized. No obligation to resume.
