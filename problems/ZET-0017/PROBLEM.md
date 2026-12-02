# ZET-0017 — Order-Encoding and Local–Global Algebra

- Status: paused (parked candidate).
- Field: Algebra · Logic.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M101: Addition as disjoint, additive semantics
- M105: Encoding order-related information in object to achieve commutativity
- M106: Multiplicative properties as local properties and additive properties as global properties
- M110: DeMorgan laws as percolation of global and local properties

## Proposed mathematical question

Can positional information be represented in a commutative substrate without losing the semantics of ordered operations?

## Candidate formalization

Consider words in a free monoid, represented by finite indexed token maps or multisets of position-token pairs. Specify the operations on representations, including the reindexing needed for concatenation. Ask which local/global properties can be expressed through additive aggregation or multiplicative/Boolean tests.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

An injective monoid homomorphism from a noncommutative monoid into a commutative one is impossible: images of ab and ba would agree. Indexed sets can preserve order as data, but their concatenation-like operation must still encode order. For finite predicates, sums count successes, products of 0/1 indicators express universal conjunction, and De Morgan laws relate universal and existential conditions.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Start with words and explicit counterexamples to ordinary commutative aggregation. Then separate commutative storage from noncommutative composition and test the local/global intuition with finite predicates.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
