# Campaign B — Inverse kernel discovery (architecture, v0.1)
Owner resumed in High on 2026-12-03 local, after Campaign A concluded; explicitly excited about inverse discovery. This turn authorizes architecture, not execution. The following exact parameters and budgets are agent-proposed defaults, to be accepted by owner continuation after switching to Medium. Original proposal: ../INVERSE-KERNEL-DISCOVERY.md. Prior negative evidence: ../CAMPAIGN-A-REPORT.md. Preserve all A artifacts unchanged.

## Question and scope
Can an inexpensive kernel be constructed from a known factor-associated target signal, and can the construction yield a shared kernel that transfers to unfamiliar synthetic products? Study coefficient structure and expressivity independently of transfer. B is a new controlled experiment, not a reanalysis of A. The target is the smaller factor's fixed-length signed bit vector, not merely the factor-size class. We will not treat an instance-conditioned fitted kernel as an unknown-factor solver. No factor search optimization or practical factorization claim in B.

Use synthetic distinct odd semiprimes only, 24/28/32 bits as in A; 32 bits is a small pilot, not the owner's eventual sizeable-integer ambition. No external inputs, cryptographic keys, network targets, GPU, paid compute, downloads of data, external publication or increased bit lengths. Rust std-only preferred, existing pinned Nix shell. One worker default, <=2 CPU cores, <=1 GiB memory, <=15 min wall per computational package and <=60 aggregate CPU-min (excluding routine compilation/structural CI). Enforce or record actual resource bounds, stop at ceiling; no automatic expansion.

## Finite packages
B01 dataset/fixture freeze, limited literature orientation and overlap audit.
B02 single-known-product inverse fits with matched nulls; analytic solution and coefficient diagnostics.
B03 shared kernels in three dimensions and two preprocessings; capacity-matched control, train-only statistics, validation freeze.
B04 one prediction-only evaluation of frozen models on first fresh holdout; matched and unseen-size separately.
B05 second fresh realization, refit frozen configuration without re-selection; independent replication of transfer evidence and descriptive geometry results.
B06 final technical report, evidence ledger, cost and failure audit, next decision. Stop.

## Exit criteria
Each package records actual tests, hashes, results or explicit blocker. B02 success is completion of the diagnostic, not finding a high score; B04/B05 transfer gates in MODEL.md; no post-holdout retuning. Negative or inconclusive results are valid. Do not claim novelty without literature review. On completion, stop for owner decision even if positive. More elaborate carry-aware encodings, nonlinear/learned kernel families, adaptive inference, larger integer regimes and theoretical work are future proposals only. No new campaign automatically activated. 
