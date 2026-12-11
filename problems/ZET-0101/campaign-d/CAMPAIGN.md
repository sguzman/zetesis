# Campaign D — Automatic Dirichlet integrals and compositional recursion

Explicitly authorized by owner on 2026-12-10 local date (2026-12-11 UTC). Builds on closed A–C and Gemini's final assessment, with integral evaluation the primary research objective. Earlier reports, seven checked Lean declarations and test evidence remain historical and unchanged.

## Central question

How far can we compile finite recursive program descriptions into nonnegative analytic residuals and then compute their integrals through exact identities or certified algorithms, even when several residue classes interact? Broaden operational expressiveness and check semantic linkage without losing the finite analytic representation. Preserve exact zero/nonzero as the minimum useful output, not a ban on integration. Distinguish exact value, certified approximation, function identity and program termination.

## Bounded queue

| Package | Goal and deliverable |
| --- | --- |
| D01 | Automatic/Hurwitz-Dirichlet recurrence: derive the multi-residue shifted moment equation with correct canonical digit boundary, absolute convergence and exact coefficient semantics. Compare established literature. Implement exact identity controls for dense, periodic, automatic nonperiodic, zero and signed cases. |
| D02 | Certified general automatic Dirichlet evaluation: investigate block power-moment dynamic programming and/or exponent-ladder recurrence, derive explicit truncation and rounding errors, compare end-to-end costs against direct coefficient summation and C03. Target dense or nonperiodic multi-residue examples at meaningful precision, not just lacunary cases. |
| D03 | Exact special-value/finite closure discovery: test state-dependent matched shifts, residue cancellations and finite telescoping identities; solve rational linear systems where valid, derive explicit counterexamples to overly broad closure claims. Exact rational outputs or rigorously reduced special-function expressions count; no unsupported transcendence claims. |
| D04 | More expressive hybrid recursion: permit finite-control additive excursions before digit division, accelerate residue cycles and determine explicit effective guards for a sound reduction. Test genuinely repeated mixed phases and positive/negative controls. Preserve exact zero and analytic output; if candidate grammar fails, document precise obstruction. |
| D05 | End-to-end hybrid certification: independently validate C04 carry/lookahead reduction and, if feasible, D04 summaries, with source-linked transition and terminal proofs, malformed/tampered controls, and selected Lean soundness lemmas. Distinguish formal theorem, executable checker and informal semantic proof. |
| D06 | Reproduce all D artifacts, inspect actual formal checks and literature, synthesize quantitative and mathematical results, archive closure and stop. |

## Acceptance and stop

Bounded completion of six packages, with (1) a correct multi-residue Dirichlet recurrence and independent controls; (2) a certified numerical method that avoids naive exponential prefix enumeration for a defined automatic class or a precise failed-route report; (3) explicit exact-value/finite-closure criteria and examples or a sharply stated obstruction; (4) a sound expanded hybrid fragment or an exact failure witness; (5) a source-linked checker for at least one C04 reduction fragment, with tamper controls and formal checks where feasible; (6) reproducible evidence, measured operation counts and candid scope. No requirement for novelty, arbitrary-program termination, general closed forms or a Collatz solution. Stop at the scoped criteria; bounded failure is a legitimate outcome, not cause for endless retries. No automatic Campaign E.

## Resource limits

CPU-only, one focused theory batch plus a small deterministic exact experiment per package as appropriate. Use pinned tools, prefer Rust for substantial implementations; use dependency-free exact arithmetic when the Rust toolchain cannot be executed. No npm, paid services, external submissions, new PUBLIC.md or other problem activation. Track total work including construction/checking, arithmetic sizes and output; separate operation counts from timing and estimates. At most two repair attempts per completed failed proof/check. Pending hosted runs are not a reason to loop. Explicit owner approval required for materially expanded scope, external publication or another campaign.
