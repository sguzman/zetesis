# Campaign A — Final synthesis

Closed 2026-12-10 local date. All seven bounded research packages completed; core Lean candidates remain unchecked at closure. Original research question remains open in general. Zero/nonzero is the minimum useful outcome, not a limitation on the allowed mathematical methods. Exact evaluation, closed forms, certified approximation, convergence acceleration and computational shortcuts count equally as substantive progress when they advance the objective.

## Results and what they actually establish

| Package | Main result | Evidence / limit |
| --- | --- | --- |
| [A01](A01.md) | Encode infinitely many decidable predicates in a finitely described analytic residual; totality in an upper semicomputable integral | Informal proof; uniform computable-real representation of arbitrary totality is impossible |
| [A02](A02.md) | Finite deterministic systems: det(I-P)=1 iff all states terminate; otherwise 0 | Informal proof; 8,477 maps exhaustively checked |
| [A03](A03.md) | Finite symbolic descent and cycle certificates classify an infinite parametric family of infinite-state maps | Informal proof; 72 parameter pairs, 18,432 orbit controls; not arbitrary recursive maps |
| [A04](A04.md) | Compositional zero algebra, nested limits and exact Pi1/Pi2 uniform representation boundaries | Informal proof; 66,066 Boolean matrices; arbitrary effective evaluation does not follow |
| [A05](A05.md) | Weighted Abel-resolvent, fixed-point and dual occupation-measure certificates | Informal proof; 126 residue systems; heavy-tail example rules out bounded-resolvent necessity |
| [A06](A06.md) | Rational analytic residuals from periodic coefficients, actual logarithmic integral values, antecedents | Three symbolic derivative/endpoint checks reproduced; no general extraction of periodicity or speedup established |
| A07 | Synthesis, reproducibility and prior-art audit | All four archived computational harnesses reproduced byte-identical TSV in V8; local SymPy checks repeated; formal CI not yet available |

## What has been achieved

The existence of a finite mathematical description for an infinite logical computation is not the fundamental obstacle. We can represent a broad range of countably quantified or recursively specified statements in a nonnegative analytic residual, with truth equivalent to its integral being zero. On concrete restricted classes, finite certificates give exact classifications. Periodic and eventually periodic residual coefficients additionally permit exact computation of the actual integral by rational generating functions and partial fractions. These satisfy the bounded acceptance criteria in CAMPAIGN.md.

The general obstacle is effective evaluation and certificate construction. Uniform computable nonnegative reals can represent precisely co-c.e. zero predicates; arbitrary totality is strictly harder. An upper semicomputable residual can represent the latter but is not automatically a decidable zero test. A finite formula using limits may simply encode the original difficulty. No universal shortcut, solution of Collatz, novelty or general efficiency gain follows.

The analytic formulation can still be productive: it enables independent inequalities, explicit resolvents, series identities, symbolic structure discovery and direct integration. In particular bounded weighted occupation mass suffices for zero, but need not exist at fixed weights even if every trajectory terminates. A scalar normalized resolvent limit can vanish when operator-norm convergence fails. Avoid replacing these distinctions by numerical tolerances or overrestricting the research to avoiding integration.

## Literature audit addendum
A07 independently rechecked the abstracts of Bagnara et al. (https://arxiv.org/abs/1004.0944) and Neklyudov (https://arxiv.org/abs/2106.11859), Norris hitting-time search excerpt, and the Stanford Encyclopedia hierarchy statement (https://plato.stanford.edu/entries/recursive-functions/, section 3.7; TOT Pi2-complete). A particularly close antecedent surfaced: Aleksandar Perisic, The Abel–Collatz Resolvent, v2, July 18 2026, https://doi.org/10.5281/zenodo.21428651. The public description explicitly connects full-support Abel mass, removal of terminal contribution, and vanishing transient pole coefficient. This is close to A05's Collatz specialization and further rules out any unsupported priority claim for that reformulation. The source is a preprint; only its public description was reviewed, not its full PDF or proposed proof mechanisms. It is not evidence of a Collatz solution. General logical compositional and effective-real classifications here are also not claimed novel. A deeper novelty or technical comparison would require a separately authorized investigation.

## Evidence audit

All four archived A02–A05 scripts were fetched at commit e5eea9714db812a244cdba0eb6667518865b4aab, executed in the available V8 isolate, and their returned TSV matched the archived outputs byte-for-byte (see [audit](AUDIT.tsv)). 328,161 recorded check groups across the four packages (58,546 + 2,790 + 264,426 + 2,399); A03 separately recorded 18,432 orbit controls and 367,136 transitions, not added to that total. These are heterogeneous check groups, not independent theorem proofs. No separate Node execution was performed. Local SymPy 1.14.0 independently reproduced all three A06 derivative and endpoint expressions; stdout in [a07-symbolic-audit.txt](a07-symbolic-audit.txt). Local lean/elan/lake executables unavailable. Five candidate theorem declarations in [lean/ZeroCertificates.lean](lean/ZeroCertificates.lean) have not been elaborated or axiom-audited; hosted run https://github.com/sguzman/zetesis/actions/runs/48691394155 was queued when checked. Structural runs for A02–A06 were queued; earlier activation run 48682735377 succeeded. Several superseded Pages runs were cancelled. No PUBLIC.md changed. No formal verification milestone awarded on this evidence. Closure commit's own CI not yet observed.

## Potential future directions (not authorized or scheduled)
1. Automatic synthesis of residual representations with demonstrably tractable structure (periodic, rational, algebraic or functional-equation classes). Compare against direct evaluation and report total construction + evaluation cost, not just integration cost.
2. Exact integral evaluation and certified accelerated bounds for those classes. Investigate whether useful functional equations can be derived from transition rules without knowing the truth of the original statement.
3. Symbolic occupation-measure and ranking certificate synthesis with sound finite checks; compare counterexamples and failure rates against existing termination tools.
4. Extend to further logical classes only with explicit hypotheses, preserving effective approximation and zero-test boundaries.

These are leads, not active tasks or promised results. No automatic follow-on. The core proof candidates can be revisited upon explicit resumption using their hosted run; no waiting loop. Campaign A is concluded, the general question is not solved.
