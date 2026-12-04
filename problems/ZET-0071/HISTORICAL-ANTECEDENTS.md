# Factoring kernels — historical excavation handoff

Status: provenance-only handoff from E06, 2026-12-03 local date. ZET-0071 remains paused; no campaign, experimental code, compute or literature review authorized by this handoff.

## Historical evidence and proposed relevance

See the pinned source links and exact ranges in [excavation findings](../../audit/2026-12-03-historical-excavation/README.md), especially:

| Finding | Historical material | Possible role (not demonstrated) |
|---|---|---|
| H01/H18 | Prime-log coordinates and inverse attempts | Multiplicative representation; exact inverse is factorization, real coefficients are underdetermined |
| H02/H14 | Divisor sums, Dirichlet convolution/transforms | Arithmetic rather than positional operators; avoid requiring unavailable divisors |
| H03/H42 | Factor multisets and multiplicity labels | Supervised targets only if computed from known synthetic labels, never inference inputs |
| H12 | Polynomial roots across prime fields | Modular probes; distinguish probe properties from input-factor information |
| H19/H23 | Convolution, distance, tangent correlation | Feature comparison and normalization analogies |
| H20/H37 | Spectral decomposition and complex visualization channels | Alternative representations; no new information from reshaping alone |
| H31 | Sliding windows over concatenated integer digits | Cheap positional n-gram baseline; separate per-integer windows from cross-integer boundaries |
| H41/H42 | Grammar counts and substring scoring | Compression-inspired features; include dictionary cost and nonoverlap |
| H43 | Arithmetic indicator and factorial expressions | Candidate comparisons; avoid costly arithmetic masquerading as cheap features |

Primary historical evidence: [FINDINGS-01](../../audit/2026-12-03-historical-excavation/FINDINGS-01.md), [03](../../audit/2026-12-03-historical-excavation/FINDINGS-03.md), [04](../../audit/2026-12-03-historical-excavation/FINDINGS-04.md), [05](../../audit/2026-12-03-historical-excavation/FINDINGS-05.md), [07](../../audit/2026-12-03-historical-excavation/FINDINGS-07.md), [08](../../audit/2026-12-03-historical-excavation/FINDINGS-08.md), [09](../../audit/2026-12-03-historical-excavation/FINDINGS-09.md), [10](../../audit/2026-12-03-historical-excavation/FINDINGS-10.md). No Collatz research transferred.

## Proposed starting questions, not a campaign authorization

If the owner explicitly resumes ZET-0071, establish a bounded plan before implementation. Separate exact constraints, probabilistic predictions and search-cost improvement. Start with a reproducible synthetic integer distribution, ordinary bit length and small-prime residue/valuation baselines, and positional window features; define held-out evaluation and full cost accounting. Compare factor-aware labels against matched controls without passing factorization or generation metadata into inference. Count generation, training, inference, candidate search and exact divisor verification separately. Distinguish integer-level train/test separation from generalization to genuinely different factor distributions. No model architecture, sample count, bit-size range, budget or acceptance threshold has been approved. No guarantee of useful signal or speedup.

Historical experiments were screened, not executed. No measured results, complexity improvement, novel theorem or formal proof are claimed. Related newly parked problems ZET-0072–0078 remain independent; do not activate them as part of this handoff.
