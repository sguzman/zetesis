# ZET-0102 — Execution-Context Recursion and Process Identity

- Status: paused (parked intake).
- Field: Operational semantics · Logic programming · Process calculi.
- Owner authorization: 2026-12-10, add the idea to Zetesis; intake only.
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original curiosity (verbatim excerpt)

> so like if you have p and p recurses in itself, the fact that you have it as the original symbol means you dont recurse. like its a predicate thing. liek the exucution context will see it and think "oh i have already seen p. no need to enter it again" or "im currently executing p. no need to do it again". like is that a thing.

Preserve the distinction between previously seen and currently executing; the owner has not yet selected a return or proof semantics.

## Proposed question

Can recursive invocation be replaced by a reference to an existing process identity in the execution context, avoiding redundant unfolding while preserving a specified semantics? When is the resulting cyclic process graph sufficient to compute a value, derive a predicate, or represent an ongoing computation?

## Candidate formalization (agent proposals, not frozen)

Let a call key k include the predicate/program symbol, arguments or substitutions, and any relevant environment or state. A runtime context maps k to Unseen, Running(process reference), or Completed(result). First encounter creates a node; re-encounter of a Running key creates a dependency edge instead of a fresh frame; a Completed key may reuse its result when sound. For effectful computation, identity and reuse require additional obligations.

Separate possible policies for a repeated active key:
- cycle detection: report a cycle, unknown or divergence under appropriate assumptions;
- suspend and subscribe to answers from the original process (tabling);
- close a cyclic proof under a justified coinductive semantics;
- retain a cyclic term/process graph and evaluate its observations;
- compute a least or greatest fixed point when justified by the domain and equations.

Do not conflate these policies or assume that detecting recursion proves a predicate true. Waiting on one's own unresolved result can deadlock. An already-seen symbol is not necessarily an identical invocation.

### Controls

- p :- p. Under least-model semantics there is no finite derivation of p; greatest-fixed-point semantics can include p. The choice is substantive.
- p :- p. together with a base fact p. A tabled answer may be obtained from the base rather than unbounded unfolding.
- factorial(n) invokes factorial(n-1): symbol-only deduplication is unsound.
- p(n) calls p(n+1): exact call-key matching does not detect this unbounded chain.
- ones = 1 :: ones: a cyclic reference can represent a productive infinite stream.
- Mutual recursion p -> q -> p, multiple consumers, differing bindings, side effects and concurrency are separate controls.

## Preliminary related work (2026-12-10)

- [SWI-Prolog tabled execution / SLG resolution](https://www.swi-prolog.org/pldoc/man?section=tabling): repeated variant goals suspend and consume tabled answers. Termination is conditional, not universal.
- [SWI-Prolog coinductive logic programming](https://www.swi-prolog.org/pldoc/doc/_SWI_/library/coinduction.pl?public_only=false): a coinductive goal can succeed on unification with an ancestor goal; very close to the owner's predicate interpretation.
- [Verification and Planning Based on Coinductive Logic Programming](https://ntrs.nasa.gov/citations/20080022204): prior work on ancestor-call success in co-SLD resolution.
- [GHC concurrent evaluation](https://downloads.haskell.org/ghc/9.4.0.20220721/docs/users_guide/using-concurrent.html): blackholing marks a thunk undergoing evaluation.
- Further comparison to memoization, cyclic term graphs, graph reduction, SCC worklists, fixed-point semantics and process calculi remains to be done.

This is a targeted orientation, not an exhaustive literature or novelty audit.

## Related Zetesis entries

- [ZET-0063 — Guarded Recursion and Productive Infinite Processes](../ZET-0063/PROBLEM.md): historical titles on halting-proof encoding and fastened recursive anchor points; closely related but focuses on guarded productivity rather than execution-context identity.
- [ZET-0001 — Truth as Process](../ZET-0001/PROBLEM.md): answers represented as evolving processes.
- [ZET-0066 — Portable Execution and Migratory Process Calculi](../ZET-0066/PROBLEM.md): explicit process state and lifecycle.
- [ZET-0088 — Coefficient Dynamics of Recursive Programs and Combinators](../ZET-0088/PROBLEM.md): alternative representations of recursion.
- [ZET-0101 — Analytic Encoding of Unbounded Logical Computation](../ZET-0101/PROBLEM.md): related computational limits; independent ongoing work, not modified by this intake.

## Claim ledger

| ID | Statement | Evidence type | Verification / limitations |
| --- | --- | --- | --- |
| C001 | A context can distinguish active and completed invocation keys. | Proposed definition | No implementation. |
| C002 | Identical symbols can denote distinct calls, e.g. factorial(n) and factorial(n-1). | Elementary example | Symbol-only deduplication does not preserve ordinary evaluation. |
| C003 | Repeated active goals can be suspended or closed under different established semantics. | Prior-work orientation | See tabling and coinduction sources; applicability depends on hypotheses. |
| C004 | Which identity and return policies preserve semantics for a useful process calculus? | Open research question | No proof or prototype. |

## Possible first bounded campaign (not authorized)

Specify a finite pure predicate fragment and an explicit context/graph evaluator. Compare ordinary unfolding, ancestor success, variant tabling and least/greatest fixed-point interpretations on finite fixtures including the controls above. Propose Rust executable reference and Lean soundness/termination statements for restricted cases only; determine exact scope and resource bounds before execution. Extend to effectful or distributed processes only with separate approval.

## Limitations and disposition

No unrestricted halting solution, universal semantics-preserving elimination of recursion, or novelty claimed. Finite representation is not equivalent to finite evaluation. Intake complete (1/5); parked. No campaign, implementation or website publication authorized.
