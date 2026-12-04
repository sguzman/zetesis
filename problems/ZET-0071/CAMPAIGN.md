# ZET-0071 Campaign A — Do positional kernels expose factor structure?

Owner explicitly resumed after excavation and requested High for architecture on 2026-12-03 local date (2026-12-04 UTC). This bounded plan is an agent-selected first experiment under that authorization, not a claim that the owner selected every parameter. High setup only in this turn; owner switches to Medium and explicitly continues before A01 execution. No experiment or implementation in setup.

## Purpose and scope

Test whether inexpensive features of a synthetic integer's representation add predictive information in practice beyond size and ordinary arithmetic features about its smaller prime factor, and whether that information can reduce measured search cost. Full factorization is the long-term motivation, not an acceptance requirement for A. A null or negative finding is valuable. Restrict to synthetic distinct odd semiprimes of 24, 28 and 32 bits. No externally supplied numbers, production keys, private data, network targets, GPU, paid compute, external submissions, or scope expansion. Do not infer performance for arbitrary integers or cryptographic sizes.

## Plan

A01: preregister exact dataset/metrics; bounded literature orientation and generator/fixture implementation.
A02: implement and verify magnitude, arithmetic, conventional search, and raw representation baselines.
A03: implement fixed positional feature bank and one inexpensive classifier family; validation-only selection.
A04: freeze configuration and evaluate holdouts once; uncertainty, controls and ablations.
A05: measure end-to-end search and cost; one predeclared independent replication; preserve negative outcomes.
A06: conclude with source, commands, hashes, evidence, limits and a short reproducible technical report. No automatic continuation into B.

## Resource ceiling

Rust, CPU-only, prefer std-only and existing pinned Nix environment; if adding dependencies, justify and lock them. One worker by default, at most two cores and 1 GiB RAM, 15 minutes wall time per computational package and 60 aggregate CPU-minutes (excluding ordinary compilation and structural CI). Two deterministic dataset realizations at most; each <=4,608 unique semiprimes. No downloads of datasets; no heavy hosted runs without approval. Cap generator retries and iterations as in MODEL.md. If environment cannot execute, retain source/fixtures and mark measurements unverified; ask for human local run only when needed. No speculative reporting. No third seed, expanded bit range, neural network training, broad hyperparameter search, or additional paid resources. 

## Acceptance and stopping

Complete A when planned baselines/features and leakage checks have run or explicitly documented a blocker, held-out evaluation and cost/replication evidence have been recorded or marked unavailable, and a reproducible final report classifies the result. A useful predictive signal is predeclared in MODEL.md; a speedup requires an independent cost gate. Failure to clear either gate is not a failed research campaign. Stop at budget, exhausted queue, or unresolved validity blocker; do not chase favorable results by changing the frozen test. If a package fails, retain the failure and one bounded repair within budget, then conclude or request a material decision. No claim of novelty without literature review. No promise of actual factoring advantage.

## Possible later branches (not authorized)

B: richer mathematical encodings, including exact carry-aware or multiresolution representations.
C: 2D/spatial layouts and controlled comparison with 1D.
D: learned or number-conditioned kernels, with selection/training cost counted.
E: theoretical identifiability, collision/complexity analysis and transfer across sizes.
These are uncommitted directions, not queued tasks. New campaign needs explicit owner approval, even if A is positive.
