# Campaign A handoff

High architecture complete; switch to Medium and explicitly continue to execute A01. Read AGENTS.md, docs/ITERATION.md, PROBLEM.md, CAMPAIGN.md, MODEL.md, QUEUE.tsv, CLAIMS.tsv and LOG.md. The exact source handoff is HISTORICAL-ANTECEDENTS.md. No code or runs in setup. Current registry status formalizing; intake 1/5 remains until A01 formalization exit evidence.

Next: A01 freeze exact executable dataset rules, source orientation and generator/leakage fixtures. Work in bounded batches and commit each meaningful checkpoint. Use Rust CPU-first, existing Nix tooling; preserve caches and generated data outside Git. Use local execution if actually available or ask for exact local commands when blocked. Record exact checks, CI status, time limits and evidence; no assumed execution. Do not change PUBLIC.md or other parked problems. Do not treat the roadmap as approval for B–E. If campaign closes, stop.

Initial source orientation (search-only, 2026-12-03 local): Menezes et al., Handbook of Applied Cryptography, ch. 3, conventional integer factorization methods, publisher TOC https://www.routledge.com/Handbook-of-Applied-Cryptography/Menezes-Katz-van-Oorschot-Vanstone/p/book/9780849385230 . Search also surfaced arXiv:2611.10202, "Semiprime Factorization with Discrete Diffusion and Beam Search: Scaling Laws"; https://arxiv.org/abs/2611.10202 ; lead only, not independently reviewed or validated. A01 may record limited related-work context without importing claims from snippets, no external submissions or novelty claim. User did not choose the experimental parameters explicitly; these conservative defaults are reversible before tests only.

## A01 checkpoint

Medium gate satisfied by owner. Generator source and fixtures in a01/, preflight in A01-PREFLIGHT.md. Next verify compilation and primary generation, record hashes/counts and bounded literature orientation. Do not generate replication until A05 or fit models before A01 validity verified. No Rust available on local PATH. A01 remains ready.

## A01 closure / A02 handoff

A01 complete; see A01-VALIDATION.md. Owner validation accepted, exact checkout SHA/toolchain unreported. Next A02 implement and verify B0/B1/B2 features, classifier validation-only fitting, conventional search baseline. Never open test labels for predictive evaluation until A04. Keep generated data and target caches. A02 may be split into implementation and owner execution if local Rust unavailable.

## A02 implementation checkpoint

Baseline features and conventional search in a01/src/baseline.rs. Read A02-BASELINES.md. Next implement shared classifier/validation runner; tests and actual validation metrics pending. Batch owner verification once runner ready. A02 not complete.

## A02 QA gate

Classifier and validation runner implemented. Owner should pull, run cargo test --locked and cargo run --release --locked --bin validate_baselines -- generated/primary from a01. Existing primary data remains untouched. Archive output and verify before A03. No replication or holdout access.

## A02 closure
A02 complete, owner local verification in A02-VALIDATION.md and A02-RESULTS.tsv. A03 next: implement fixed K1/K2/K3 and combined candidates using existing classifier and same three lambdas; validation-only selection, shuffle control, model freeze before A04. Do not alter gates or inspect holdout. B0 lambda 0.01 is selected arithmetic baseline. No replication until A05.

## A03 implementation checkpoint
Fixed kernel bank in a01/src/kernels.rs; A03-KERNELS.md freezes exact candidates and feature conventions. Next shared validation runner with same classifier/three lambdas, pure-family ablations, shuffle control, serialization and freeze; batch owner QA. No holdout evaluation until A04. A03 not complete.

## A03 QA gate
Run cargo test --locked; then cargo run --release --locked --bin validate_kernels -- generated/primary generated/frozen-primary; sha256sum generated/frozen-primary/* . Do not overwrite a freeze directory or open holdout files. Archive output, selected family and hashes, assess shuffle diagnostic before A04. No A03 closure until owner run verified.

## A03 closure / A04 handoff
A03 complete. Read A03-VALIDATION.md, A03-RESULTS.tsv, A03-FROZEN.sha256. Fixed primary B0 .01, B1+ALL .1, B2 .1 and shuffled control; verify exact frozen hashes and dataset hashes from A01 before any evaluation. Implement prediction-only runner, no Model::fit calls, matched 1024 and unseen 512 separately; paired p-cluster bootstrap 2000 and q sensitivity, confusion/Brier/calibration, descriptive secondary metrics, inspect leakage and collision evidence within predeclared scope. Preserve single-run results; no post-holdout retuning. Frozen models only on owner's machine. Replication deferred A05.

## A04 QA gate
Run cargo test --locked then bash evaluate-primary.sh from a01. Checksums gate all inputs. Return report and hash; no rerun after successful report creation. Archive evidence and gate status before A05. No feature/model changes or replication in A04.

## A04 closure / A05 handoff
A04 complete; read A04-VALIDATION.md, A04-RESULTS.tsv, A04-CLUSTERS.tsv. Both prediction gates failed. Next A05 only: bounded exact-search comparison and independent seed replication with frozen B0 .01/B1+ALL .1/B2 .1 configurations, no selection or retuning. Preserve negative results. Full primary report remains on owner machine; hash in A04-VALIDATION.md. No additional campaign authorized.

## A05 implementation checkpoint
Owner inverse-kernel proposal in INVERSE-KERNEL-DISCOVERY.md, parked until Campaign A closes and new scope authorized. A05-PROTOCOL.md, a01/src/bin/replicate_frozen.rs implement fixed refits; compile unverified. Next add exact cost runner and batch wrapper with checksums, cross-realization overlap audit, timing and single replication holdout; local QA afterward. No new model selection.

## A05 QA gate
From a01 run cargo test --locked then bash run-a05.sh, return complete output. Wrapper verifies primary hashes, generates only the predeclared replication seed, refits fixed models, evaluates replication once, benchmarks both and prints hashes. No automatic retry after partial output. Archive results, evaluate gates and proceed A06. New inverse campaign requires separate authorization after A closes.

## Campaign A closed
Read CAMPAIGN-A-REPORT.md and A05-VALIDATION.md. A01–A06 complete; no active work. Both gates failed. Next candidate INVERSE-KERNEL-DISCOVERY.md; establish precise scope and budget only after owner explicitly authorizes. Do not rerun or retune A holdouts. ZET-0079 parked.

## Campaign B architecture complete
Active handoff is campaign-b/HANDOFF.md. High setup only, Medium explicit continuation accepts proposed bounds and executes B01. Do not alter or rerun A. Other investigations parked.
