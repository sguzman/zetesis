# ZET-0071 — Factoring Kernels and Feature Extraction from Integer Encodings

- Status: concluded (Campaigns A/B/C/D complete; original question remains open).
- Field: Computational number theory / signal processing.
- Source: owner's new idea in conversation on 2026-12-03.
- Owner authorization: original intake preserved; explicitly resumed for bounded Campaign A on 2026-12-03 local date after historical excavation. High architecture only until owner switches to Medium and continues. Public summary under standing archive instruction.
- Next action: none; await explicit owner authorization. See campaign-d/REPORT.md and HANDOFF.md.
- Research budget: proposed bounded CPU-only defaults in campaign-d/CAMPAIGN.md; no paid/GPU/external-target work.

## Original intuition (verbatim)

> its the idea of creating a "factoring kernel". so treating a larger number as a sequantial thing. think of the way convolution kernels are used in computer vision or to process images to extract features. well idk if i want to make the integer a picture or process it some way or just retain it 1d sequent8ial but these are things i can play with. and then finding a kernel, maybe even tailored to the numbeer, to extract features. like the ultimate goal is to factor it but even if i dont factor it or its not feawsible to do ti with this papproach, i can still spit out "features" . like quasi-factored features that might tell us about its factors or narrow them down or something.

## Proposed question

Can a large integer be encoded as a sequence or array and processed by convolution-like kernels to extract features meaningfully associated with its multiplicative factors, even when those features are insufficient to recover a full factorization?

The picture is an optional representation, not a requirement. The kernel could be fixed, learned across a class of integers, or tailored to the particular integer. No choice of encoding or kernel family is frozen. The primary ambition is full factor recovery; the fallback is a meaningful and measurable reduction of uncertainty or candidate-search cost.

## Tentative formal vocabulary (agent-proposed, not a theorem)

For an integer n>=2, choose a computable encoding E(n) (e.g. base-b digits, optionally reshaped into a 2D array, or an arithmetic sequence constructed from n). A candidate kernel K may act by a finite sliding-window operation such as

$$y_i=\sum_{j=0}^{w-1} K_j E(n)_{i+j}.$$

A feature map F can aggregate the responses (or use another kernel family). A number-conditioned version K(n) is permitted only when the complete cost of computing or selecting K(n) is included, and it does not receive the unknown factorization as an oracle. The output need not itself be a factor: it could be a candidate divisor score, factor size interval, residue constraint, or a ranking over possible factors. Any claimed exact divisor is checked by arithmetic.

## Original candidate research questions (intake; later branches not authorized)

- Which encodings preserve or expose multiplicative structure? A mere reshaping of digits adds no new information, though it may change the inductive bias.
- Are 1D convolutions, 2D spatial kernels, multi-scale windows, modular/residue encodings, or arithmetic operators useful feature maps? Can carrying in base-b multiplication frustrate local patterns?
- What would count as a quasi-factored feature: a sound constraint, a calibrated probabilistic prediction, or a measurable search-space reduction? Distinguish these explicitly.
- Can feature quality generalize to unseen integers, different bit lengths and factor distributions, without leakage from known factors or dataset construction?
- Does any feature or factor-search speedup survive comparison against cheap ordinary arithmetic baselines, taking encoding, kernel selection/training, inference and final verification into account? For n-tailored kernels, count all per-instance work.
- A negative result (features not predictive beyond baselines, or cost exceeding direct search) is an acceptable outcome.

No empirical result, claimed shortcut, complexity bound, novel factorization method, literature search, code, or formalization is offered at intake. The term factoring kernel is the owner's provisional name, not an established technique asserted here. If resumed, first select a finite synthetic integer distribution, measurable targets and fair computational baselines; then authorize a bounded campaign.

## Historical provenance recovered during excavation

See [HISTORICAL-ANTECEDENTS.md](HISTORICAL-ANTECEDENTS.md) for the source-linked handoff from the completed historical excavation. The handoff enriches the existing intake only; no experiments or research milestones beyond intake completed. This paragraph records the historical handoff, before current resumption.

## Campaign A — activated for bounded formalization

See [CAMPAIGN.md](CAMPAIGN.md), [MODEL.md](MODEL.md), [QUEUE.tsv](QUEUE.tsv), [CLAIMS.tsv](CLAIMS.tsv) and [HANDOFF.md](HANDOFF.md). Initial design restricts synthetic small semiprimes, measures incremental predictive value and total search cost separately, and predeclares validity/stop conditions. No implementation, experiments, or mathematical results yet. Intake remains the only completed lifecycle milestone until A01 verifies the formalization and fixtures.

## A01 result

Primary generator verified by owner runs; see A01-VALIDATION.md. Formalization complete, investigation underway. No predictive evidence yet.

## Campaign A conclusion
See CAMPAIGN-A-REPORT.md. Both predictive and cost gates failed in both realizations. All planned packages closed with documented limitations. Inverse kernel discovery remains proposed, not activated.

## Campaign B — inverse discovery architecture
Owner switched to High and continued after Campaign A closure. See [Campaign B](campaign-b/CAMPAIGN.md), [model](campaign-b/MODEL.md), [queue](campaign-b/QUEUE.tsv), [claims](campaign-b/CLAIMS.tsv), [handoff](campaign-b/HANDOFF.md). Architecture only, exact parameters agent proposed; Medium continuation accepts them and begins B01. Prior A result preserved. New lifecycle formalization in progress; no B measurements yet.

