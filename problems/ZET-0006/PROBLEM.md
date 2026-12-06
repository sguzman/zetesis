# ZET-0006 — Collatz Orbit-Length Operators

- Status: paused (parked candidate).
- Field: Computability · Discrete dynamics.
- Owner authorization: historical idea audit and curated backlog intake, 2026-12-02. No research execution authorized.
- Source: [original notes](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/math.md), [complete audit](../../audit/2026-12-02-math-notes/ideas.tsv).
- Next action: none until explicit owner resumption.
- Research budget: not set.

## Original curiosities (verbatim)

- M006: Solving collatz conjecture using operator theory
- M009: Integral transform for length of orbits of collatz conjecture
- M010: Modified collatz conjecture that adds `collatz(1) = 0` and `collatz(0) = 0`
- M079: Outline of a proof for collatz that mentions random iteration across evens eventually resolves to 1

## Proposed mathematical question

What can operator representations reveal about stopping times in an absorbing version of the Collatz map?

## Candidate formalization

On natural numbers, take T(0)=T(1)=0, T(m)=m/2 for positive even m, T(m)=3m+1 for odd m>1. Define τ(m)=inf{k≥0:T^k(m)=0} with infinity allowed. Study the composition operator Uφ=φ∘T and survival sums τ(m)=∑_{k≥0}1_{T^k(m)≠0}.

This is an agent-proposed reconstruction of ambiguous historical notes, not a final owner-approved formal problem.

## Preliminary assessment / known baseline / limitations

For positive initial states, eventual arrival at 0 is equivalent to eventual arrival at 1 under ordinary Collatz iteration. The operator expression is a reformulation, not a solution. Random parity assumptions are not evidence that every deterministic orbit terminates.

These are elementary or standard background observations and proposed interpretations, not a completed literature audit, novelty claim, checked Lean proof, or executed experiment.

## Possible first bounded task (not authorized)

First prove the survival-sum identity, compare exact stopping-time recurrences with truncated operators, and specify any function spaces or norms. No attempt to prove the Collatz conjecture is authorized at intake.

If resumed, confirm the intended question and scope, audit the literature, and agree on stopping criteria before any campaign. A refutation, rediscovery or inconclusive result is acceptable.

## Progress and disposition

Historical intake complete (1/5 milestones). Formalization, investigation, verification and conclusion not started. Parked indefinitely; no obligation to resume.

## Additional intake — 2026-12-02

- N010: a kernel or operator representing collatz evolution

This is directly within the existing problem, not a new investigation. For the absorbing Collatz map T, the transition kernel is K(m,A)=1_A(T(m)) on N, or K(m,n)=1 if n=T(m), 0 otherwise, relative to counting measure. Uφ(m)=∑_n K(m,n)φ(n)=φ(T(m)); n-step evolution and stopping-time survival sums are already the proposed subject. See [ZET-0028](../ZET-0028/PROBLEM.md) for the general construction. No Collatz proof or computational advantage follows simply by expressing the iteration as a kernel. Remains parked; milestone unchanged.

## Coefficient dynamics program intake — 2026-12-06

Owner approved preserving these selected directions as future tracks of this existing problem, not resuming it or authorizing a campaign. Existing status, milestones and completed evidence remain unchanged.

- 7. Collatz coefficient dynamics — Represent Collatz using suitable analytic, discrete or 2-adic bases and study its iterates through coefficients.

Related: [ZET-0028](../ZET-0028/PROBLEM.md), [ZET-0072](../ZET-0072/PROBLEM.md). [Program index](../../docs/research-programs/coefficient-dynamics/README.md) · [complete selection ledger](../../docs/research-programs/coefficient-dynamics/INTAKE.tsv). No new research or website publication.

## Conditional and residual research intake — 2026-12-06

Add first-hit survival indicators B_t(n)=1_{tau(n)>t}, G_t(z)=Σ B_t(n)z^n, |z|<1; for real 0<r<1, limit G_t(r)=0 iff all positive integers hit 1, by dominated convergence and positive weights. Preserve individual failure coefficients; finite approximations do not resolve the conjecture. General methodology: [ZET-0100](../ZET-0100/PROBLEM.md). Canonical Collatz-specific research: [collatz-research](https://github.com/sguzman/collatz-research), existing C06 survival equivalence and parked C11 transform proposal. No duplicate execution here.

Owner-approved intake only; existing status, progress and campaign authorization unchanged.
