# ZET-0033 — Type-System Metamodels and Cross-Language Semantics

- Status: paused (parked draft).
- Field: Type theory · Programming-language metatheory.
- Owner authorization: historical CS-note audit and draft reconstruction only, 2026-12-02. No research execution authorized.
- Source: [original file](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/cs.md), [complete audit](../../audit/2026-12-02-cs-notes/README.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original curiosities (verbatim)

- CS007: Meta programming language environment for types
- CS008: Type theoretical environment to model the type dynamics of other programming languages

## Proposed question

Can different programming-language type systems be specified within one typed metalanguage and compared using precise preservation theorems?

## Candidate formalization

Represent a language L by syntax, typing judgment Γ⊢_L e:τ, operational semantics e→_L e', and a specification of values. Define a candidate metalanguage for expressing such rules, and an interpretation or translation between two small object languages. Ask separately whether a translation preserves typing, simulates evaluation, reflects equivalence, or preserves selected safety properties. Define any notion of “type dynamics” as changes of typing contexts, types, or states under specified reduction or elaboration rules; do not assume a universal definition.

## Preliminary context and limitations

[Ott: Effective tool support for the working semanticist](https://doi.org/10.1145/1291151.1291155) already supports formal specifications of programming languages and generation of proof-assistant definitions. Logical frameworks and proof assistants are relevant established machinery. A generic syntax representation does not itself prove type soundness; two languages may have different effects, subtyping, evaluation orders, or ownership rules. Translating only types can lose semantic information. Existing research must be assessed before claiming novelty.

The question, definitions and baseline are proposed interpretations, not historical claims or an audited literature review. No novelty claim, checked proof, implementation or experiment is asserted.

## Possible first bounded task (not authorized)

Compare simply typed lambda calculus with a small refinement or subtyping calculus in Lean. Encode typing and evaluation rules, prove a restricted translation sound, and record where the translation fails to preserve information. Treat a metaprogramming environment as a possible later implementation, not the starting mathematical result.

## Disposition

Intake complete (1/5). All subsequent milestones parked; no obligation to resume. Website publication deferred.
