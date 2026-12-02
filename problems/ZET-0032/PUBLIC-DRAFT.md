## Motivation and candidate question

Which properties of runtime execution can be established statically, and which require runtime checks or explicit environmental assumptions?

## Proposed mathematical starting point

Let a program define a transition system (S,→,s₀). Define safety property I:S→Prop, invariant proof obligations I(s₀) and ∀s,t,I(s)∧s→t⇒I(t). For trace-dependent properties augment state with a finite monitor. Distinguish verified source-level transitions, compiler preservation, external input contracts, and runtime enforcement. Study a finite or restricted language in which a checker can either certify an invariant or emit residual runtime guards. Require soundness of accepted certificates under explicitly stated assumptions.

## Preliminary context

[On Safety Properties and Their Monitoring](https://doi.org/10.7561/SACS.2012.2.327) provides foundational context for trace monitoring. Static analysis, proof-carrying code, model checking and runtime verification are relevant existing areas. No complete terminating analyzer decides arbitrary nontrivial semantic properties of all Turing-complete programs. A type-safe program is not necessarily correct, and a verified source property is not automatically a guarantee against hardware faults, compromised execution or arbitrary external behavior. Safety is distinct from liveness and termination.

## Status

Parked candidate. Intake only; no novelty or formal verification claim.
