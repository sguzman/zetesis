# A-v1 — nested local residual quadrature

2026-12-03. Frozen experimental mathematical specification for Campaign A. This is an interpretation of the owner's historical note, not a claim that the owner originally supplied these equations. A-v0 MODEL.md is retained. All theorem targets below remain unverified until A02 or later; no Lean execution in A01.

## 1. Domain and convention

Let a,b be real numbers with a<=b. Let f:[a,b] -> R (equivalently a real function restricted to this interval). Let N be a positive integer, r an integer >=2, and k a nonnegative integer. Set h=(b-a)/N and x_i=a+i h, for integers 0<=i<=N. Use uniform left endpoints; repeated nodes when a=b are intentional. All sums are finite, and all mathematics uses exact real arithmetic. Numerical floating-point certification is outside scope.

Define the integral I(f)=integral from a to b of f only when f is Riemann integrable on [a,b]. In Lean, use the real interval integral for interval-integrable functions; explicitly state the relevant hypothesis and identify the Riemann and interval-integral interpretations for continuous functions. Do not infer integrability for an arbitrary sampled function. For a=b the integral, all weighted sums, and all errors are zero. When proving analytic identities, use the relevant additivity and constant-integral facts. For a purely algebraic identity no integrability hypothesis is needed.

## 2. Coarse quadrature and local residual

$$Q_N(f)=h\sum_{i=0}^{N-1}f(x_i).$$

On cell [x_i,x_{i+1}], define signed residual g_i(t)=f(t)-f(x_i). Define the actual local signed error E_i as the integral of g_i on this cell, and actual global signed error E_N=I(f)-Q_N(f). The absolute global error is |E_N|, which need not equal the sum of absolute local errors. The alternative interpretation of integrating |g_i| is not the selected baseline: it would measure a nonnegative local deviation rather than supply the signed correction. Preserve this distinction for later discussion.

Define fine nodes x_{i,j}=x_i+jh/r for 0<=j<=r. For quadrature, j ranges only from 0 through r-1. The correction on coarse cell i is

$$D_i=\frac{h}{r}\sum_{j=0}^{r-1}g_i(x_{i,j}),\qquad D_{N,r}=\sum_{i=0}^{N-1}D_i.$$

Define corrected approximation A_{N,r}=Q_N+D_{N,r}. The global fine grid uses step h/r and left sample index m=ri+j for 0<=m<rN. Each m has a unique such i,j, with x_{i,j}=a+m h/r. No additional endpoint is counted. These are definitional conventions, not a proof of the target identity.

## 3. Exact identities to establish

C001: For any f, Q_N+D_{N,r}=Q_{rN}. No continuity or integral required. The local correction method is a signed residual construction; whether it gives a new numerical rule is a research question, not assumed.

C002: For Riemann-integrable f, E_N=sum_i E_i. Also target E_N-D_{N,r}=sum_i(E_i-D_i)=I(f)-A_{N,r}. The integral identities require integrability; the latter arithmetic rearrangement is exact.

C003: For finite k, define N_l=2^l N and

$$Q_N+\sum_{\ell=0}^{k-1}D_{N_\ell,2}=Q_{2^k N}.$$

The empty sum for k=0 is zero. This is a finite identity, not an assumption that any infinite series converges. A02 may derive convergence directly from the C004 bound for Lipschitz f.

## 4. Certified analytic targets

Let L>=0 be a supplied Lipschitz bound: for all s,t in [a,b], |f(s)-f(t)|<=L|s-t|. This implies continuity and integrability. L is external evidence/assumption, not inferred from samples. Define

$$B_N=\frac{L(b-a)^2}{2N}.$$

C004: |E_i|<=L h^2/2 and |E_N|<=B_N. Aim to prove via pointwise residual bound, integral of L(t-x_i) and triangle inequality. This is a deterministic worst-case certificate, not a statistical confidence interval.

C005: |E_N-D_{N,r}|<=B_{rN}=B_N/r and consequently I(f) belongs to [A_{N,r}-B_{rN}, A_{N,r}+B_{rN}]. Equivalently |E_N|<=|D_{N,r}|+B_{rN}; a possible lower bound is max(0,|D_{N,r}|-B_{rN}). These are target consequences to derive in A02, not independent assumptions. D alone is not a certified error bound. No asymptotic error-ratio premise, monotonicity of Q_N for general f, or improvement in actual absolute error is assumed. The guaranteed radius shrinks by r, which is distinct from a guarantee that every actual error shrinks.

## 5. Noncertification and comparison targets

C006: On a nondegenerate interval a<b, for any finite set S of sampled points in [a,b], there exist continuous functions f_0,f_1 agreeing on S but with different integrals. Stronger target: for any proposed finite nonnegative radius B determined solely by S and the all-zero values, a continuous f with those values can have integral greater than B. No fixed Lipschitz/derivative bound or other supplied function-class restriction is assumed. This addresses a finite transcript of samples, including nested grids; it is not a claim against certification with additional regularity information.

C007: Compare this formulation with composite quadrature, nested-grid difference estimators, adaptive quadrature, and extrapolation using at most eight verified primary or authoritative sources. The paper must distinguish this local residual interpretation from any genuinely distinct numerical algorithm and avoid novelty claims unless justified by evidence.

## 6. Verification and examples

FIXTURES-v1.md specifies exact expected results; no cases executed in A01. A02 gives independently written derivations and checks exact rational examples. A03 targets finite identities in Lean, with reindexing explicitly included or reported as a gap. A04 targets actual real interval-integral statements, not a purely axiomatized quadrature error function. Record every checked theorem and its assumptions, build command, pinned toolchain and axioms separately. Do not conflate a checked special case with the full target.

## 7. Scope

No new integration algorithm optimization, adaptive implementation, high-dimensional problem, or additional paper. No claim of mathematical novelty. Continue A02 on the next explicit continuation; all other topics parked.
