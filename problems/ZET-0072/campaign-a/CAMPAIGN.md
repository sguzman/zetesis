# Campaign A — Exact coefficients of integer iterates

Owner authorized campaign mapping on 2026-12-06 after ZET-0081 intake. Setup only; execute A01 after explicit continuation (Medium recommended). Preserve the historical arithmetic question and add the owner's recalled scalar-growth intuition. Central question: when can a_f(n,k) = [x^k] f^{∘n}(x) be expressed compactly and computed exactly, as a function of both n and k?

## Scope and acceptance

- Start with explicit simple functions, including unshifted exp. Recover sine experiments. Compare fixed-point formal series, nonunit multipliers (including zero and resonances), and analytic moving-center composition.
- Distinguish elementary/standard named functions, finite combinatorial sums, finite matrices, recurrences, and expressions using iterated exp/orbit values. No universal elementary closed form or impossibility claim without a precisely defined expression language and proof.
- Fixed-point baseline: x, x+x^2, x/(1-x), sin x, tan x, exp(x)-1, log(1+x), 2x+x^2, -x+x^2, x^2. Moving-center: x+1, exp x, cos x. Real analytic germs around zero; any complex-fixed-point extension is outside A.
- Preserve denominator and p-adic valuation questions. Distinguish ordinary from exponential coefficients and zero-coefficient conventions.
- Deliver a source-anchored baseline, exact fixtures, independent algorithms, bounded proof audit, family-specific compact expressions or precise limitations, arithmetic survey, and report. Known/negative results acceptable. No claim of novelty from rediscovery.

## Budget (proposed defaults)

CPU only. Exact rational fixed-point coefficients through degree 16 and n=0..12; degree 32 and n up to 64 only for bounded arithmetic/cost comparison with output-size cap (1 MiB per coefficient, 64 MiB total artifacts, 120 s per experiment, 1 GiB working memory target). Moving-center exp/cos symbolic orbit-jet expressions through degree 8, n=0..5; do not numerically evaluate huge towers. Small numeric exp/cos checks only if bounded and explicitly approximate; no overflow presented as a result. Rust exact rational arithmetic with pinned dependencies; Lean/mathlib for tractable core identities, pinned toolchain, no sorry, axiom audit. At most two repair batches per proof/CI package, then record failure. No paid resources, GPU, external submission or website publication. Any larger search requires owner approval.

## Stop

Complete A01–A08 once each, allowing bounded repair; stop with evidence or limitations. No automatic fractional-iteration, multivariate, or further campaigns. No new results asserted by this architecture.

## Final disposition

A01–A08 concluded 2026-12-06. See [REPORT.md](REPORT.md). No further campaign authorized.
