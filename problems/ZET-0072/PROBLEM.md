# ZET-0072 — Arithmetic of Iterated Taylor Coefficients

- Status: paused (parked candidate).
- Field: Number theory · Formal power series.
- Owner authorization: historical excavation and curated intake only, 2026-12-03 local date; no research execution authorized.
- Source: H04, H08, H11, H25; [excavation ledger](../../audit/2026-12-03-historical-excavation/CONSOLIDATION.tsv), [candidate comparison](../../audit/2026-12-03-historical-excavation/CANDIDATE-COMPARISON.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivation and provenance

Historical cells factor rational coefficients of repeated sine compositions and extract coefficient arrays of iterated maps. See [symbol-mania.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/symbol-mania.wls#L13-L110), [iterated_coefficients.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/iterated_coefficients.wls#L428-L530), and [real_iteration.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/real_iteration.wls#L254-L294).

## Proposed question

For fixed n and d, what denominator and prime-valuation bounds describe the coefficients through degree d of the n-fold composition of a rational formal series with zero constant term?

## Candidate formalization

Start with f in x Q[[x]], f(x)=sin(x) as the historical example. Define a(n,k)=[x^k] f^{∘n}(x), f^{∘0}=x. Compare exact denominator valuations with bounds obtained by truncation and composition. Zero coefficients require a separate convention.

Agent-proposed reconstruction, not a claim that the owner specified these exact definitions.

## Preliminary context and limitations

Truncation modulo x^{d+1} is compatible with composition for zero-constant-term series. Factorial denominators of sine alone do not establish sharp bounds for iterates. Cosine compositions need separate treatment because their constant terms are nonzero. This asks about arithmetic of coefficients, not fractional iteration or operation-rank transfer (ZET-0002/0005).

No novelty claim, literature audit, executed experiment, independently verified theorem or checked formal proof is asserted. Historical scratch cells are not verified results.

## Possible first bounded task (not authorized)

If resumed, choose a small degree and iterate bound, derive denominator bounds and exact rational fixtures, then decide whether sharper valuations survive comparison with known formal-series results.

## Disposition

Intake complete (1/5 milestones); all subsequent milestones parked. No implementation or external publication authorized. No obligation to resume.
