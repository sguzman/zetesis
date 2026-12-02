# ZET-0016 — Semantic Compression and Program Normal Forms

- Status: paused (parked candidate).
- Field: Logic · Programming languages.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M026: Compressed executable that is semantically equivalent to uncompressed
- M027: An expression as a program
- M028: Normalizing a program to a mathematical expression
- M029: All math fields should have some way of uniquely mappings their idiosyncratic algebraic objects back to integers
- M034: Inside a sum is a more expressive language
- M036: Nested operations maximize the expressiveness of the syntax
- M080: Normal form of an expression as the "compressed" symbolic version of un-normalizable variants

## Proposed mathematical question

When can equivalent programs be reduced to compact canonical expressions, and how do syntax and semantics constrain compression?

## Candidate formalization

Choose a finite-expression language (for example polynomials over rationals or finite Boolean functions), a semantics and a size measure. Study canonicalization, equivalence, and minimum-size representations; compare the resulting complexity with evaluation.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

A normal form need not minimize representation size. For unrestricted Turing-complete languages, general semantic equivalence is undecidable. Finite syntactic objects admit integer encodings, but arbitrary real-valued mathematical objects cannot all be injected into N by cardinality alone. Nested syntax is not automatically more expressive.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Start with a decidable DSL and distinguish a canonical representation from optimization. Keep links to ZET-0002 and IntegraX as related but separate work; do not assume all programs admit a compact formula.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.
