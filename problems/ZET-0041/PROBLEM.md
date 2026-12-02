# ZET-0041 — Speculative Flow and Price-Impact Models

- Status: paused (parked draft).
- Field: Financial mathematics · Market microstructure.
- Owner authorization: selective historical treatise audit and draft intake across formalizable disciplines, 2026-12-02.
- Source: [original treatise titles](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/notes/treatise.md), [audit](../../audit/2026-12-02-treatise-notes/README.md).
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original motivations (verbatim titles)

- T055: [ ] How to measure the impact of speculative volumes on security prices
- T111: [ ] Stock price movement as summation of all speculative regimes at play
- T135: [ ] Iterative speculation
- T136: [ ] Speculative horizon

Only titles are available in this source; no claim is made about the contents of any underlying essay. The following is an agent-proposed formalization, not an attribution of these definitions or claims to the owner.

## Proposed question

How can multiple classes of order flow and speculative horizons be modeled, and under what assumptions can their individual price impacts be identified?

## Candidate mathematical model

Specify signed order flow q_t^(k) for participant class or horizon k, returns r_t=Σ_k λ_k q_t^(k)+ε_t as a baseline model, and a filtration describing information available at each time. Compare contemporaneous regressions, lagged response kernels and simulated structural models.

## Preliminary context and limitations

A decomposition is not identified if flows are unobserved, collinear or endogenous. Price movement is not necessarily an additive causal sum. Market microstructure already studies price impact, information and liquidity: https://www.sciencedirect.com/science/article/pii/S1386418104000382 . No predictive edge or trade recommendation claimed.

No novelty, empirical finding, verified theorem, or completed literature review is claimed. Any economic, social or scientific application needs explicit assumptions, valid measurement and evidence. The model is not a validation of the historical title.

## Possible first bounded task (not authorized)

First use synthetic known-regime data to test identifiability; real financial data, causal identification and out-of-sample tests would require separate approval.

## Disposition

Intake complete (1/5). All subsequent milestones parked. No implementation, external data collection or publication authorized. No obligation to resume.
