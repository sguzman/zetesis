# ZET-0056 — Rule-Based Chemical Computation

- Status: paused (parked draft).
- Field: Mathematical chemistry · Rewriting systems.
- Owner authorization: selective historical treatise audit and draft intake across formalizable disciplines, 2026-12-02.
- Source: [original treatise titles](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/treatise.md), [audit](../../audit/2026-12-02-treatise-notes/README.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivations (verbatim titles)

- T151: [ ] Modeling chemical dynamics with lambda calculus
- T152: [ ] Modeling chemical structure with lambda calculus
- T153: [ ] Modeling chemical reactions with game of life

Only titles are available in this source; no claim is made about the contents of any underlying essay. The following is an agent-proposed formalization, not an attribution of these definitions or claims to the owner.

## Proposed question

Which chemical reaction models can be encoded faithfully in rewriting calculi or cellular automata, and what properties survive the translation?

## Candidate mathematical model

Start with species counts n∈N^d and reactions a→b enabled when n≥a componentwise, updating n↦n−a+b. Represent each reaction as a rewrite rule, with separate optional rate semantics for stochastic or mass-action models. Explore a restricted term calculus for molecular structure and a grid automaton for spatial interaction.

## Preliminary context and limitations

An abstract reaction-count model need not preserve molecular geometry, kinetics or thermodynamics. Lambda terms and Game of Life are not automatically physically faithful chemical models. Stoichiometric invariants can be tested independently of rates.

No novelty, empirical finding, verified theorem, or completed literature review is claimed. Any economic, social or scientific application needs explicit assumptions, valid measurement and evidence. The model is not a validation of the historical title.

## Possible first bounded task (not authorized)

Prove a conservation invariant for a toy network and a simulation relation with its rewrite encoding. No real chemical synthesis or experimental procedure is proposed.

## Disposition

Intake complete (1/5). All subsequent milestones parked. No implementation, external data collection or publication authorized. No obligation to resume.
