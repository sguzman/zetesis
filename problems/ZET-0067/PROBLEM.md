# ZET-0067 — Unconditional Person-Based Currency Issuance

- Status: formalizing (Campaigns A/B/C/D/E/F complete; Campaign G active).
- Field: Monetary systems · formal economics · distributed ledgers.
- Source: owner's cryptocurrency intuitions, 2026-12-02.
- Owner authorization: original intake/public presentation; on 2026-12-12 explicitly resumed theoretical investigation within Zetesis, with Lean verification before possible graduation. No currency implementation or separate repository authorized.
- Next action: G03 three bounded candidate contracts and component tests; see campaign-g/PLAN.md.
- Research budget: bounded theoretical and CPU-only work per campaign-g/PLAN.md.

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

Originally parked at intake; Campaigns A/B/C/D/E/F complete; G active. No monetary model has been validated, no consensus algorithm selected, and no currency has been implemented or launched.

## Historical candidate first bounded task

Define a finite population and a one-event issuance rule. State eligibility and balance invariants, then distinguish alternative recurring issuance models and identity assumptions. Do not pick a consensus mechanism or monetary policy before the owner authorizes a subsequent campaign.


## Resumption — 2026-12-12

The owner clarifies that the end objective is UBI: recurring free grants at fixed rates for existing, with possible families of currencies tied to demographic membership, age, nationality, or developmental goals. Inflation and speculative/short-selling resistance are desired properties, not established consequences. Trusted third-party verification of eligibility is a candidate approach. Economic viability, fairness, identity, privacy and adversarial resistance remain open. Related: ZET-0068 external-activity-indexed currency networks; Circles is a relevant literature lead to investigate. The original intuition remains above unchanged.

Research now proceeds through [Campaign A](CAMPAIGN.md), [reference model](MODEL.md), [claim ledger](CLAIMS.tsv), [queue](QUEUE.tsv) and [handoff](HANDOFF.md). A01–A06 complete; see [A02 results](results/A02.md), [A03 composition](results/A03.md), [A04 checked Lean results](results/A04.md) and [A06 synthesis](results/A06.md). Later campaigns and graduation require authorization. Public presentation is unchanged.

A05 bounded primary-source orientation complete: [literature and assumptions audit](results/A05.md). A04 verified 13 scoped theorems. Campaign B subsequently authorized.

## Campaign B activation — 2026-12-12 local

Owner explicitly authorized the proposed bounded compositional architecture campaign. [Plan](campaign-b/PLAN.md), [typed model](campaign-b/MODEL.md), [claims](campaign-b/CLAIMS.tsv), [queue](campaign-b/QUEUE.tsv). B01–B06 complete; ten scoped Campaign B Lean declarations checked. See campaign-b/results/B05.md and results/B06.md. [Accounting proofs](campaign-b/results/B03.md), [family composition](campaign-b/results/B04.md). [Architecture comparison](campaign-b/results/B02.md). A closure structural and Pages CI passed. Preserve A lifecycle record and use B queue for current progress. No standalone repository, implementation or final policy selected. Campaign B is parked.

## Campaign C activation — 2026-12-12 local
Owner authorized economic viability and adversarial market dynamics. [Plan](campaign-c/PLAN.md), [model](campaign-c/MODEL.md), [C01 results](campaign-c/results/C01.md). C01–C06 complete. [Verified economic synthesis](campaign-c/results/C06.md): 14 additional scoped Lean declarations and four reproduced numerical suites. Campaign C parked. A/B preserved; no live currency or policy selection.

## Campaign D activation — 2026-12-13
Owner explicitly authorized endogenous economic feedback and productive demand. [Plan](campaign-d/PLAN.md), [reference economy](campaign-d/MODEL.md), [D01 results](campaign-d/results/D01.md). D01–D06 complete. [Verified synthesis](campaign-d/results/D06.md): 17 additional scoped Lean declarations, four reproducible simulation suites. Campaign D parked. A/B/C artifacts preserved. No final monetary policy, economic validation or standalone repository.

## Campaign E activation — 2026-12-13
Owner explicitly authorized identity, eligibility and privacy-preserving attestations. [Plan](campaign-e/PLAN.md), [trust model](campaign-e/MODEL.md), [E01 results](campaign-e/results/E01.md). E01–E06 complete. [Verified synthesis](campaign-e/results/E06.md): 20 additional scoped Lean declarations, four byte-identically reproduced suites. Campaign E parked. A–D preserved. No real identities, final eligibility policy, cryptographic protocol or standalone repository.

## Campaign F activation — 2026-12-13
Owner explicitly authorized distributive fairness and intergenerational sustainability. [Plan](campaign-f/PLAN.md), [reference model](campaign-f/MODEL.md), [F01 results](campaign-f/results/F01.md). F01–F06 complete. [Verified synthesis](campaign-f/results/F06.md): 26 additional scoped Lean declarations, four byte-identically reproduced suites. Campaign F parked. A–E preserved. No real demographics, economic validation, final fairness criterion or monetary policy chosen.

## Campaign G activation — 2026-12-13
Owner explicitly authorized integrated architecture and tradeoff synthesis. [Plan](campaign-g/PLAN.md), [integration contract](campaign-g/MODEL.md), [requirements](campaign-g/REQUIREMENTS.tsv), [G01 results](campaign-g/results/G01.md). G01–G02 complete; G03 ready. A–F preserved. No chosen currency, policy, implementation or graduation authorization.
