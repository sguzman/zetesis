# Candidate model A-v0 — not frozen, not checked

Owner's note: "Nested riemann sum: While taking a riemann sum, use another riemann to calculate the error of the raw sum". On 2026-12-03 the owner described zooming in and doing the same operation, then requested a small Lean-and-paper investigation.

Proposed working interpretation: for a <= b and N>=1, define h=(b-a)/N, x_i=a+i h for i=0,...,N, Q_N=h sum_{i=0}^{N-1} f(x_i). In each cell define residual g_i(t)=f(t)-f(x_i). For integer r>=2, approximate its integral using r subcells of width h/r, and aggregate these local corrections:

$$D_{N,r}=\frac{h}{r}\sum_{i=0}^{N-1}\sum_{j=0}^{r-1}(f(x_i+jh/r)-f(x_i)).$$

Candidate identity: Q_N+D_{N,r}=Q_{rN}. This is a precise proposed formulation of recursive local residual integration, not the owner's originally supplied formula. A01 will derive and freeze the exact statements. Use interval-integral conventions from pinned Lean/mathlib when formalizing real analysis, and separate algebraic identities from analytic assumptions.

Desired certificate target under supplied Lipschitz constant L>=0: |integral_a^b f - Q_N| <= L(b-a)^2/(2N). Compare the corresponding refined bound on the residual error, and a telescoping dyadic refinement sequence. Distinguish exact residual integral from the finite quadrature correction. The difference D alone is not assumed to bound absolute error. No proof or literature review performed in this setup.

Alternate interpretation (not selected): use a nested sum specifically to approximate absolute error inside each cell, rather than signed correction. Preserve as ambiguity; A01 can distinguish the definitions without expanding the campaign.
