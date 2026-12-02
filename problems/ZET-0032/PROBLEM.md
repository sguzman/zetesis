# ZET-0032 — Static Assurance and Runtime Integrity

- Status: paused (parked draft).
- Field: Formal methods · Program verification.
- Owner authorization: historical CS-note audit and draft reconstruction only, 2026-12-02. No research execution authorized.
- Source: [original file](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/cs.md), [complete audit](../../audit/2026-12-02-cs-notes/README.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original curiosities (verbatim)

- CS006: Using smart and comprehensive compiler to verify integrity of runetime process

## Proposed question

Which properties of runtime execution can be established statically, and which require runtime checks or explicit environmental assumptions?

## Candidate formalization

Let a program define a transition system (S,→,s₀). Define safety property I:S→Prop, invariant proof obligations I(s₀) and ∀s,t,I(s)∧s→t⇒I(t). For trace-dependent properties augment state with a finite monitor. Distinguish verified source-level transitions, compiler preservation, external input contracts, and runtime enforcement. Study a finite or restricted language in which a checker can either certify an invariant or emit residual runtime guards. Require soundness of accepted certificates under explicitly stated assumptions.

## Preliminary context and limitations

[On Safety Properties and Their Monitoring](https://doi.org/10.7561/SACS.2012.2.327) provides foundational context for trace monitoring. Static analysis, proof-carrying code, model checking and runtime verification are relevant existing areas. No complete terminating analyzer decides arbitrary nontrivial semantic properties of all Turing-complete programs. A type-safe program is not necessarily correct, and a verified source property is not automatically a guarantee against hardware faults, compromised execution or arbitrary external behavior. Safety is distinct from liveness and termination.

The question, definitions and baseline are proposed interpretations, not historical claims or an audited literature review. No novelty claim, checked proof, implementation or experiment is asserted.

## Possible first bounded task (not authorized)

Use a finite transition system or simple typed imperative calculus. Prove invariant preservation and correctness of a residual guard; compare false-positive rejection and coverage. Define the threat/environment model before making any claim of runtime integrity. Related: ZET-0001 and ZET-0029.

## Disposition

Intake complete (1/5). All subsequent milestones parked; no obligation to resume. Website publication deferred.
