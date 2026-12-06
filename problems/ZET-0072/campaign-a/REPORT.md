# Campaign A — Final research report

Concluded 2026-12-06. ZET-0072, Arithmetic of Iterated Taylor Coefficients. Authorized bounded campaign A01–A08. Original broader question remains open; no further research authorized.

## Outcome

For a zero-constant rational formal series f, define a(n,k)=[x^k]f^{∘n}(x). In degree-d truncation, the substitution matrix M with entries [x^i]f(x)^j yields column 1 of M^n. When f=x+c x^r+O(x^(r+1)), c nonzero, r>=2, N=M-I raises degree by at least r-1. Therefore for k>=1 the coefficient is the finite Newton sum sum_{m=0}^{floor((k-1)/(r-1))} binom(n,m)(N^m)_{k,1}. Its polynomial degree in n is at most floor((k-1)/(r-1)), attained at k=1+m(r-1). The full series bridge and sharpness proof are informal; finite support and matrix binomial core are Lean checked. This is a known-theory-based derivation, not a priority claim.

For sine the degree-three, five and seven coefficients are -n/6, (5n²-4n)/120, and -n(175n²-336n+164)/15120. For tangent they are n/3, (5n²-n)/30, and n(175n²-84n+11)/1890. Exp-minus-one and log-one-plus are inverse Newton-polynomial families under n→-n. Mobius x/(1-x) has coefficient n^(k-1) for k>=1 (0^0=1). For nonzero real multiplier other than ±1 the substitution matrix has distinct diagonal powers, yielding finite exponential-polynomial expressions; for -1 the even and odd subsequences are polynomial; zero multiplier has growing vanishing order. These broader bridges are informal, not fully formalized.

Unshifted exp and cos use finite moving-center jets with derivatives evaluated along c_j=f^{∘j}(0). Exp coefficients depend on products P_j=prod_{i=1}^j c_i and finite sums, e.g. a(n,1)=P_n, a(n,2)=P_n sum_{j<n}P_j/2. This is not a universal elementary formula in n alone. See A06 for Bell recurrence and cubic formula.

If k![x^k]f is integral for every k and f(0)=0, integer Bell composition preserves the property, so denom(a(n,k)) divides k!. For unit multiplier the exponential-normalized Newton basis is also integral. Informal proof; bounded checks passed. Sharp prime valuation laws remain open.

## Evidence and reproducibility

| Package | Evidence | Artifact |
|---|---|---|
| A01 | Historical 2021–22 commits and bounded literature comparison | [Sources](SOURCES.md), [model](MODEL.md) |
| A02 | 39 exact sine coefficient comparisons and elementary derivations | [Results](results/A02.md), [fixtures](TEST-VECTORS.tsv) |
| A03 | 2210 exact comparisons, ten families, d=16, n=0..12 | [Results](results/A03.md), [CI](https://github.com/sguzman/zetesis/actions/runs/47692609739) |
| A04 | Seven audited Lean declarations; one repair | [Results](results/A04.md), [CI](https://github.com/sguzman/zetesis/actions/runs/47694396912) |
| A05 | 1326 additional scalar comparisons, 26 inverse-vector equalities, 39 tangent fixture checks | [Results](results/A05.md), [CI](https://github.com/sguzman/zetesis/actions/runs/47696707555) |
| A06 | 486 exact rational parameter comparisons, 54 exp formula checks, 39 approximate actual orbit comparisons | [Results](results/A06.md), [CI](https://github.com/sguzman/zetesis/actions/runs/47697655991) |
| A07 | 7488 valuation rows, 30 three-method benchmark cases, 10 Rust tests | [Results](results/A07.md), [CI](https://github.com/sguzman/zetesis/actions/runs/47699374507) |

4022 cross-algorithm comparisons sum A03+A05+A06; repeated runs are not new evidence. A06 rational specializations do not certify transcendental values. A07's 30 benchmark cases add 510 coefficient positions compared across three algorithms; valuation rows are not independent theorems. Reported median speedup at n=64 was 388.331x cached, 122.627x including Newton setup, single hosted run across six families; no hardware generalization. See A07 for timings and artifact provenance. Latest tested Rust suite 10/10; Lean 7/7 with propext, Classical.choice, Quot.sound only. A07 closure structural and Pages CI passed at fcd352b03d98a434ad8a3abb590c243028318c81 (47700594315 and 47700594260). No local Rust/Lean/Nix rerun. Reproduce via bash a03/run.sh with Rust 1.85.1 and committed lockfile; Lean 4.19.0 with pinned manifest via lake exe cache get, lake env lean IteratedTaylor.lean, lake build in lean/. Generated datasets reproducible; hosted artifacts expire; timing is not deterministic.

## Claims audit and residual questions

Known substitution matrices, Bell polynomials and polynomial iteration coefficients precede this campaign. The owner's documented experiments predate Beauduin's 2024 preprint but not classical iteration theory. No theorem priority, novelty or peer-review claim. The stronger congruence literature (including the flagged Hughes reference) has not been fully checked. Compact elementary all-k formulas, sharp arithmetic valuations and advances beyond known algorithms remain unresolved. Formalized core does not cover every informal derivation. No external submission or PUBLIC.md authorized. AI-assisted derivations, code, literature orientation and verification orchestration; owner originated historical questions, authorized scope and confirmed direction. Campaign acceptance is bounded investigation and verification, not a solution to every open question.

Stop: A01–A08 complete upon archival; no new campaign, publication or graduation without explicit owner authorization.
