# First excavation pass — 2026-12-03

Source-derived findings are separated from proposed experiments. No mathematical novelty, executable results, or recovery of a proven theorem claimed. The source .wls files are often notebook-exported commented input cells, not executable scripts; no Mathematica evaluation performed.

## H01 — Factorization in logarithmic coordinates (ZET-0071 antecedent)

Source: [log-zeta.wls lines 960–1048](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/log-zeta.wls#L960-L1048). The original cells include `Log[30]==Log[2]+Log[3]+Log[5]` (984), an explicit `FactorInteger[bignum]` (1000), attempted Reduce (1008), and `Log[b]==Sum[C[i]Log[Prime[i]],{i,1,Infinity}]` (1012). The input records exploration, not a solved inverse problem.

Interpretation: prime exponents form a finitely supported nonnegative integer vector and log n is its weighted sum against log primes. A useful representation for a factoring-kernel investigation, but recovering that vector is the original factorization problem in another form. Approximate logarithms can lose distinguishing information; a decoder must account for precision and search costs. No claim of speedup. Attach as historical context to ZET-0071.

## H02 — Arithmetic convolution and divisor-function probes (ZET-0071 antecedent)

[log-zeta.wls lines 261–357](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/log-zeta.wls#L261-L357) contains Divisible indicators, DivisorSum, DirichletConvolve, DirichletTransform of MoebiusMu, LiouvilleLambda, PrimeNu, PrimeOmega and MangoldtLambda. These are direct original input cells. [math-portfolio README lines 78–90](https://github.com/sguzman/math-portfolio/blob/0e2c5b2d1681114d145e7d301f5a544a4e9866c0/README.md#L78-L90) explicitly describes convolution as scanning/local action and transforms as property detectors; this is the owner's portfolio framing, not a factoring result.

Proposed future comparison: distinguish positional convolution over digit encodings from arithmetic convolution over divisibility. The latter is structurally aligned with multiplication, but evaluating a divisor sum naively may already require factor information; do not use unavailable divisors as input features. Compare cheap residue and gcd baselines. No implementation begun.

## H03 — An original factor-feature label (ZET-0071 candidate)

[evenness-measure2.wls lines 5–29](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/evenness-measure2.wls#L5-L29) defines a prime-factor multiset using FactorInteger and the fraction of factors equal to 2. For n>1 this is v_2(n)/Omega(n), with multiplicity. The n=1 row has zero denominator and needs an explicit convention. The companion [eveness_measure.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/eveness_measure.wls) also investigates the count of 2s. It is unclear whether the experiment was originally motivated by Collatz; no Collatz application imported. The quantity is a potential supervised label, not an independently computable input feature, since its denominator uses factorization. Keep the elementary valuation v_2(n) as an inexpensive baseline.

## H04 — Prime-factor structure of iterated Taylor coefficients (overlap ZET-0002, -0005; distinct candidate to assess)

[symbol-mania.wls lines 13–110](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/symbol-mania.wls#L13-L110) explicitly compares Series[Sin[x]], Series[Sin@Sin[x]], three/four compositions and factors rational coefficients/denominators, including 315 and 39916800. This is a more concrete number-theoretic question than the general iterated-function algebra thread.

Candidate question: determine denominator and p-adic valuation patterns of coefficients of fixed-depth formal compositions; compare factorial denominator bounds and exact cancellation. Separate the coefficient-structure question from fractional iteration. No assertion of new theorem. Review existing ZET-0002/0005 problem statements and deeper source cells before registering a separate question.

## H05 — Characteristic-polynomial recurrence experiments (candidate; check overlap ZET-0021)

[theres-something-about-polynomials.wls lines 1298–1494](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/theres-something-about-polynomials.wls#L1298-L1494) explores identity-matrix characteristic polynomials, scaled identities, polynomial products and subtraction recurrences, ending with a proposed recurse[n] expression. The source is scratch exploration; not a demonstrated recurrence for general matrices.

Candidate question: separate trivial direct-sum multiplicativity/identity-matrix binomial identities from any meaningful recurrence for structured matrix families. Only register if a distinct problem survives the known elementary baseline.

## H06 — Historical exact dual-combinator source (existing ZET-0070)

[math-research README lines 138–157](https://github.com/sguzman/math-research/blob/704b140efc5760d1e60380cf95727619cc9ee2bc/README.md#L138-L157) recovers the original K' x y = y and S' x y z = (x y)(x z) definitions, along with the historical proposed expressions I = S' K' K', K = S' (S' K') K', S = S' (S' (S' K' K') (S' K' K')). These are original claims, not proven identities. This confirms the previously tentative reconstruction of the distribution rule. Existing rightmost-leaf obstruction in ZET-0070 remains relevant; no new combinator research here. Preserve exact historical source for later review.

## H07 — Existing archive matches, not duplicates

The math-research README lines 5–110 overlap heavily with the previously imported articles notes: Gaussian cursor, curvature, Boolean plane, fractional iteration, nested Riemann sums, root detection, relative calculus, homotopy, semantic compression. The later lines 113–199 contain additional aspirational topics including hyperoperation upgrades/downgrades, infinitary proofs, duality, integer encodings, neural deconstruction, temporal algebra and multiplicative semantics. Some match ZET-0022/0023/0027/0047/0063/0070; a line-by-line semantic deduplication remains necessary before creating new IDs. Do not import Collatz lines.

Other directly screened files include complex coordinate decompositions, Fourier-series examples, control-system transfer models, polynomial calculations, spectral and Z-transform exploration. These are not yet established as distinct research questions. Files with ambiguous names and the large exported notebooks remain queued for deeper content review.

## Disposition

H01–H03 are historical antecedents or candidate labels for the already registered factoring-kernel idea, not separate projects. H04–H05 are provisional research candidates; H06 is provenance recovery; H07 is deduplication work. No new problem IDs created and no kernel experiments started.