## B01 closure
Owner verified nine tests, 4608 fresh products, zero A product overlap and 64 matched inverse cases. See campaign-b/B01-VALIDATION.md. B02 ready; no inverse fits yet.

## Campaign B conclusion
See [final report](campaign-b/REPORT.md) and [claim ledger](campaign-b/CLAIMS.tsv). All six packages complete; all four transfer acceptance gates failed, no demonstrated useful factor-bit prediction beyond matched controls. Inverse fitting is feasible, but single-product fits overfit and selected shared coefficients were unstable across fresh realizations. Negative bounded result, not universal impossibility. Further arithmetic-aware representations and theoretical limitations parked as proposals only. Five lifecycle milestones complete; no new campaign authorized.

## Campaign C — existence, expressivity and impossibility
Owner explicitly authorized High mapping on 2026-12-04, then Medium iteration. Investigate rigorously what observation-only kernels cannot recover, which restricted kernels can exist, and carry-aware/arithmetic representations. See [campaign](campaign-c/CAMPAIGN.md), [model](campaign-c/MODEL.md), [queue](campaign-c/QUEUE.tsv), [claim ledger](campaign-c/CLAIMS.tsv), [handoff](campaign-c/HANDOFF.md). Agent-proposed bounds, no proof or computation yet. A/B remain closed; their negative evidence is not a universal impossibility result.

C01 formalization complete; frozen specification and expected fixtures, no verified theorem yet.

C02 verified seven general algebra declarations and four residue fixtures in Lean; unrestricted group-domain decoder impossibility checked. Restricted prime-domain limits still open.

C03 complete: observation-fiber equivalence checked in Lean; finite mask study and witness audit completed on hosted CI. At 20-bit product width every tested local mask conflicts for exact smaller factor and each interior bit; best finite-domain exact-p bound below 20%. No universal or asymptotic claim.

C04 complete: generic affine midpoint obstruction checked in Lean; 23 local rectangle certificates and 101 collisions validated in bounded 12-bit study. No full-width four-point certificate found, no separability conclusion.

C05 complete: carry recurrence, weighted telescope, terminal zero, bound and uniqueness checked in Lean; product and prefix bridges documented as informal. C06 bounded gate satisfied.

C06 complete: bounded synthetic arithmetic pilot correct on 78/78 cases; no demonstrated cost advantage relative to elementary trial division. C07 ready.

C07 complete: exact arithmetic identities and conditional divisor-sum information audited; no efficient extraction established. C08 synthesis next.

## Campaign C conclusion
[Final synthesis](campaign-c/REPORT.md), [evidence index](campaign-c/EVIDENCE.tsv), [fixture evidence](campaign-c/FIXTURE-EVIDENCE.tsv). Eight packages complete, 28 audited Lean declarations, restricted observation and affine obstructions, exact carry algebra, bounded arithmetic pilot and symbolic oracle-cost audit. No efficient general kernel established, no universal impossibility. All five lifecycle milestones complete. Stop; no active research or automatic Campaign D.

## Campaign D — representation-first embeddings
Owner approved the proposed six-package direction in High on 2026-12-04. See [campaign](campaign-d/CAMPAIGN.md), [model](campaign-d/MODEL.md), [queue](campaign-d/QUEUE.tsv), [claim ledger](campaign-d/CLAIMS.tsv), [handoff](campaign-d/HANDOFF.md). Architecture and bounded source orientation only; no new proof or experiment yet. A/B/C preserved. D01 ready on Medium continuation accepting agent-proposed scope. Original question remains open.

D01 complete: six-family taxonomy, frozen model, thirteen manual fixture expectations and deterministic rank-study conventions. No new checked theorem or executed experiment yet.

D02 complete: five general information/collision/injectivity declarations and two fixtures checked in Lean; logarithmic precision argument informal. D03 ready.

D03 complete: seven general representation-law declarations and four fixtures checked in Lean; CRT completeness and valuation bridge informal. D04 ready.

D04 complete: five general declarations and five fixtures checked after one repair; general polynomial basis and matrix-rank bridges informal. D05 ready.

D05 complete: six fixed maps on fourteen products, twelve certified minors, exact rational ranks 11,12,14,14,6,14. No target fitting or factoring utility established. D06 ready.

## Campaign D conclusion
[Final synthesis](campaign-d/REPORT.md), [evidence index](campaign-d/EVIDENCE.tsv), [fixture audit](campaign-d/FIXTURE-EVIDENCE.tsv). Six packages complete; 28 audited Lean declarations, four Rust tests, twelve certified modular minors, six exact rational ranks. One-hot residues achieve full finite row rank with half the materialized bits of the quadratic maps, not evidence of transferable factor prediction or efficiency. All five lifecycle milestones complete. Original question remains open. Stop; no automatic Campaign E.

## Coefficient dynamics program intake — 2026-12-06

Owner approved preserving these selected directions as future tracks of this existing problem, not resuming it or authorizing a campaign. Existing status, milestones and completed evidence remain unchanged.

- 8. Prime factorization dynamics — Encode integer transformations in coefficient spaces and investigate whether factorization becomes easier.

Related: [ZET-0083](../ZET-0083/PROBLEM.md), [ZET-0096](../ZET-0096/PROBLEM.md). [Program index](../../docs/research-programs/coefficient-dynamics/README.md) · [complete selection ledger](../../docs/research-programs/coefficient-dynamics/INTAKE.tsv). No new research or website publication.
