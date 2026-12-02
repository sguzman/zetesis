# ZET-0065 — Fiscal Non-Extinguishment and Residual Taxpayer Rights

- Status: paused (parked candidate).
- Field: Formal political economy · public finance · institutional design.
- Source: conversation of 2026-08-22, preserved transcript archived 2026-09-07; framework recovered and confirmed by owner on 2026-12-02. Public summary preserves the six named rights and foundational principle; private transcript is not copied into the repository.
- Owner authorization: intake and inclusion in the public research archive; no research execution.
- Next action: none until explicit resumption.
- Research budget: none authorized.

## Motivation and proposed question

Can compulsory tax collection be specified so that individual fiscal rights survive collection, pooling and downstream expenditure, without requiring physical segregation of money?

The proposed foundational principle is **non-extinguishment**: compulsory transfer does not itself extinguish the contributor's residual fiscal rights. This is a proposed institutional rule, not a statement of current law.

## Proposed rights

| Right | Intended guarantee |
| --- | --- |
| Provenance | Trace the attributable value of a contribution through downstream allocations. |
| Attribution | Identify expenditures to which the taxpayer contributed and the attributed share. |
| Allocation | Direct a legally defined discretionary portion of the contribution among eligible public uses. |
| Refusal | Exclude specified destinations from the attributable contribution, within rules that remain to be defined. |
| Audit | Independently verify allocation transformations and compliance with the proposed constraints. |
| Standing | Permit the individual contributor to challenge a violation of these proposed rights, irrespective of the amount affected. |

These six rights and the foundational principle come from the original discussion of August 22, 2026. They are normative proposals, not existing legal entitlements.

## Candidate formalization

Consider a time-indexed fiscal ledger with taxpayers, pooled accounts, transfers and final expenditure events. Every contribution receives a persistent accounting identifier. Associate each flow with a nonnegative vector of attributed amounts indexed by contribution identifiers. An allocation rule distributes these amounts among successor flows. At each account, require incoming attributed amounts plus opening balances to equal outgoing attributed amounts plus closing balances, accounting explicitly for adjustments, refunds and any unit conversions.

For example, a contribution of one monetary unit may be attributed as 0.41 to health, 0.23 to water infrastructure and 0.36 to other eligible expenditures. Subsequent transfers retain their attribution according to the chosen rule. The aim is **physical pooling with legal individuation**: the cash itself may be fungible while accounting claims remain identifiable.

Candidate specification questions include:

- Which attribution rules are well-defined under pooling, transfers, split and merged payments?
- How should allocation and refusal constraints interact with mandatory spending, minimum funding, and competing individual preferences?
- What evidence would enable an independent auditor to detect an unauthorized allocation, and what remedy would a standing rule provide?
- When does attribution cease, and how should rounding, refunds, borrowing, non-tax receipts and indirect expenditure be handled?

## Preliminary limits

Conservation of accounting labels does not imply physical traceability of currency, causal economic incidence, or an enforceable property interest. An accounting allocation rule must be chosen; pooled cash does not determine a unique attribution. Some combinations of refusal rights, allocation preferences and mandatory budget obligations may be infeasible. Privacy, administrative cost, conflicts of interest, public-goods funding, jurisdiction and enforcement are unresolved. No fiscal, constitutional, legal or economic feasibility claim is made.

Related parked questions: [ZET-0034 (fungibility)](https://sguzman.github.io/zetesis/problems/ZET-0034/), [ZET-0044 (tax incidence)](https://sguzman.github.io/zetesis/problems/ZET-0044/) and [ZET-0049 (economic flows)](https://sguzman.github.io/zetesis/problems/ZET-0049/). This question concerns residual rights and institutional specification, rather than tax incidence alone.

## Research status

Parked; intake only. The original proposal and AI-assisted candidate formulation are preserved for future work. No legal research, implementation, proof, empirical assessment, or feasibility study has begun.

## Possible first bounded task (not authorized)

Define a finite ledger with two taxpayers, one pooled treasury account and several spending destinations. Specify conservation of attribution, allowed allocation and refusal sets, and an audit predicate. State the rights as proposed constraints, distinguish the mechanism from a legal enforcement regime, and identify what assumptions are needed for a well-formed specification. Any jurisdiction-specific legal analysis, implementation, or feasibility study requires a subsequent research authorization.
