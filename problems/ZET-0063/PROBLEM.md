# ZET-0063 — Guarded Recursion and Productive Infinite Processes

- Status: paused (parked draft).
- Field: Logic · Type theory.
- Owner authorization: selective historical treatise audit and draft intake across formalizable disciplines, 2026-12-02.
- Source: [original treatise titles](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/treatise.md), [audit](../../audit/2026-12-02-treatise-notes/README.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivations (verbatim titles)

- T009: [ ] non-naive interpretation of recursion to offer halting-proof encoding of infinite recursion
- T102: [ ] Fastened recursive anchor points

Only titles are available in this source; no claim is made about the contents of any underlying essay. The following is an agent-proposed formalization, not an attribution of these definitions or claims to the owner.

## Proposed question

Which recursive specifications permit an infinite process whose every finite observation is computable?

## Candidate mathematical model

For streams over an alphabet A, use guarded equations s=a::F(s) with a precise productivity discipline. Distinguish structural termination, guarded corecursion, finite observation, and general partial computation. Model 'fastened anchor points' as a proposed guarded constructor or state invariant, not a settled interpretation.

## Preliminary context and limitations

Productivity is not termination of an infinite stream. General recursion cannot be made universally halting by re-encoding it. Restricted guarded systems can guarantee finite prefixes; a universal halting decider remains impossible. Related ZET-0001.

No novelty, empirical finding, verified theorem, or completed literature review is claimed. Any economic, social or scientific application needs explicit assumptions, valid measurement and evidence. The model is not a validation of the historical title.

## Possible first bounded task (not authorized)

Define a stream calculus with explicit guards, prove finite-prefix evaluation for a bounded fragment, and preserve unguarded counterexamples. No unrestricted claim.

## Disposition

Intake complete (1/5). All subsequent milestones parked. No implementation, external data collection or publication authorized. No obligation to resume.
