# Research log — ZET-0071

2026-12-03 — Owner requested light write-up of factoring-kernel concept while continuing ZET-0014. Preserved original intuition verbatim, proposed flexible encoding/kernel vocabulary and possible partial outputs, and recorded fair-cost/leakage cautions. No research campaign, implementation, literature search, tests, or proof authorized. Public summary created under standing all-registered-questions archive approval. Parked; no work until explicitly resumed.

2026-12-03 — E06 historical excavation handoff: preserved prime-log coordinates, arithmetic convolution, digit-window features, modular probes, labels and related cautions in HISTORICAL-ANTECEDENTS.md. No research execution or budget approved; intake remains 1/5. Parked pending explicit named resumption.

2026-12-03 — Owner explicitly resumed ZET-0071 on High following excavation. Defined bounded Campaign A, synthetic semiprime distribution, feature families, baselines, leakage controls, metrics and stop criteria; saved queue, claim ledger and handoff. Agent-selected parameters documented as defaults. No experiments or code executed, no additional lifecycle milestones credited. Prior excavation closure structural CI passed (https://github.com/sguzman/zetesis/actions/runs/47244519913). Next A01 only after Medium switch and explicit continuation. No other problem activated.

2026-12-03 — Owner switched to Medium and continued; A01 started. Independent deterministic pool-size preflight (JavaScript) checked 56 eligible cells across both declared seeds; min six smaller primes, no cell below four. Implemented std-only Rust generator and validity/mutation fixtures, exact split and interval conventions. Rust unavailable on local PATH; compilation, actual primary dataset generation/hashes and literature orientation pending. No holdout metrics opened. A01 remains ready; no milestone credited.

2026-12-03 — A01 closed on two owner-supplied successful local runs: 2/2 tests, 4608 validated rows, identical six SHA-256 hashes. Second pull succeeded. Exact local commit/toolchain not printed. Evidence and concentration limitations in A01-VALIDATION.md. Formalization milestone complete; no predictive results or replication. A02 ready. Structural CI for generator passed. Literature orientation limited to previously recorded leads; no novelty claim.

2026-12-03 — A02 first implementation: std-only magnitude (2), arithmetic (66) and positional (18) feature extractors, conventional prime sieve and checked trial division, deterministic fixtures. Frozen definitions in A02-BASELINES.md. No compilation or test execution in this environment, no fitted model or holdout access. Next shared validation-only classifier and runner; batch local QA after implementation. A02 remains ready.

2026-12-03 — A02 shared deterministic classifier and validation-only runner implemented, with fixed optimizer and regularization budget, join checks, metrics and trial division timing. No test path read by runner. Compilation/fixtures/validation results pending local execution; A02 remains ready. No holdout metrics.

2026-12-03 — A02 complete: owner fast-forwarded to 8c8a1f9 and passed all seven fixtures; nine validation configurations, constant controls and exact trial division measured. Archived raw table and limitations in A02-RESULTS.tsv and A02-VALIDATION.md. Best arithmetic baseline B0 lambda 0.01; no meaningful predictive advantage established. A03 ready; holdout untouched. No additional lifecycle milestone yet.

2026-12-03 — A03 fixed kernel bank implemented (K1 30, K2 110, K3 12; all 152). Frozen candidate set and ablations documented before evaluation in A03-KERNELS.md. Added deterministic fixtures, no compilation/run yet. A02 closure CI passed (47254134805). Next validation-only runner and model freeze; A03 remains ready. No holdout metrics or replication.

2026-12-03 — A03 validation-only runner and exact model serialization implemented. Fixed 21 fits, shuffled-label control, two baseline refits with numerical consistency gate, new-directory freeze and selection metadata. Source uncompiled; owner QA pending. No holdout predictions or replication.

2026-12-03 — A03 closed with owner successful run on e93bda0: 11 tests, 21 candidate fits, baseline consistency and freeze. Selected B1+ALL lambda .1, validation loss 1.393364494; worse than B0 by .007232757 nats. Shuffle degraded; no suspicious improvement. Archived A03-RESULTS.tsv, A03-VALIDATION.md and A03-FROZEN.sha256. A04 ready; no test outcomes or replication. No lifecycle verification credit yet.

2026-12-03 — A04 prediction-only holdout runner and checksum-gated wrapper implemented, paired cluster intervals, confusion/calibration and collision diagnostic. No fitting or selection; no holdout accessed by agent. Pending owner compilation and single-run evaluation. A04 remains ready.

2026-12-03 — A04 owner run on 67e1c61 succeeded: 12 tests, 11 hashes, 1536 held-out predictions, factor disjointness. Primary delta negative for matched and unseen, p/q intervals negative; both gates failed. B2 exploratory only. Archived summary and report digest, full report local. A05 ready; no retuning or expansion.

2026-12-03 — Owner suggested discovering optimized convolution kernels from precomputed factors, possible 1D/2D/3D layouts and preprocessing. Preserved verbatim in INVERSE-KERNEL-DISCOVERY.md with candidate inverse/transfer experiment and anti-memorization controls; no follow-on campaign activated. A05 replication-only fixed configuration trainer implemented; pending cost runner and local verification, no replication or additional holdout run yet.

2026-12-03 — A05 cost runner implemented, fixed synthetic support and exact fallback, paired timing/checks, factor overlap audit and batch replication wrapper. No new model selection; Pollard rho omitted; timing overhead and partial training accounting documented. Source not compiled by agent. Owner local QA required. A05 remains ready. ZET-0079 parked; inverse discovery remains proposed.

2026-12-03 — Owner A05 run passed 13 tests and all primary checksums; replication and 27648 exact timed searches completed. Archived metrics, overlap, hashes and limitations. A06 report and ledger closed: negative bounded prediction and cost results; no further experiments. Await explicit follow-on authorization.

2026-12-03 — Owner switched High and continued to prepare Campaign B inverse discovery. B architecture/model/queue/claims/handoff under campaign-b/. Signed smaller-factor bit target; single-product ridge fitting with matched decoys, held-position control, shared 1D/2D/3D eight-tap kernels, raw/Gray encodings, equal-capacity nonlocal control, two fresh synthetic realizations and fixed transfer gate. Proposed agent defaults, no computation, proof, or new data. A remains closed. Root progress reflects new campaign. Next Medium continuation accepts proposed bounds and starts B01.

2026-12-03 — Medium continuation accepted Campaign B bounds. B01 fresh-data generator and exact exclusion wrapper plus fixed encodings/geometries and fixtures implemented in campaign-b/b01. No compilation, data generation or fitting yet. B01 remains ready; next solver/null/overlap fixtures and bounded literature orientation.

2026-12-04 — B01 ridge solver/fixtures, matched-decoy selector, data reader and overlap audit implemented; batch QA ready. No fresh data or inverse results yet. Related-work orientation limited to standard methods; no novelty claim.

2026-12-04 — B01 owner run at d14b2c7 passed nine tests, 19 prior hashes, fresh dataset generation and overlap/decoy audit. Archived six hashes and overlap matrix. Formalization complete, B02 ready. No inverse fits or holdout metrics.

2026-12-04 — B02 training-only inverse diagnostic implemented (six layouts, 64 cases, true+eight decoys, full and four held-position fits), coefficient artifact, paired summaries, alignment and numerical fixtures. Hash-gated bounded wrapper ready. No execution or results yet; B02 ready pending local QA.

2026-12-04 — B02 owner run a72cd0c passed 12 tests, six hashes and 17280 fits. Archived summary, hashes and limitations; true held losses worse than intercept all layouts. B03 ready; shared centered ridge model and exact serialization implemented, uncompiled. No B03 fit or selection yet.

2026-12-04 — B03 validation-only trainer, conditional shuffle, strict tie order, leakage guard, exact model freeze and bounded wrapper implemented. 18 scheduled fits, no test reads. Source uncompiled; owner QA required. B03 remains ready.

2026-12-04 — B03 owner run 3bc50fb verified 14 tests, four data hashes, 18 fits and ten frozen models. Gray 2D .01 selected, validation relative gain .0362% vs binary nonlocal .01; no independent evidence. Archived results and hashes. B04 ready, no holdout opened.

2026-12-04 — B04 frozen evaluator implemented: split leakage audit, per-bit/sign/interior MSE, paired clustered intervals, fixed gates, coefficient summaries and raw prediction artifact. Hash-gated bounded wrapper ready. Source not compiled by agent; no holdout metrics yet. Owner QA required.

2026-12-04 — B04 owner run 5b1eb6e verified 16 tests, 18 hashes, 15360 predictions. Matched +.0345% and unseen32 -.3454% relative MSE improvement; both gates false. Archived summary metrics, paired intervals and output hashes. B05 ready; no tuning.

2026-12-04 — B05 fixed-config replication trainer, third-prior overlap audit and hash-gated bounded wrapper implemented. No re-selection, no new dataset or prediction results yet. Source uncompiled by agent; owner QA required.

2026-12-04 — B05 owner run 7aaa6b8 passed 17 tests, generated 4608 fresh rows with zero prior product overlap, completed ten fixed-config refits and 15360 predictions. Matched +.0126%, unseen +.0094%, both gates false. Archived metrics, overlap, timing and hashes. B06 ready; computational work complete.

2026-12-04 — High B06 final synthesis and audit: all four transfer gates failed, selected coefficient cosine .043294804764 from owner-reported rounded values, 43 manifest entries format-checked and four paired deltas cross-checked. Final report and ledger reconciled; all six packages complete, lifecycle 5/5, concluded with original question open. c637911 structural/website CI passed. No agent Rust rerun, raw artifacts local; resource/novelty limitations disclosed. No new work or public summary edits authorized.

2026-12-04 — Owner approved Campaign C on High after discussion of limits of naive factoring kernels, carry-aware arithmetic, zeta/Dirichlet structure and theorem-first alternatives. Architecture, model hierarchy, eight-package queue, candidate claim ledger, initial literature leads and Medium handoff saved. Defaults chosen by agent; no proof, implementation, experiment or new result. A/B unchanged; lifecycle reset to intake for C. Medium explicit continuation accepts proposed bounds and starts C01. No other work activated.

2026-12-04 — Medium continuation accepted Campaign C bounds. C01 frozen observation specification, exact fixture expectations, budget preflight and initial literature orientation. No execution or checked proof. C02 ready.

2026-12-04 — C02 candidate group-fiber bijection, unique complement, compatibility, known complement, collision and no-decoder statements plus four residue fixtures authored in Lean; independent uniform-complement probability derivation documented separately. Pinned ZET-0014 toolchain and dependencies reused, new hosted workflow. No actual proof check yet; C02 remains ready.

## C02 repair 1 — 2026-12-04
Initial Lean run 47390475227, job 145242148428, at 09ff1c9: pinned Lean 4.19.0 / Lake 5.0.0, all 6641 cache files downloaded and manifest guard passed. Direct proof check exited 1 at fiberEquiv line 18: dependent rewrite of x changes ProductFiber x type. fiberEquiv and fiber_card reported sorryAx; unique_complement, compatible_iff, known_complement, product_collision, no_exact_decoder reported only propext; all four finite fixtures reported no axioms. Lake build not reached. Repair replaces dependent rewrite with explicit congrArg of left multiplication and cancellation calculation, preserving theorem statements. First of two repair batches. New CI pending, C02 not closed. Structural and website CI 47390475255 and 47390475453 passed.

2026-12-04 — C02 repair succeeded in hosted Lean run 47391147122, all 11 declarations audited, no sorryAx, Lake build passed. Probability derivation remains informal. C02 complete; C03 ready. Structural CI passed; website pending at check.

2026-12-04 — C03 general observation-fiber equivalence/collision proof candidates and bounded Rust mask enumerator implemented, exact counts and witness outputs, tests and wrapper. C02 proof source unchanged. No new checked proof or measured enumeration; owner QA and hosted Lean pending.

2026-12-04 — C03 Lean CI 47392269238 passed, three new audited declarations. Owner local Rust tests/build passed, execution failed before start (missing /usr/bin/time). At owner request move bounded C experiments to hosted GitHub Actions, fix time lookup, add independent output witness audit and artifact retention. Hosted Rust evidence pending.

2026-12-04 — C03 hosted experiment and independent witness audit passed, 1880 products, 153120 observations, 1394 witnesses, 0.02s execution. All 39 local masks per encoding at b=10 conflict for smaller factor and every interior bit. Best exact-p bounds binary 338/1718 and Gray 342/1718. Compact log summary, hashes and artifact metadata archived; no independent ZIP rehash. C03 closed, C04 ready.

2026-12-04 — C04 authored generic affine midpoint proof candidates, exact bounded rectangle/collision search over 14 b=6 products and all frozen masks, tests and independent hosted witness audit. No execution or proof evidence yet. C04 remains ready.

2026-12-04 — C04 Lean and Rust hosted CI passed: three checked affine theorems, 288 cells, 45974 comparisons, 101 collision +23 rectangle witnesses independently validated, 68 no rectangle, 96 constant. No full-width rectangle found; not separability proof. Compact results and hashes archived, artifact ZIP not independently rehashed. C04 complete; C05 ready.

2026-12-04 — C05 carry-convolution candidate proofs and derivation authored, 8 general Lean statements and 3 fixtures, pinned hosted workflow updated. Product expansion and prefix congruence remain informal. No proof verification yet; C06 gate closed.

2026-12-04 — C05 successful Lean run 47408325632, all 11 new declarations audited, no sorryAx, Lake build passed, zero repairs. Carry core checked, product/prefix bridge informal. C05 complete; previously scoped C06 gate satisfied, ready.

2026-12-04 — C06 fixed 78-input toy arithmetic compatibility study implemented with baseline and separate cost/stage ledger, hosted CI and independent audit. No execution verified yet; C06 remains ready.

2026-12-04 — C06 hosted run 47411929150 passed: 78/78 exact matches, 83400 transitions, 660 stage rows independently audited, two tests. Cost comparison unfavorable to arithmetic pilot. Compact results and hashes archived; no independent ZIP rehash. C06 complete; C07 ready.

2026-12-04 — C07 symbolic Dirichlet convolution, Mangoldt/zeta and divisor-sum oracle audit completed; Tao and NIST sources inspected, F15 hand-checked. No efficient extraction demonstrated; no Lean or numerical experiments. C08 ready.

2026-12-04 — C08 final synthesis, evidence and fixture ledgers, source recheck, resource and verification limitations recorded. All 8 C packages and 5 lifecycle milestones complete. Campaigns A/B/C concluded, original question open. Closure structural/site checks pending; no new experiments or publication. Stop pending explicit owner decision.

2026-12-04 — Owner explicitly authorized Campaign D representation-first direction in High. Six-package architecture, proposed model, 13 fixture expectations, source orientation and handoff persisted. No research computations or proofs executed. D01 ready on Medium continuation. A/B/C immutable.

2026-12-04 — D01 complete on Medium continuation. Frozen representation model and taxonomy, manually preflighted fixtures and cost/rank conventions. Architecture structural CI passed. No new proof or numerical result. D02 ready.

2026-12-04 — D02 candidate finite cardinality and collision/embedding proofs, two fixtures, informal logarithm spacing derivation and dedicated hosted CI committed. No verified proof yet.

2026-12-04 — D02 verified: seven Lean declarations checked, standard/no axioms, no repairs; structural and Pages workflows passed. Log spacing argument remains informal. D02 complete, D03 ready.

2026-12-04 — D03 residue/log/phase law candidate formalization, four fixtures and symbolic CRT/valuation derivations committed; D hosted workflow extended. No proof verification yet.

2026-12-04 — D03 verified: 11 new Lean declarations passed, D02 rechecked, no unexpected axioms, zero repairs; structural and Pages CI passed. CRT completeness and valuation bridge informal. D03 complete, D04 ready.

2026-12-04 — D04 geometry candidate proofs and five fixtures committed; Boolean basis, tensor and modular-rank arguments documented, hosted workflow extended. Verification pending.

2026-12-04 — D04 initial CI failed quadraticLift_injective projection elaboration; repair 1/2 replaces proof with explicit pair projection, preserves statement. Remaining nine new declarations reported standard/no axioms. D04 not complete; rerun pending.

2026-12-04 — D04 repair CI passed ten new declarations and eighteen prior; no unexpected axioms, one repair. General polynomial basis and matrix implications informal. D04 complete, D05 ready; no numerical experiment yet.

2026-12-04 — D05 frozen finite geometry implementation and hosted CI committed. Independent integer determinant audit of selected minors. No results yet.

2026-12-04 — D05 hosted execution passed four tests, twelve exact minor checks and separate closure audit; all six rank bounds attained. Archived compact evidence, artifact metadata and limitations. D06 ready.

2026-12-04 — D06 final synthesis and evidence/fixture ledgers archived. All six D packages and five lifecycle milestones complete; A/B/C/D concluded, original question open. D05 archive structural and Pages CI 47447374618/47447374611 passed. Closure CI pending. No new experiments, publication or automatic E.
