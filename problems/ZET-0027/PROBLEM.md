# ZET-0027 — Arithmetic Encoding of Formal Syntax

- Status: paused (parked draft).
- Field: Computability · Mathematical logic.
- Owner authorization: draft intake and preliminary mathematical reconstruction only, 2026-12-02.
- Source: [new notes](../../audit/2026-12-02-new-ideas/sources/user-notes.md), [mapping](../../audit/2026-12-02-new-ideas/ideas.tsv).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original intuitions (verbatim)

- N012: required by the previous one. a general way to encode logic as numbers&#x20;

## Proposed question

Which arithmetic encodings of logical syntax make parsing, substitution, proof checking and decoding both faithful and tractable?

## Candidate formalization

Fix a countable effective first-order signature and a grammar, including variable binding conventions. Define an injective code into N for finite syntax trees or strings, e.g. sequence coding or a pairing-based tree code. Define arithmetic operations for negation, conjunction, quantifier formation and capture-avoiding substitution, and specify decidable well-formedness and proof checking for a chosen effective calculus.

## Preliminary context and limitations

Gödel numbering and arithmetization of syntax are established; see [Gödel's Incompleteness Theorems](https://plato.stanford.edu/archives/sum2020/entries/goedel-incompleteness/). An encoding of syntax is not a truth predicate. A decidable proof checker for a fixed effective system does not imply decidable theoremhood or validity. Numerical magnitude of a syntax code is not truth degree. Arbitrary first-order interpretations need not be finitely encoded.

These are preliminary agent-proposed interpretations and mathematical observations. The linked references are starting points located during intake, not a complete literature audit. No novelty claim, independent review, formal proof check or experiment is asserted.

## Possible first bounded task (not authorized)

Compare two explicit encodings by size, compositionality and decoding cost; prove encode/decode round trips and correctness of substitution on a small syntax. Link to semantic compression ZET-0016, arithmetic semantics ZET-0026 and evolution ZET-0029.

## Disposition

Intake complete, 1/5. Formalization, investigation, verification and conclusion not begun. Parked indefinitely. No website publication of this draft without explicit approval.

## Central synthesis — 2026-12-10
The owner activated [ZET-0101](../ZET-0101/PROBLEM.md) for finite representations of unbounded logical computation and exact integral zero detection. This entry remains parked; no separate campaign or progress change.
