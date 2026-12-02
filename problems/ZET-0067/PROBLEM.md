# ZET-0067 — Unconditional Person-Based Currency Issuance

- Status: paused (parked candidate).
- Field: Monetary systems · formal economics · distributed ledgers.
- Source: owner's cryptocurrency intuitions, 2026-12-02.
- Owner authorization: minimal intake and public presentation under standing instruction that all registered questions appear on the site; no research or implementation.
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original intuition (verbatim)

> a coin that is given freely to a person without work. im kinda an environemntalist and dont want to do useless computation. so it just gives you free money. but thats it. i havent worked out anything else about it. obviously it has many problems will i have to solve in the future. but i can leave that for the future when i try to formalize it.

## Motivation and proposed question

Can a monetary system issue currency directly to eligible people without requiring labor, expenditure of capital, or competitive computational work as the condition for receiving new units?

The owner's motivation is environmental: avoid computation performed solely to compete for issuance. This is an unconditional currency grant proposal, not yet a universal basic income specification, a claim of purchasing power, or a consensus protocol.

## Minimal candidate model

Let $P_t$ be the eligible persons at an issuance event $t$. A provisional grant rule assigns $g_t(p)\geq 0$ to each $p\in P_t$, independently of any labor or mining performed by that person. Equal grants $g_t(p)=a_t$ are one possible interpretation, not a requirement already chosen by the owner. Total newly issued units are

$$I_t=\sum_{p\in P_t}g_t(p).$$

The eligibility set, one-time versus recurring issuance, grant magnitude, identity verification, transfer rules, supply policy, and consensus are unspecified. A system could use a ledger without proof-of-work mining; which ledger and trust model it uses remain open.

## Preliminary limits

Creating monetary units does not itself create goods, services, income of stable purchasing power, or wealth. Eligibility and duplicate claims raise identity, inclusion, privacy and governance questions. A recurring grant may have consequences for supply, incentives and prices that depend on the wider economy. Issuance without proof of work does not imply zero computation, zero energy use or secure consensus. No claim is made about sustainability, value or feasibility.

## Research status

Parked; intake only. This is an AI-assisted minimal formulation of the owner's idea. No monetary model has been validated, no consensus algorithm selected, and no currency has been implemented or launched.

## Possible first bounded task (not authorized)

Define a finite population and a one-event issuance rule. State eligibility and balance invariants, then distinguish alternative recurring issuance models and identity assumptions. Do not pick a consensus mechanism or monetary policy before the owner authorizes a subsequent campaign.
