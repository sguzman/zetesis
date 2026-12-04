# C07 — Arithmetic convolution and oracle-cost audit
2026-12-04. Symbolic derivation only; no numerical experiments, new solvers or claims of novelty.

## Multiplicative versus additive convolution
For arithmetic functions f,g on positive integers, (f*g)(N)=sum_{d|N} f(d)g(N/d). Unlike C05 positional convolution, the indices are multiplicative decompositions. For distinct primes p,q and N=pq, the divisor set is {1,p,q,N}. Thus evaluating the direct sum by listing divisors already exposes the unknown factors. This is a dependency/cost issue for that evaluation method, not a lower bound on every possible evaluation algorithm.

For the constant function 1 and identity id(n)=n, sigma_1=1*id. For the von Mangoldt function Lambda(n)=log r for n=r^a with prime r and integer a>=1, zero otherwise, 1*Lambda=log: if N=product r_i^{a_i}, the sum over prime-power divisors is sum a_i log r_i=log N. This identity is established for every positive integer, including N=1. At a distinct semiprime Lambda(N)=0 and (1*Lambda)(N)=log N, already obtainable from N. Neither scalar distinguishes the factors beyond the given product. Likewise tau(N)=4 throughout the promised domain and mu(N)=1. No general factor-extraction claim from these identities.

## Zeta function
For complex s with Re(s)>1, zeta(s)=sum n^{-s}=product_p (1-p^{-s})^{-1}. Absolute convergence of the log-derivative expansion follows locally uniformly from sum_{n>=2} log(n)n^{-sigma}<infinity for each sigma>1 (use the integral test); expanding each prime geometric series yields -zeta'(s)/zeta(s)=sum_{n>=1} Lambda(n)n^{-s}. Alternatively, multiplication of absolutely convergent Dirichlet series turns convolution 1*Lambda=log into zeta(s) sum Lambda(n)n^{-s}=-zeta'(s); Euler product is nonzero in this half-plane. These are exact analytic identities. No evaluation of zeta at a chosen point is shown to yield an individual factor of a supplied N. Extracting just the coefficient Lambda(N) would give zero for distinct semiprimes. The global prime information, coefficient extraction, precision requirements and query cost are separate issues. No numerical sampling or analytic continuation is attempted; no assertion that all analytic approaches are impossible.

## Conditional divisor-sum observation
For a distinct semiprime sigma_1(N)=1+p+q+N, so exact sigma_1 supplies the sum of the factors in addition to their product; the unordered pair is determined as the roots of the monic quadratic with these elementary symmetric coefficients. This is an informational equivalence under the distinct-semiprime promise, not an efficient way to evaluate sigma_1 from N. The reverse direction follows by expanding (1+p)(1+q). F15 hand-checked: N=35, divisors 1,5,7,35; sum 48, root sum 12, discriminant 4, roots 5 and 7. No implementation or performance claim.

## Cost and circularity ledger
| Object | What is available | Cost/dependency assessment |
|---|---|---|
| Direct Dirichlet convolution | N and f,g | Requires divisor traversal in direct definition; obtaining divisors is charged, not free |
| log N, tau(N), mu(N), Lambda(N) | N and distinct-semiprime promise | Values determined by N/promise; no additional discriminating data |
| Exact sigma_1(N) | Hypothetical exact oracle | Factor-pair information present; independent evaluation cost not established |
| Zeta/log derivative | Analytic identity in absolute convergence half-plane | Global prime-power encoding; no extraction or precision-cost bound supplied |
| Full N lookup | Fixed finite domain | C04 finite existence, storage cost; not a uniform scalable kernel |

A cheap forward arithmetic identity is not evidence of a cheap inverse. An oracle must be implemented independently of the target factors and all preprocessing, precision, storage and evaluation charged. C07 leaves general efficient arithmetic kernels open.

## Sources inspected
- Terence Tao, 254A Notes 1: Elementary multiplicative number theory (23 Nov 2014), equations (20), (29), (30), discussion of convolution and inversion: https://terrytao.wordpress.com/2014/11/23/254a-notes-1-elementary-multiplicative-number-theory/ . Inspected 2026-12-04; real s>1 presentation, complex half-plane extension justified by absolute convergence above.
- NIST DLMF 27.4 Euler Products and Dirichlet Series, https://dlmf.nist.gov/27.4 ; and 25.2 Definition and Expansions, https://dlmf.nist.gov/25.2 . Inspected 2026-12-04 for Euler-product and convergence context.
The elementary derivations and cost distinctions above are our own exposition of standard identities; no literature novelty claim, no Lean check of these analytic or divisor identities. C07 complete as scoped.
