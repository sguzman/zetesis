# ZET-0024 — Weighted Truth and Ordered Arithmetic

- Status: paused (parked draft).
- Field: Mathematical logic · Ordered algebra.
- Owner authorization: draft intake and preliminary mathematical reconstruction only, 2026-12-02.
- Source: [new notes](../../audit/2026-12-02-new-ideas/sources/user-notes.md), [mapping](../../audit/2026-12-02-new-ideas/ideas.tsv).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original intuitions (verbatim)

- N004: the idea of treating number arithmatic as an extension of logic. so a positisive number is "more true" . like the magnitude of the number is its weight or something

## Proposed question

How can truth degrees or evidence weights be represented numerically while preserving explicitly chosen logical laws?

## Candidate formalization

Separate truth degree from evidence strength, probability and counts of witnesses. Candidate truth scale [0,1] with min/max and 1−x, or signed real score s with positive/negative values and zero neutral; use an explicitly chosen order or monotone map into [0,1]. Candidate evidence model on nonnegative numbers or semirings. Test which operations preserve the Boolean endpoints, distributivity, idempotence, negation and implication.

## Preliminary context and limitations

Fuzzy logic and many-valued semantics already study graded truth; see [Fuzzy Logic](https://plato.stanford.edu/archives/spr2017/entries/logic-fuzzy/). Ordinary addition on {0,1} is not OR, since 1+1=2; as a count of witnesses this is meaningful but loses Boolean idempotence. A min/max algebra with 1−x on [0,1] satisfies De Morgan laws but not excluded middle at intermediate values. Truth, confidence, and evidence count are not interchangeable.

These are preliminary agent-proposed interpretations and mathematical observations. The linked references are starting points located during intake, not a complete literature audit. No novelty claim, independent review, formal proof check or experiment is asserted.

## Possible first bounded task (not authorized)

Compare finite Boolean truth, min/max degrees, and natural-number witness counts. State a small axiom set and identify compatible arithmetic and obstructions. Cross-reference ZET-0001, ZET-0017, ZET-0026.

## Disposition

Intake complete, 1/5. Formalization, investigation, verification and conclusion not begun. Parked indefinitely. No website publication of this draft without explicit approval.
