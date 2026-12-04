# Campaign A — preregistered experimental specification (v0.1)

This is a proposed research model, not measured evidence. A01 freezes executable details and records any changes before training or opening holdout metrics.

## Objects and target

Let N=pq, p<q distinct odd primes, L=bit_length(N) in {24,28,32}, k=L/2, and B=bit_length(p). Restrict B to k-3,...,k, so class Y=k-B is 0..3. The class means a power-of-two interval for the smaller prime; it is not the prime itself. Each prediction is a probability vector on four classes. These are artificial conditional distributions; class support and prior are known by construction and not claimed for general integers. Inputs are N only, public L derived from N, and fixed training parameters. Labels, factors, random-generator metadata, split IDs and row order are inaccessible to feature extraction. Keep raw generator labels in a separate evaluation record. Verify divisibility exactly for any candidate factor.

## Dataset and split

Fixed seeds for primary and replication, 0x5a45543030373101 and 0x5a45543030373102; document exact PRNG/hash and version in A01. Sieve primes up to 2^20 (covers the bounded factor ranges). Assign prime values to train/validation/test pools using a deterministic seed-keyed hash partition 60/20/20 before generating products; every factor, including q, must belong to the assigned split, globally across sizes. Both factors are split-disjoint, and p!=q. Uniformly choose eligible p and then eligible q by exact product interval, with bounded rejection. For each L and class, match four equal-width strata of the interval [2^(L-1),2^L); require p and q sorted and N exactly in stratum. Within each stratum retain unique N and draw no more than 100,000 candidate pairs; fail on underfill, no silent replacement or relaxation. Report realized distinct p/q and repeated-factor concentrations, at least four distinct p values per L/class/split; if not met, classify dataset invalid. Record generation distribution (not uniform over all semiprimes) and potential artifacts.

| L | Training per class | Validation per class | Test per class |
|---|---:|---:|---:|
| 24, 28 (each) | 256 | 128 | 128 |
| 32 (unseen size) | 0 | 0 | 128 |

Each count divisible by four strata. Totals: 2,048 train, 1,024 validation, 1,024 in-distribution test, 512 held-out size test; 4,608 per realization. Commit seed/config and hashes, not bulky data. Do not tune on holdout; evaluation phase loads frozen model/config and logs once. Replication uses same configuration, independent seed and same protocol; no selection from its test. Separate unseen-size evaluation from matched-size results; do not combine to hide transfer failure.

## Baselines and feature families

B0 uniform and empirical training prior, magnitude/bit length only (normalized mantissa). B1 ordinary inexpensive arithmetic features: fixed small-prime residues (primes <=251), parity/low-bit controls, digit length, and magnitude. No factor information as inputs. Record feature width and cost. B2 raw binary positional representation/control: normalized position-aware summaries, and explicitly identify any padding; use scale-independent features for unseen L. All models use same classifier family and validation budget.

K1 fixed overlapping n-gram count/frequency vectors within a single integer's binary digits, orders 1..4, with explicit valid-window normalization; no windows across different integers. K2 same bounded local statistics in base 10, orders 1..2, with leading-zero and length convention. K3 fixed small filter bank (identity, first difference, short sums/alternating patterns) with normalized mean/variance and magnitude summaries, no learned per-integer filters. Combined candidate B1+K and ablations. Exact list and dimensions frozen in A01/A03 before test. Raw representation control must not be given artificially worse hyperparameter tuning. Keep features bounded, no factor-oracle inputs and no external data. No 2D/learned kernels yet.

Classifier: deterministic multinomial logistic regression, train-only standardization, stable softmax, fixed iteration cap <=300, at most three regularization values and one validation-selected configuration per feature group. Choose validation-best arithmetic baseline and validation-best combined kernel model (log loss; ties favor cheaper/simpler); freeze both before holdout. Include deterministic shuffled-training-label control, verify expected degradation; if control has suspicious predictive performance, investigate leakage before interpretation. No post-hoc test-based feature selection.

## Metrics and gates

Primary: paired mean held-out log-loss improvement delta = loss(B_best)-loss(K_best) in nats, using probabilities clipped/renormalized consistently at 1e-12. Report accuracy, per-class confusion, calibration/Brier, validation and both test groups; secondary metrics descriptive. Predeclare practical threshold delta >=0.02 nats and a 95% paired p-cluster bootstrap lower bound >0 on matched-size test (2,000 deterministic draws, report group counts; shared q factors may induce additional dependence, so treat intervals as approximate and report sensitivity by q clusters). Replication must show positive delta with same frozen configuration; unseen-size result separately reported, no claim of cross-size generalization if gate fails there. This is a heuristic evidence gate for the artificial population, not proof of universal signal or novel algorithm.

Secondary: for the bounded synthetic inputs only, compare exact checked factor recovery by conventional ascending prime trial division and a size-bin search using frozen model probabilities with deterministic tie-breaking. Include magnitude/arithmetic-only guided ranking as control. Record candidate checks and total per-instance wall time including feature extraction, inference and verification; report preprocessing/training separately and amortized at the actual evaluation count. Use same candidate sieve/pool and complete support, no oracle-supplied factor pools at inference (all eligible primes, not just generation split). Search must find and verify p or exhaust support; report failures. Benchmark against ordinary CPU factoring baseline (trial division and a standard bounded rho implementation only if already available/verified within budget; otherwise explicitly omit rho and do not claim superiority over factoring algorithms generally). Speedup gate: exact correctness, at least 5% reduction in paired mean end-to-end time relative to best measured conventional baseline, repeated under same fixed configuration, plus report distribution and candidate counts. No optimization for external/large inputs. Prediction gate and cost gate are independent; neither implies a complexity improvement.

## Validity and claim types

A collision of a compressed feature map across differing labels rules out deterministic exact label decoding from that map on those examples, not all probabilistic signal. Injective digits preserve N; reshaping alone adds no information. Exact known divisor check is arithmetic, and predictive size bins are not certified constraints. Treat generation time, sample selection, feature cost and candidate search honestly. Record failures; no theorem or result yet. No extrapolation to production cryptography or other factor distributions.

## A01 executable conventions (before any sampled evaluation)

SplitMix64 wrapping u64 mixer and PRNG; prime partition bucket mix(p XOR seed) mod 10. Exact half-open q bounds ceil(lo/p) inclusive, ceil(hi/p) exclusive, q>p. Reject duplicate products globally; shuffle rows after generation. Separate input/label TSV per split. See a01/src/main.rs. Feature widths remain to be frozen in A02/A03 before holdout. Preflight is pool feasibility only; full generator execution pending.
