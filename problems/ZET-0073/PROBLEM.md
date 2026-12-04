# ZET-0073 — Multiplicative Differential Operators

- Status: paused (parked candidate).
- Field: Analysis · Nonlinear operators.
- Owner authorization: historical excavation and curated intake only, 2026-12-03 local date; no research execution authorized.
- Source: H17, H28; math-research line 196; [excavation ledger](../../audit/2026-12-03-historical-excavation/CONSOLIDATION.tsv), [candidate comparison](../../audit/2026-12-03-historical-excavation/CANDIDATE-COMPARISON.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivation and provenance

Historical [grim.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/grim.wls#L141-L253) and [complex-iter-fun.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/complex-iter-fun.wls#L120-L183) study exp(f'/f), fixed points and prescribed-output inversion. [Research list line 196](https://github.com/sguzman/math-research/blob/704b140efc5760d1e60380cf95727619cc9ee2bc/README.md#L196) mentions multiplicative function semantics with y=1 as baseline.

## Proposed question

Which invariant families, fixed points and periodic points occur under repeated multiplicative differentiation, and how does regularity constrain iteration?

## Candidate formalization

On a real interval, set T(f)=exp((log f)') for positive smooth f. Under log coordinates T is conjugate to ordinary differentiation on smooth real functions. Specify the interval and topology before asking about stability.

Agent-proposed reconstruction, not a claim that the owner specified these exact definitions.

## Preliminary context and limitations

T(fg)=T(f)T(g), T(cf)=T(f) for c>0. Fixed points satisfy (log f)'=log f and hence f=exp(C exp(x)); these are elementary informal derivations. Prescribed positive continuous output g gives f=C exp(∫log g), C>0, for one application. This is not ZET-0021's polynomial Euler spectral operator; multiplicative calculus is established.

No novelty claim, literature audit, executed experiment, independently verified theorem or checked formal proof is asserted. Historical scratch cells are not verified results.

## Possible first bounded task (not authorized)

If resumed, audit multiplicative calculus, classify a restricted analytic family using log coordinates, distinguish finite iteration from convergence, and record known results and any genuine residual question.

## Disposition

Intake complete (1/5 milestones); all subsequent milestones parked. No implementation or external publication authorized. No obligation to resume.
