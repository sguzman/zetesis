# Candidate model (to freeze in A01)

Let n,k be nonnegative integers, f^{∘0}=id. a_f(n,k) denotes ordinary Taylor coefficients at zero; k! a_f(n,k) denotes exponential coefficients.

Fixed-point formal case: over Q or a characteristic-zero field, f(0)=0, degree-d truncation is well-defined under substitution. Define M_ij=[x^i]f(x)^j for 1<=i,j<=d. Columns encode substitution; column 1 of M^n gives coefficients. For f'(0)=1, M=I+N, N strictly lower triangular, N^d=0, and M^n=sum_{j=0}^{d-1} binom(n,j) N^j. For first nonlinear degree r, N raises degree by >=r-1, giving candidate bound deg_n a_f(n,k)<=floor((k-1)/(r-1)). These are known/elementary baseline derivations, not campaign-verified results. Nonunit multiplier: triangular diagonal lambda^j, with possible repeated eigenvalues; examine exponential-polynomial behavior for nonzero lambda, and treat lambda=0 separately.

Example control: f=x/(1-x) has f^{∘n}=x/(1-nx), so for k>=1 coefficients n^{k-1}, with 0^0=1 in k=1. Historical sine low-degree targets: a(n,3)=-n/6, a(n,5)=(5n^2-4n)/120. Derive independently in A02.

Moving-center analytic case: c_n=f^{∘n}(0), c_0=0, c_{n+1}=f(c_n). Define g_n(x)=f^{∘n}(x)-c_n and h_n(t)=f(c_n+t)-f(c_n). Then g_{n+1}=h_n∘g_n and h_n(0)=0. Degree-d jet update is finite with derivatives at c_n, not with a fixed truncation of f at zero. Exp: c_{n+1}=exp(c_n), h_n(t)=c_{n+1}(exp(t)-1). Thus a(n,1)=product_{j=1}^n c_j. Higher coefficients via Bell polynomials; preserve symbolic orbit values. Cos: use exact derivative cycle at c_n. Distinguish identities conditional on orbit values from compact formulas in n alone.

Closed form hierarchy: C1 recurrence, C2 finite sum/matrix, C3 compact formula in n,k with specified functions, C4 structural arithmetic results. Compare expression size, evaluation cost, output bit-size and dependence on n,k. No assertion of an absolute closed-form boundary.
