# ZET-0103 — Algebraic Logic of Iterated Trajectories

- Status: concluded (Campaign A complete; general question open).
- Field: Discrete dynamics · Symbolic iteration · Algebraic logic · Reachability.
- Owner authorization: 2026-12-11, begin the proposed three-track research direction, incorporate useful independent feedback.
- Next action: none; explicit owner authorization required for further work.
- Budget: bounded desk mathematics and small CPU-only general mathematical controls; Collatz-specific work belongs in the dedicated repository, with a separately explicit scope and budget before experiments. No paid compute, external publication or manuscript.

## Owner's original question (verbatim excerpts)

> the idea is that ok we were working ont he infinite logic expression of all positive numbers and detecting when their function hits something. so maybe called breadth wise. but now i want to turn to the actual computation fo the function.

> the idea can we encode as a logical expression (using polynomials or whatever else) the logic fcondition of "if and when this function reaches 1".

> the idea is if we have a function C(m,n). m is the positive integer whose trajectory we care about. and n is the number of iterations.

> so maybe there are 3 research things. does function C exist (iterated or otherwise)? can we compute logic properties about it or its prospective trajectory and can we encode the logic of does it reach 1. we're talking about collatz

## Central question

Build useful mathematical representations of an individual evolving computation, not only a breadth-wise aggregation of its outcomes. For a map T and target set A, seek a parameterized representation C(m,n)=T^n(m) (or an equivalent representation) that supports algebraic manipulation of its prospective trajectory and its eventual target reachability. Standard uncompressed Collatz, target 1, is the motivating specialization. No assumption of termination or a preferred analytic extension. Existence of a representation is distinct from efficient evaluation, symbolic simplification, exact decision and proof discovery. Exact Boolean predicates, finite polynomial systems, other algebraic expressions, recurrence and operator descriptions are all allowed. Seek nontrivial independently justified reductions or useful classes, not only a restatement of the conjecture. No requirement that C itself be a single ordinary polynomial or an elementary closed form.

## Three tracks

A. Symbolic iteration: formulas, admissible branch words, coefficient dynamics, composition/summarization, alternate representations and cost.
B. Trajectory logic: exact equality, bounded descent, recurrence, target arrival, first-hit times, composition of temporal predicates and certificates.
C. Unbounded reachability: algebraic and analytic reductions, existential polynomial witnesses, least fixed point/preimage structure, and independent sufficient or negative certificates. Distinguish undecidability of arbitrary programs from the unresolved fixed Collatz map; never treat a general obstruction as proving Collatz unapproachable.

## Prior work and repository boundaries

[ZET-0002](../ZET-0002/PROBLEM.md) symbolic iteration; [ZET-0006](../ZET-0006/PROBLEM.md) orbit operators; [ZET-0090](../ZET-0090/PROBLEM.md) fast-forwarding; [ZET-0099](../ZET-0099/PROBLEM.md) conditional algebra; [ZET-0100](../ZET-0100/PROBLEM.md) residual logic; [ZET-0101](../ZET-0101/PROBLEM.md) completed A–D, exact restricted analytic compilation and computability boundary. Do not reactivate or duplicate those entries. Collatz C01 already derives admissible parity-word affine formulas, C05 analytic interpolation, C06 killed operators and C11 first-hit polynomial layers / bivariate identities; [dedicated Collatz repository](https://github.com/sguzman/collatz-research) canonical for map-specific experiments and conjecture-directed results. General methods and controls live here; Collatz-specific numerical/proof campaigns need named scope/budget in that repository. Preserve completed results and all parked campaigns.

## Completed roadmap

[Campaign A](CAMPAIGN.md), [starting model](MODEL.md), [queue](QUEUE.tsv), [claims](CLAIMS.tsv), [advisory](ADVISORY.md), [handoff](HANDOFF.md). A01–A07 complete. [Exact baseline and controls](A01.md). No novelty claim.

A01 derived exact generic guarded-affine and polynomial witness equivalence, uniform-unit residue/shift coding and limitations; 7168 baseline comparisons and 10457 word classifications passed. Mathematical arguments informal.

A02 completed: [guarded symbolic composition and iteration](A02.md), exact modular pullback guards, unit residue tables, guarded repeat powers, finite polynomial observables; 2039 word summaries and 7680 table queries tested. Proofs informal, no bit-time or novelty claim.

A03 completed: [composable temporal predicate algebra](A03.md), half-open first-hit summaries, two-ray descent, extrema/recurrence checks and guarded repeated interior search; 27648 observation controls passed. Proofs informal.

A04 completed: [polynomial witnesses](A04.md), exact guarded block SOS equations, interior/first-hit root predicates, recurrence and compact descent; 10752 predicate groups passed. Proofs informal; fixed-size unbounded reachability decision not established.

A05 completed: [unbounded reachability certificates](A05.md), least fixed points, discounted transform, finite source-checked arithmetic-ray rank and invariant certificates; 4330 finite systems and five generic infinite-domain controls passed. Proofs informal; no Collatz proof or universal decision.

A06 completed: [unified toolkit](A06.md), independent direct-ray source checker, bounded rank/avoid candidate pruning and seven serialized certificates. [Formal plan](FORMAL-PLAN.md). Collatz transfer plan parked; full semantic proof informal.

A07 completed: [final report](A07.md), [reproduction audit](AUDIT.tsv), [formal audit](FORMAL-AUDIT.txt). All 21 outputs reproduced and seven selected Lean theorems passed. No full formal checker proof or Collatz solution. Future Collatz transfer plan parked; no automatic continuation.
