## Motivation and candidate question

Can different programming-language type systems be specified within one typed metalanguage and compared using precise preservation theorems?

## Proposed mathematical starting point

Represent a language L by syntax, typing judgment Γ⊢_L e:τ, operational semantics e→_L e', and a specification of values. Define a candidate metalanguage for expressing such rules, and an interpretation or translation between two small object languages. Ask separately whether a translation preserves typing, simulates evaluation, reflects equivalence, or preserves selected safety properties. Define any notion of “type dynamics” as changes of typing contexts, types, or states under specified reduction or elaboration rules; do not assume a universal definition.

## Preliminary context

[Ott: Effective tool support for the working semanticist](https://doi.org/10.1145/1291151.1291155) already supports formal specifications of programming languages and generation of proof-assistant definitions. Logical frameworks and proof assistants are relevant established machinery. A generic syntax representation does not itself prove type soundness; two languages may have different effects, subtyping, evaluation orders, or ownership rules. Translating only types can lose semantic information. Existing research must be assessed before claiming novelty.

## Status

Parked candidate. Intake only; no novelty or formal verification claim.
