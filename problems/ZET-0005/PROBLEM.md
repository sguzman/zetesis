# ZET-0005 — Fractional Function Iteration

- Status: paused (parked candidate).
- Field: Dynamical systems · Functional equations.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M008: Develop an operator that can `iterate` a number an indefinite number of times
- M021: Fractional application of a function
- M065: Analytic formalisms for function application to incrementally apply and compose functions
- M069: Creating a general functional iterator that takes a function and composes itself once. This general functional iterator can be easily composed
- M071: Holomorphic functional calculus for iterated real functions of one variable
- M076: Computing analytical and continuous version of function application
- M082: Linear homotopy as a fractional function application

## Proposed mathematical question

Which functions can be embedded in a continuously parameterized family of self-compositions?

## Candidate formalization

Given f:X→X, seek F_t:X→X for t≥0 with F_0=id, F_1=f, F_(s+t)=F_s∘F_t, and a specified continuity condition. Classify existence, uniqueness and obstructions in a restricted family, rather than assume every function admits a fractional iterate.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

Fractional iteration and semigroup embedding are established topics. A continuous square root of f(x)=-x on R cannot exist: if g∘g=-id then g is injective, hence strictly monotone, and g∘g must be increasing. Ordinary linear interpolation of functions is not generally a composition semigroup. Cross-reference ZET-0011.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

Start with affine maps with positive slope and compare their explicit embeddings with decreasing-map counterexamples. Later consider Abel/Schröder functional equations and the intended meaning of holomorphic functional calculus.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.

## Coefficient dynamics program intake — 2026-12-06

Owner approved preserving these selected directions as future tracks of this existing problem, not resuming it or authorizing a campaign. Existing status, milestones and completed evidence remain unchanged.

- 1. Fractional function iteration — Extend coefficient formulas to half an iteration, irrational iteration counts and continuous iteration.

Related: [ZET-0072](../ZET-0072/PROBLEM.md), [ZET-0011](../ZET-0011/PROBLEM.md), [ZET-0098](../ZET-0098/PROBLEM.md). [Program index](../../docs/research-programs/coefficient-dynamics/README.md) · [complete selection ledger](../../docs/research-programs/coefficient-dynamics/INTAKE.tsv). No new research or website publication.
