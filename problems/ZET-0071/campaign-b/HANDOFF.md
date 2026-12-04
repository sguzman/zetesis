# B handoff
High architecture complete, owner should switch Medium and explicitly continue to accept proposed bounds and execute B01. Read ../PROBLEM.md, ../LOG.md, ../INVERSE-KERNEL-DISCOVERY.md, ../CAMPAIGN-A-REPORT.md and local CAMPAIGN.md, MODEL.md, QUEUE.tsv, CLAIMS.tsv. Previous A queue/claims/results remain historical closed, do not modify. Current B progress is separate; root lifecycle progress resets investigation/verification/conclusion for the new campaign (prior A 5/5 retained in report).
Next B01 only: implement fresh-data generator reuse and exact exclusion checks with original A hashes, fixtures and bounded literature orientation. Do not start B02 until B01 evidence accepted. Use CPU-only Rust, existing Nix shell; verify actual runs, batch human QA when necessary. Use fresh dataset seed and no test-based selection. Keep source/parameters/summary hashes in repo; generated data ignored. No external inputs or size increase. On blockers record exact cause, one bounded pre-holdout repair if within budget. Stop after B06, no automatic later campaign.

## B01 checkpoint
Medium accepted. Generator and encoding source under b01/, B01-CHECKPOINT.md. Next implement solver, deterministic matched decoy selection and overlap audit, then batch local QA. No new data generated; no B02 fits. Do not modify A artifacts.

## B01 QA gate
Run cargo test --locked && bash generate-primary.sh from b01. Source, solver, matching and overlap checks implemented. Return transcript, hashes and audit. No B02 fits until B01 verification. Literature orientation limited; no novelty claim.

## B01 closure
Read B01-VALIDATION.md and B01-PRIMARY.sha256. B02 ready: training-only diagnostic, 64 cases x 9 true/decoy targets x 6 E/G layouts x 5 fits. Implement full and held-position MSE and intercept controls, coefficient artifacts, paired differences and alignment summaries, then batch owner run. Verify hashes before use, no validation/test fitting. No literature novelty claim.

## B02 QA gate
Runner and fixtures implemented. From b01 run cargo test --locked && bash run-b02.sh. Return summary and final hashes; coefficients remain local. Source uncompiled by agent; verify numerical and runtime outcomes before B03. No model selection or test access by inverse executable.

## B02 closure / B03 checkpoint
B02 verified 12 tests, 17280 fits, six hashes. Read B02-VALIDATION.md and B02-RESULTS.tsv. B03 shared model source implemented (train-only per-size/anchor centering, pooled fallback, exact serialization). Not compiled. Next validation-only 12 kernels + four nonlocal fits + prior + conditional shuffle, freeze selected and per-layout models, record timings and hashes, then batch QA. No holdout reads or B02-driven selection.

## B03 QA gate
Validation-only trainer and freeze wrapper implemented. From b01 run cargo test --locked && bash run-b03.sh. Return full output and hashes. Verify 18 fits, freeze metadata, selected kernel/control and checksums before B04. No holdout reads or execution by agent. Fit/inference timings each include their preprocessing; separate component timing omitted. B03 remains ready until evidence accepted.

## B03 closure
Verified owner run, 14 tests, 18 fits, fixed Gray 2D .01 vs binary nonlocal .01. Read B03-VALIDATION.md, B03-RESULTS.tsv and B03-HASHES.sha256. B04 ready: implement prediction-only evaluator, paired p/q cluster bootstrap, per-bit and active-interior metrics, coefficient reports and checksum-gated wrapper. Do not fit or select on heldout. Verify exact model/selection hashes and all B01 hashes. Separate matched 24/28 and unseen32. No new data or replication until B04 accepted.

## B04 QA gate
Prediction-only evaluator and hash-gated wrapper implemented; no fitting or results. From b01 run cargo test --locked && bash run-b04.sh. Return full summary and hashes; raw predictions remain local. Check 18 input/model hashes, 15360 predictions, both paired gates, shuffle behavior and coefficients. B04 remains ready until evidence accepted. B05 not started.

## B04 closure
Owner verified all tests and hashes, both primary gates failed. Read B04-VALIDATION.md and B04-PAIRED.tsv. B05 ready: new seed ...12 with all A and B primary products excluded, verify archived hashes, audit cross-realization overlaps; refit fixed B03 configs (no validation selection) and conditional shuffle, evaluate using existing evaluator. Preserve primary results. No third seed or tuning. B06 report then stop.

## B05 QA gate
Replication generator uses existing seed/exclusion support, audit accepts third prior realization, refit_shared verifies frozen B03 manifest and refits ten roles without validation selection. run-b05.sh verifies prior hashes, generates and hashes new dataset, audits 27 overlap pairs, freezes models and runs unchanged evaluator. Run cargo test --locked && bash run-b05.sh from b01; return full summary and hashes. No measured B05 outcomes yet. B06 final report after acceptance; stop.

## B05 closure
Owner run passed 17 tests and all checksum/overlap/refit/prediction gates (validity, not predictive acceptance). All four transfer acceptance gates failed across both realizations. B05 evidence archived. B06 ready: write final bounded report, reconcile root status/registry/progress and claims, audit reproducibility and structural CI if available; stop. No new campaign or fits.

## Final closure
B01–B06 complete. REPORT.md summarizes all evidence and parked directions. No active work, no new experiments, no third seed, no publication without approval. Owner may resume with a new bounded High architecture decision. Raw artifacts remain on owner machine; manifests are committed. Prior CI c637911 passed structural and website checks. Final closure CI not yet observed at commit creation.
