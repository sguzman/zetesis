# Campaign B — Constructive discovery of tractable analytic representations

Authorized by owner continuation on 2026-12-10 following Campaign A's recommendation to investigate automatic discovery. Campaign A artifacts remain intact. Zero/nonzero is the minimum useful answer, not a methodological restriction. Exact integral computation, certified approximation, closed forms and cost reductions are all welcome.

Goal: start from finite recursive transition rules, derive an exact analytic residual or tractable functional equation without assuming its coefficients, and evaluate or certify it. Acceptance: a sound explicit compiler for a nontrivial infinite-state class, reproducible independent controls, actual integration/evaluation methods, and an honest comparison of total construction and evaluation cost. No universal decidability or novelty claim.

| Package | Scope |
|---|---|
| B01 | Model and constructive residue-drift theorem; reference compiler and exhaustive pilot. |
| B02 | Improve compact representation and evaluate integrals with exact symbolic or certified numeric procedures; measure costs against direct controls. |
| B03 | Extend to bounded finite-control one-counter systems or another carefully specified class; test transfer without assuming periodicity. |
| B04 | Investigate a non-periodic analytic representation family (e.g. digit-recursive systems with justified functional equations), with positive and negative controls. |
| B05 | Reproducibility, targeted prior art, formal checks where available, synthesis and stop. |

CPU-only bounded batches: small exact experiments, no npm, no paid services. Rust preferred for substantial implementation; initial proof-of-concept uses dependency-free BigInt JS in available isolate. No unrelated work or publication. No automatic Campaign C. Existing Lean candidates tracked separately; queued runner does not block substantive research. At most two repairs for a completed failing formal run.
