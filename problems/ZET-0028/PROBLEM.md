# ZET-0028 — Systematic Construction of Evolution Kernels

- Status: paused (parked draft).
- Field: Operator theory · Dynamics · Measure theory.
- Owner authorization: draft intake and preliminary mathematical reconstruction only, 2026-12-02.
- Source: [new notes](../../audit/2026-12-02-new-ideas/sources/user-notes.md), [mapping](../../audit/2026-12-02-new-ideas/ideas.tsv).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original intuitions (verbatim)

- N009: systematize the creation and study of operators and kernels. i wwant a rch theory to create operators that i can use as kernels for different domains. i want to find them easily. i want to start with a domain and easily encode an operator or kernel that i can immiediately encode the evoultiojn laws in it so i can do integtration with it easily

## Proposed question

Can a common typed construction turn specified state spaces and evolution laws into composable operators and kernels with explicit conditions for integration, iteration and approximation?

## Candidate formalization

On a measurable space X and measurable deterministic map T:X→X, define K(x,A)=1_A(T(x)) (Dirac probability measure at T(x)); U f(x)=∫f(y)K(x,dy)=f(T(x)). On measures the dual pushforward is (Pμ)(A)=∫K(x,A)dμ(x). For stochastic transitions replace the point mass by a probability kernel. Kernel composition integrates over intermediate states, and K^n gives n-step evolution. For finite states this is matrix multiplication. Study typed inputs (state space, law, observables, measures) and criteria for continuity, approximation, generators and composition.

## Preliminary context and limitations

Koopman composition operators are established; see [Koopman form of nonlinear systems with inputs](https://doi.org/10.1016/j.automatica.2024.111525). A transition kernel is not automatically a density relative to a reference measure; the Dirac measure need not have a Lebesgue density. Choosing a useful representation, spectral basis or tractable integration algorithm is a separate mathematical problem. Infinite-time limits require convergence hypotheses. No generic shortcut to arbitrary evolution is established.

These are preliminary agent-proposed interpretations and mathematical observations. The linked references are starting points located during intake, not a complete literature audit. No novelty claim, independent review, formal proof check or experiment is asserted.

## Possible first bounded task (not authorized)

Start with deterministic finite states, then countable states and a measurable continuous example. State exact representation and composition laws and prove them. Use ZET-0006 Collatz and ZET-0029 logic as two prospective case studies, with no research on either authorized now.

## Disposition

Intake complete, 1/5. Formalization, investigation, verification and conclusion not begun. Parked indefinitely. No website publication of this draft without explicit approval.

## Coefficient dynamics program intake — 2026-12-06

Owner approved preserving these selected directions as future tracks of this existing problem, not resuming it or authorizing a campaign. Existing status, milestones and completed evidence remain unchanged.

- 32. Universal operation linearization — Investigate conditions under which nonlinear operations admit useful linear representations.

Related: [ZET-0025](../ZET-0025/PROBLEM.md), [ZET-0072](../ZET-0072/PROBLEM.md), [ZET-0090](../ZET-0090/PROBLEM.md), [ZET-0095](../ZET-0095/PROBLEM.md). [Program index](../../docs/research-programs/coefficient-dynamics/README.md) · [complete selection ledger](../../docs/research-programs/coefficient-dynamics/INTAKE.tsv). No new research or website publication.
