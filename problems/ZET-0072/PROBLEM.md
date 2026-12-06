# ZET-0072 — Arithmetic of Iterated Taylor Coefficients

- Status: concluded (Campaign A complete; original broader questions remain open).
- Field: Number theory · Formal power series.
- Owner authorization: historical intake 2026-12-03; owner resumed and authorized campaign mapping 2026-12-06.
- Source: H04, H08, H11, H25; [excavation ledger](../../audit/2026-12-03-historical-excavation/CONSOLIDATION.tsv), [candidate comparison](../../audit/2026-12-03-historical-excavation/CANDIDATE-COMPARISON.md).
- Next action: none; await explicit owner authorization. [Final report](campaign-a/REPORT.md).
- Research budget: bounded CPU-only Campaign A completed; no further budget authorized.

## Original motivation and provenance

Historical cells factor rational coefficients of repeated sine compositions and extract coefficient arrays of iterated maps. See [symbol-mania.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/symbol-mania.wls#L13-L110), [iterated_coefficients.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/iterated_coefficients.wls#L428-L530), and [real_iteration.wls](https://github.com/sguzman/MathematicaMathFun/blob/f8cd2d6bd96ec6e356c4067e959504919bccf427/wls/real_iteration.wls#L254-L294).

## Proposed question

For fixed n and d, what denominator and prime-valuation bounds describe the coefficients through degree d of the n-fold composition of a rational formal series with zero constant term?

## Candidate formalization

Start with f in x Q[[x]], f(x)=sin(x) as the historical example. Define a(n,k)=[x^k] f^{∘n}(x), f^{∘0}=x. Compare exact denominator valuations with bounds obtained by truncation and composition. Zero coefficients require a separate convention.

Agent-proposed reconstruction, not a claim that the owner specified these exact definitions.

## Preliminary context and limitations

Truncation modulo x^{d+1} is compatible with composition for zero-constant-term series. Factorial denominators of sine alone do not establish sharp bounds for iterates. Cosine compositions need separate treatment because their constant terms are nonzero. This asks about arithmetic of coefficients, not fractional iteration or operation-rank transfer (ZET-0002/0005).

At historical intake, no novelty claim, literature audit, experiment or checked proof was asserted. Historical scratch cells are not verified results.

## Possible first bounded task (not authorized)

If resumed, choose a small degree and iterate bound, derive denominator bounds and exact rational fixtures, then decide whether sharper valuations survive comparison with known formal-series results.

## Disposition

Historical intake disposition: intake complete (1/5 milestones), subsequent milestones then parked. External publication remains unauthorized. No obligation to resume.

## 2026-12-06 — Owner's recalled intuition and expanded scope

> i was doing somethign where i would decompose real functions like exp into itss taylor sums i think. and then i would study the coefficients of the terms. then i was trying to generalize composing or iterationg the function a set number of times and then see what that meant for rthe coefficient. i suspected that it was mostly a scalar value byu which they icnreased but i never proved it. althought im doubtful now that that would work

Owner requested simple functions including exp and asked about known and feasible closed forms for every coefficient. Expand the question to exact coefficient dynamics and closed-form complexity while preserving denominator/valuation work. Fixed-point series and nonzero-constant analytic functions are distinct regimes. Earlier sections describe historical intake, not current authorization. [Campaign A](campaign-a/CAMPAIGN.md), [initial literature](campaign-a/SOURCES.md). No novelty claimed at architecture stage.

A01 complete: formalization milestone met by frozen model and bounded source audit. At A01 exit no proof or experiment completed.

A02: elementary controls, sine formulas and exact fixtures archived; see campaign-a/results/A02.md.

A03 complete: exact coefficient engine and verified finite evidence, see campaign-a/results/A03.md.

A04 complete: seven audited Lean declarations, with scope limits recorded in campaign-a/results/A04.md.

A05 complete: family coefficient formulas and bounded exact comparisons verified; see campaign-a/results/A05.md.

A06 complete: moving-center coefficient derivations and bounded verification archived in campaign-a/results/A06.md.

A07 complete: factorial denominator bound and bounded arithmetic/cost evidence archived; see campaign-a/results/A07.md.

## Final disposition

Campaign A concluded 2026-12-06, all eight packages complete; five lifecycle milestones met for the bounded campaign. [Final report](campaign-a/REPORT.md) and [claim ledger](campaign-a/CLAIMS.tsv) distinguish checked results, informal derivations and open questions. No new campaign or publication authorized.

## Coefficient dynamics program intake — 2026-12-06

Owner approved preserving these selected directions as future tracks of this existing problem, not resuming it or authorizing a campaign. Existing status, milestones and completed evidence remain unchanged.

- 2. Inverse function coefficients — Find structural relationships between the coefficients of a function and its inverse.
- 3. Multivariate function iteration — Generalize our substitution matrices to functions of multiple variables.
- 4. Asymptotic coefficient growth — Investigate what happens as both coefficient index and iteration count approach infinity.
- 6. Function iteration classification — Classify functions according to whether their coefficient dynamics are polynomial, exponential, periodic or more complicated.
- 10. Modular coefficient dynamics — Reduce iterated coefficients modulo primes and investigate periodicity and congruences.

Related: [ZET-0002](../ZET-0002/PROBLEM.md), [ZET-0005](../ZET-0005/PROBLEM.md), [ZET-0025](../ZET-0025/PROBLEM.md), [ZET-0028](../ZET-0028/PROBLEM.md), [ZET-0082](../ZET-0082/PROBLEM.md), [ZET-0085](../ZET-0085/PROBLEM.md), [ZET-0097](../ZET-0097/PROBLEM.md), [ZET-0098](../ZET-0098/PROBLEM.md). [Program index](../../docs/research-programs/coefficient-dynamics/README.md) · [complete selection ledger](../../docs/research-programs/coefficient-dynamics/INTAKE.tsv). No new research or website publication.

## Conditional and residual research intake — 2026-12-06

Cross-reference [ZET-0099](../ZET-0099/PROBLEM.md) for branching coefficient dynamics and [ZET-0100](../ZET-0100/PROBLEM.md) for residual coefficient functions. Campaign A remains concluded.

Owner-approved intake only; existing status, progress and campaign authorization unchanged.
