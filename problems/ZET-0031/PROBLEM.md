# ZET-0031 — Generational Compilation and Multi-Stage Optimization

- Status: paused (parked draft).
- Field: Programming languages · Partial evaluation.
- Owner authorization: historical CS-note audit and draft reconstruction only, 2026-12-02. No research execution authorized.
- Source: [original file](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/cs.md), [complete audit](../../audit/2026-12-02-cs-notes/README.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original curiosities (verbatim)

- CS004: Splitting compile time into compile_n generations for further optimization
- CS005: Pre-runtime compile time vs Pre-written compile time

## Proposed question

How can compilation be organized into a sequence of stages with progressively available information, while preserving semantics and controlling optimization cost?

## Candidate formalization

Define a staged language with environments Γ_0,…,Γ_n and an explicit rule for which bindings are available at each stage. Let specialize_i transform residual code P_i using known information σ_i into P_(i+1). For a pure terminating first model, require eval(P_(i+1),ρ)=eval(P_i,σ_i⊕ρ) for compatible remaining environments ρ. Compare different partitions of known inputs and sequences of transformations. Separate source-generation time, build time, load/startup time and runtime. The phrase “pre-written compile time” is retained as ambiguous; candidate interpretation is computation performed before a source artifact is finalized, distinct from compilation before execution.

## Preliminary context and limitations

[MetaOCaml](https://okmij.org/ftp/ML/MetaOCaml.html) and [typed staged calculi](https://okmij.org/ftp/meta-programming/calculi.html) provide established frameworks for multi-stage programming, quoting, splicing, and safe code generation. More stages do not necessarily improve a program: duplicated computation, code growth, staging overhead, effects and unavailable inputs can invalidate naive optimization assumptions. Ordinary compiler passes and binding-time stages are different concepts. “Further optimization” needs a cost metric and a comparison baseline.

The question, definitions and baseline are proposed interpretations, not historical claims or an audited literature review. No novelty claim, checked proof, implementation or experiment is asserted.

## Possible first bounded task (not authorized)

Specify a pure arithmetic expression calculus, partial evaluation with explicit known inputs, and a semantics-preservation theorem. Then compare two versus multiple specialization stages on a defined cost model. No automatic assumption of a speedup. Related: ZET-0016 and ZET-0029.

## Disposition

Intake complete (1/5). All subsequent milestones parked; no obligation to resume. Website publication deferred.
