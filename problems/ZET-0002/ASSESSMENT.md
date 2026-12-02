# Historical assessment and counterexample ledger

This document records the preliminary AI-assisted assessment of the owner's 2023 manuscript. It is not a formal proof artifact or literature audit. The [unaltered original](sources/index.tex) is authoritative for historical wording; repaired statements below are explicitly distinguished from original assertions.

## C001 — Affine iteration (valid with qualifications)

Original section: Approach Proper, concluding examples for theta.

For real alpha, beta and x, define theta(x)=alpha*x+beta and theta^0=id. Then

$$\theta^{\circ n}(x)=\alpha^n x+\beta\sum_{k=0}^{n-1}\alpha^k.$$

The empty sum at n=0 is zero. When alpha != 1, the sum is (alpha^n-1)/(alpha-1); when alpha=1 it is n. Inductive check: applying theta multiplies the current expression by alpha and adds beta, shifting the geometric sum and appending its constant term.

Evidence: elementary derivation, not Lean-checked.

## C002 — Monomial iteration (valid on an explicit domain)

Original section: Approach Proper, concluding examples for epsilon.

For x>0, beta>0 and real alpha, let epsilon(x)=beta*x^alpha. Write S_n=sum_{k=0}^{n-1} alpha^k. Then

$$\epsilon^{\circ n}(x)=\beta^{S_n}x^{\alpha^n}.$$

This follows by induction from S_{n+1}=1+alpha*S_n, using positive-real exponent laws. Alternatively, log(epsilon(exp(y)))=alpha*y+log(beta), so this family is conjugate to an affine family on the real line. The domain restrictions avoid unjustified real exponent laws at negative or zero bases.

Evidence: elementary derivation, not Lean-checked. No novelty claim.

## C003 — Earlier quadratic formula (refuted)

Original equation label eq:closed-form-3 and repeated example: f(x)=a*x^2, proposed f(x,n)=a^(2n-1)*x^(2n); manuscript explicitly gives f(x,3)=a^5*x^6.

For a=1, x=2, n=3:
- Actual: 2 -> 4 -> 16 -> 256.
- Original formula: 2^6=64.

The exponents should grow as powers, not linearly with iteration. The corrected identity is a^(2^n-1)*x^(2^n), with exponent zero interpreted as the multiplicative identity. For example the third iterate is a^7*x^8. This is consistent with the manuscript's later general monomial formula for positive real inputs.

The earlier recurrence also omits the square on f(x,n-1); the intended recurrence is a*(f(x,n-1))^2.

Evidence: explicit arithmetic counterexample and corrected candidate identity. No Lean check.

## C004 — Polynomial degree (valid under conditions)

The later degree statement in the original manuscript is correct: for a nonconstant polynomial of degree d over a field, the degree of its n-fold composition is d^n (including n=0, the identity polynomial). The earlier 2n degree statement for quadratics is inconsistent with this later observation. The result follows from the nonvanishing leading coefficient in composition; it does not imply a compact formula for the full coefficient vector.

Evidence: standard elementary degree argument, not machine-checked here.

## C005 — Universal operation-rank shift (refuted under a specified interpretation)

Original rank convention: pi(0)=addition, pi(1)=multiplication, pi(2)=exponentiation. The concluding generalized formula for the n-th iterate is

$$\zeta(x,n)=\pi(i)\left(\pi(i+1)(x,\alpha^n),\pi(i+1)\left(\beta,\frac{\alpha^n-1}{\alpha-1}\right)\right).$$

Interpret pi(3)(a,b) as standard right-associated tetration for positive integer bases and heights, with T(a,1)=a and T(a,k+1)=a^{T(a,k)}. The n=1 expression then defines h(x)=T(x,alpha)^beta.

Choose i=2, alpha=2, beta=1, x=2, n=2. All tower heights are positive integers and alpha-1 is nonzero.

Actual iteration:
$$h(x)=T(x,2)^1=x^x,\qquad h(2)=4,\qquad h^{\circ2}(2)=4^4=256.$$

Original proposed formula:
$$\zeta(2,2)=T(2,4)^{T(1,3)}=T(2,4)=2^{2^{2^2}}=65536.$$

Here T(1,3)=1, so the outer exponent does not affect the counterexample. Thus 256 != 65536. This refutes this natural instantiation of the proposed unrestricted formula, not every conceivable operation hierarchy or every restricted transfer theorem.

Evidence: explicit finite counterexample; no Lean check.

## C006 — Reordering by operation rank (not valid without laws)

The manuscript suggests grouping larger-ranked operations and then smaller-ranked ones. Mere ranking cannot license commutation. For A(x)=x+1 and M(x)=2x, A(M(1))=3 whereas M(A(1))=4. Both are defined on natural numbers. A rank-only sequence cannot in general reconstruct a computation if it loses operands, order, or dependencies.

Evidence: elementary obstruction to arbitrary reordering. The manuscript does acknowledge noncommutativity; this is a limit on a prospective rewrite rule rather than a claim that it asserts every pair commutes.

## C007 — Higher operations as repeated lower operations (requires formalization)

Original equation eq:pi-reduc represents a higher-rank operation as composition of the preceding operation. Binary operations cannot simply be composed as unary endomorphisms without specifying currying, bound arguments, starting values, argument positions and domains. Multiplication as repeated addition and exponentiation as repeated multiplication are standard with appropriate recursion on natural-number arguments. Extension to arbitrary real inputs or arbitrary operations does not follow.

Evidence: typing/domain issue, not a refutation of properly defined hyperoperations.

## C008 — General transfer framework (unresolved)

Candidate repaired question: classify or give sufficient conditions for iteration identities to transfer across suitably related operation families. The affine/monomial conjugacy is a baseline, not a new theorem. Distinguish preservation of a semantic identity from a syntactic replacement of operators. A useful future formalism must define the class of expressions, evaluation, allowed rewrites, and the sense of closed form. No general theorem is claimed.

## Disposition

Preserve all original errors as historical evidence. Do not erase them from the source, silently substitute repaired claims, or claim an unresolved literature problem. No external literature audit, executable experiment, peer review, or Lean verification has occurred in this intake. Future research is parked pending explicit owner approval.
