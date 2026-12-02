## Motivation and proposed question

Which chemical reaction models can be encoded faithfully in rewriting calculi or cellular automata, and what properties survive the translation?

## Proposed model

Start with species counts n∈N^d and reactions a→b enabled when n≥a componentwise, updating n↦n−a+b. Represent each reaction as a rewrite rule, with separate optional rate semantics for stochastic or mass-action models. Explore a restricted term calculus for molecular structure and a grid automaton for spatial interaction.

## Preliminary limits

An abstract reaction-count model need not preserve molecular geometry, kinetics or thermodynamics. Lambda terms and Game of Life are not automatically physically faithful chemical models. Stoichiometric invariants can be tested independently of rates.

## Status

Parked candidate, intake only. No novelty, empirical or proof claim.
