# Campaign C handoff
High architecture authorized by owner and completed; no proofs checked, no code or experiment executed. Switch Medium and explicitly continue to accept proposed bounds and begin C01 only. Read ../PROBLEM.md, ../LOG.md, ../CAMPAIGN-A-REPORT.md, ../campaign-b/REPORT.md, CAMPAIGN.md, MODEL.md, QUEUE.tsv, CLAIMS.tsv, LITERATURE.md. Freeze model definitions and fixture expectations before proof work; check model/mask budgets with arithmetic preflight only. C02 first proof execution after C01. Preserve A/B history unchanged. Reuse pinned Lean toolchain/manifests only after inspecting ZET-0014 source and CI evidence; use Rust std-only finite checks, batch human QA. Never mark a theorem verified without actual Lean output and axiom audit, nor an empirical result without actual run. Record counterexamples and failed attempts. Escalate High only for material conceptual ambiguity or final synthesis. C06 requires sound C05 proof evidence; skip if unavailable rather than improvise. C07 zeta arithmetic audit only. Stop at C08, no automatic C09 or Campaign D.

## C01 complete
Read frozen MODEL.md and FIXTURES.tsv. C02 ready: prove finite-group fiber bijection and counting/independence; inspect ZET-0014 Lean pin and CI before creating isolated proof project. No empirical work or checked proof yet. Exact fixture expectations must be exercised, not assumed verified. C02 may separate checked combinatorial statements from informal probability derivation. Two substantive repair batches maximum. No owner action until actual QA needed.

## C02 proof candidate checkpoint
Read C02-DERIVATION.md and lean/FactoringKernels.lean. Seven general algebra declarations and four finite residue fixture theorems authored; probability argument informal. Existing ZET-0014 verified pins reused, dedicated workflow dispatched by commit. Next inspect exact CI run and axiom logs, repair if needed (maximum two batches), then close C02. No checked claims yet, no human local execution needed if CI succeeds.

## C02 repair 1 — 2026-12-04
Initial Lean run 47390475227, job 145242148428, at 09ff1c9: pinned Lean 4.19.0 / Lake 5.0.0, all 6641 cache files downloaded and manifest guard passed. Direct proof check exited 1 at fiberEquiv line 18: dependent rewrite of x changes ProductFiber x type. fiberEquiv and fiber_card reported sorryAx; unique_complement, compatible_iff, known_complement, product_collision, no_exact_decoder reported only propext; all four finite fixtures reported no axioms. Lake build not reached. Repair replaces dependent rewrite with explicit congrArg of left multiplication and cancellation calculation, preserving theorem statements. First of two repair batches. New CI pending, C02 not closed. Structural and website CI 47390475255 and 47390475453 passed.

## C02 complete
Verified successful Lean run 47391147122, seven general declarations and four finite fixture theorems, no sorryAx, Lake build passed. See C02-VALIDATION.md. Probability derivation explicitly informal. C03 ready: general observation-fiber iff proof candidate and exact finite semiprime mask enumerator per frozen MODEL, with budget guard and tests. Correct any erroneous *fixture expectations* against arithmetic before execution and record correction; do not change frozen domains or search parameters. Preserve C02 checked source. No C03 code yet.

## C03 implementation checkpoint
Observation.lean proof candidates and Rust c03 finite mask enumerator authored, CI dispatched. Owner run c03/run.sh with Nix, return transcript and generated metrics.tsv/witnesses.tsv for audit. No proof or experiment verified yet. C03 ready pending both evidence streams.

## C03 hosted execution checkpoint
Owner local run passed five tests/build but did not start experiment (missing /usr/bin/time). Owner asks why not use Actions; switch bounded C workloads to hosted CI by default. Wrapper portability fixed, dedicated Rust workflow with result audit/logs/artifacts added. C03 Lean declarations checked and evidence saved. Next inspect Rust workflow exact run, audit counts/witness summary and hashes, persist compact evidence, close C03 only after success. No human rerun required. C04 not started.

## C03 complete
Hosted Rust run 47393207831 passed, 5 tests, 1880 products, 153120 observations, 1954 metrics, 1394 independently validated listed witnesses. Compact summary/hashes archived, full artifact metadata verified, ZIP not independently rehashed. Lean theorem check passed separately. C04 ready: exact affine threshold obstruction and bounded rectangle search per frozen model, use hosted CI, no local QA required. Preserve C03 results and masks; do not enlarge domain or rerun C03 needlessly.

## C04 implementation checkpoint
C04-PROTOCOL.md, lean/Affine.lean and c04 Rust exact certificate search implemented. Dedicated hosted Lean and Rust workflows triggered by source commit; inspect both runs and their logs before accepting results. No owner execution. C04 remains ready; no C05 until disposition. Full-width and local masks at b=6 only; no rectangle does not establish separability.

## C04 complete
Lean run 47398814219 and Rust run 47398813860 passed; 3 checked affine declarations, 124 validated finite certificates including 23 local rectangles without direct collision, no full-width rectangle found. C04-VALIDATION.md, compact results, hashes and artifact metadata archived. C05 ready: prove exact carry-convolution identities, bounded carry and converse per frozen MODEL; no new search expansion. C06 gated by C05 soundness. Hosted verification default.

## C05 implementation checkpoint
Carry.lean and C05-DERIVATION.md authored: generic carry arithmetic, telescope, terminal zero, carry bound/uniqueness, zero-terminal implication, F12–F14. Dedicated check added to existing pinned Lean workflow. Formal convolution expansion, base expansion uniqueness, and prefix congruence are human-readable bridges only. Inspect actual CI output, repair within two-batch budget, record exact verified scope. C06 remains gated; no experiment begun.

## C05 complete
All 11 Carry.lean declarations checked in run 47408325632, job 145304755328, no sorryAx, no repairs. C05-VALIDATION.md records scope; convolution expansion and prefix-congruence bridge informal. Gate satisfied for only the preapproved bounded educational C06 pilot; retain exact baseline, width and budget controls, and independently validate all outputs. No C06 work begun. Hosted CI default.

## C06 implementation checkpoint
Bounded toy study c06 source, C06-PROTOCOL.md and dedicated hosted workflow authored. No results yet. Inspect exact run logs, test/audit outcome and artifact metadata before closing; record cost comparison and limitations, then C07. No expansion or local QA.

## C06 complete
Hosted run 47411929150 succeeded, 78/78 exact answers, 83400 transitions, two tests, independent audit of selection/counters and 660 stage rows passed. Compact audit results and raw file hashes archived; artifact metadata checked, ZIP not independently rehashed. No demonstrated cost advantage over trial division. C07 ready: symbolic Dirichlet convolution/zeta/divisor-sum identity and oracle-cost audit per MODEL, no numerical search or new experiments. Then C08 synthesis and stop.

## C07 complete
Symbolic oracle-cost audit archived, sources inspected, F15 hand-checked. No Lean or numerical work for C07, as scoped. C08 ready: final synthesis/evidence ledger, scope/limits, reproducibility, stop. Prefer High for final synthesis; no automatic campaign D. Verify registry/progress and source evidence; preserve all earlier campaign reports. No human action.

## C08 complete — STOP
Campaign C concluded. Read REPORT.md, EVIDENCE.tsv, FIXTURE-EVIDENCE.tsv, CLAIMS.tsv, and A/B reports before any owner-authorized new campaign. 28 audited Lean declarations, all scoped finite studies and symbolic audit complete, no efficient general kernel established. Five lifecycle milestones complete; registry concluded describes work, not solution. Final closure structural/site CI pending at commit creation; no automatic follow-on. No other problems activated or publication authorized.
