# ZET-0068 — External-Activity-Indexed Currency Networks

- Status: paused (Campaign A completed; follow-on roadmap parked).
- Field: Monetary systems · formal economics · distributed ledgers.
- Source: owner's cryptocurrency intuitions, 2026-12-02.
- Owner authorization: 2026-12-02 selected ZET-0068 for bounded research iteration; High setup now, Campaign A execution on explicit Medium resume. No production implementation, external APIs, real funds or launch.
- Next action: await explicit owner authorization of one follow-on campaign; see roadmap/INDEX.md.
- Research budget: CPU-only bounded synthetic analysis as defined in CAMPAIGN.md; no paid resources.

## Original intuition (verbatim)

> the second coin is very different. so again no proof of work or anything. or rather the notion of work is separate and lives outside the blockchain. or maybe i should download it on chain? we will see. well its treating certain platforms as a source to harvest statis for channels. so it has to parts. you make an account with the coin, then you pick a site. lets say social media but youtube for now. or maybe it can premake a virtual account for every youtubee channel? idk yet. then it can pay out coins relative to how much views you are getting. something like lets say 1000 coins will be handed out next period. idk what that is. but lets say a day. so every day at a certain time it will count the number of views made by all the channels and distribute those 1000 coins relative to channels viewing performance. And somehow you can claim a channel. Might be possible doing it the keybase way where you log a comment with the account that indicates some key or something that corresponds to your on chian account. idk yet. so that does make sense? like doesnt even have to be one currency or one site. like eveery site can have its own currency, freely traded and minted on demand to the site stats. like somehow if youtube had a day with 0 views. idk humanity went on vacation to the moon or something lmao. then the payout for that period would be 0 and no new coins are minted. or maybe im thinking of a network where anyone can start their own side chain for a site. like one place to store the truth of the stats and then different projections of coins or ecosystems however anyone wants. 
> 
> basically im moving away from the satoshi bitcoin maximzalize approach to the economics of crypto. im suspicious of it. i dont think it helped ppl get richer. and became too easy to scam ppl and rug pull. and hell it doesnt even have to be tied to just stats. it can be wins of a football team or gdp of a country. really anything.

## Motivation and proposed question

Can a currency network issue units according to independently observed external activity, instead of using competitive computational work to determine the recipients of new issuance?

The initial example is creator activity on a video platform: divide a period's issuance among channels proportionally to views obtained during that period. The owner is interested in multiple independently governed currencies and a shared record of observations from which different monetary rules could be derived. The motivation includes skepticism about speculative cryptocurrency economics, not an established claim about Bitcoin's historical effects.

## Candidate issuance rule

For a defined platform, observation interval $t$ and eligible channel set $C_t$, let $v_{i,t}\geq 0$ be channel $i$'s accepted incremental view count, and $V_t=\sum_{i\in C_t}v_{i,t}$. Let $B_t\geq 0$ be the intended issuance budget. One provisional rule is

$$m_{i,t}=\begin{cases}
B_t\,v_{i,t}/V_t & V_t>0,\\
0 & V_t=0.
\end{cases}$$

The illustrative budget is 1,000 units per day. With 600 and 400 accepted views in a two-channel example, allocation would be 600 and 400 units respectively. With no views, no new units are minted. A fixed budget when activity is positive and a budget that varies with aggregate activity are distinct candidate designs: the latter could use $B_t=F(V_t)$ with $F(0)=0$. Neither is selected. Fractional-unit or deterministic rounding rules would be required.

## Architecture of observations and monetary projections

- Observation layer: records a source, entity identifier, observation interval, measurement definition, data provenance and accepted value. External activity is evidence supplied to the system, not inherently true because it appears on a ledger.
- Identity and claim layer: binds an external channel identifier to a ledger account through a proposed proof of account control (for example, posting a challenge containing a public-key reference or signed nonce). Pre-created virtual channel accounts versus registered participants, custody of unclaimed allocations, ownership changes, revocation and disputes remain open. A proof of channel control is not necessarily a proof of personal identity.
- Issuance layer: a chosen rule maps accepted observations to balances and new units. Multiple currencies may use the same observation stream with different budgets, eligible entities, windows and payout functions. Separate ledgers, sidechains or other projection mechanisms are alternatives, not committed architecture.
- Transfer and exchange layer: optional transfers or exchanges among currencies. No liquidity, exchange value or interoperability is guaranteed.

Other possible inputs include sports results and national economic statistics; each requires its own entity, time, metric, verification and recipient rules. Using a statistic does not imply ownership of that entity, redemption against the underlying activity, or an investment return.

## Preliminary limits

External data can be unavailable, revised, incomplete or manipulated. Artificial views, bots, duplicated observations, disputed identities, platform access and reporting limits, and measurement incentives need explicit treatment. The denominator must identify an actual observed population; complete platform-wide counts may not be available. Missing observations are not zero activity. Oracle trust, finality, consensus, governance, data storage and corrections are separate from issuance allocation. Blockchain storage cannot certify the correctness of an external observation on its own. No economic value, fair reward, fraud resistance, environmental benefit or feasibility is established.

## Research status

Campaign A reference specification frozen; intake and formalization milestones complete. This is an AI-assisted candidate model, not a launched cryptocurrency, investment product, or verified monetary mechanism. No APIs, data, consensus protocols, economic outcomes, or executable tests have been researched or tested in the bootstrap.

## Original candidate first bounded task (refined by Campaign A)

Specify a synthetic observation record with three channels and two periods, a claim mapping and a deterministic issuance function. Define zero-activity versus missing-data behavior, rounding and duplicate-event rules, and compare fixed-budget versus volume-dependent minting. Later work may separately address identity, incentives, oracle trust, and multiple projections; no platform integration is authorized.

## Active campaign and handoff

[Campaign A](CAMPAIGN.md) defines the bounded question, acceptance criteria and future non-authorized paths. [MODEL.md](MODEL.md) is the provisional baseline, [QUEUE.tsv](QUEUE.tsv) the next work, [CLAIMS.tsv](CLAIMS.tsv) the candidate obligations, [TEST-VECTORS.tsv](TEST-VECTORS.tsv) unexecuted expectations, and [HANDOFF.md](HANDOFF.md) the Medium resumption procedure. These supersede the original candidate task; no other question is resumed.

## A01 specification freeze

[SPEC-v1.md](SPEC-v1.md) is the authoritative experimental baseline; MODEL.md is the preserved A-v0 proposal. [FIXTURES-v1.md](FIXTURES-v1.md) specifies the original 20 and 20 additional expected cases. No executable test or proof has been performed. No claim has advanced to verified.

## A02 implementation checkpoint

Research evaluator and V01–V40 tests authored in evaluator/; execution evidence pending. A-v1 unchanged.

## A02 verification complete (2026-12-02 UTC)

All 40 acceptance tests passed on pinned Rust 1.85.1 in hosted CI, confirmed from actual job logs; no failures or repairs. Evidence: results/A02.md and results/A02-tests.tsv. A02 complete, A03 ready. C001–C007 have finite test evidence only, no general proof. Research progress remains 2/5. All other investigations stay parked.

## A03 complete — 2026-12-02 (owner local date)

Recorded seven deductive arguments for C001–C007 under frozen A-v1 assumptions in results/A03.md. Clarified fresh-key zero settlement and pure-calculation scope. No machine-checked proof, new execution or implementation refinement proof. A02 evidence publication workflows 47001786606 and 47001786592 passed. A04 ready; progress remains 2/5, three of six packages complete. Other 68 questions parked.

## A04 complete — 2026-12-02 local date

Executed 7670 bounded synthetic comparisons in JavaScript, preserved script and full output. Split comparisons: 385 gains, 224 losses, 3141 unchanged. Unilateral increments: 0 focal losses, 46 unchanged competitors gaining. Deductive sensitivity, missing-data and supply/concentration examples recorded in results/A04.md. Independent small-integer evaluator, not Rust execution; no real platform data or economic viability claim. A05 ready; milestone remains 2/5.

## A05 complete — 2026-12-02 local date

Recorded conditional indistinguishability argument, threat/assumption table, entitlement and correction alternatives, and three primary-source orientations in results/A05.md. No real oracle, identity or correction implementation and no final design decision. A03 and A04 structural/site workflows passed (47005886225, 47005886212, 47007348888, 47007349355). All investigation packages A02–A05 documented; progress 3/5. A06 ready for evidence audit and conclusion. Other 68 questions remain parked.

## Campaign A closure — 2026-12-02 local date

A06 evidence inventory and synthesis recorded in results/A06.md. Recounted persisted grid and fixture-result rows, verified A05 CI/site success, reopened three primary sources. Six packages complete, five milestones complete for Campaign A. No new tests or machine-checked proofs; broader research remains open. Paused awaiting explicit owner authorization; no B–G campaign started. Closure publication checks pending.

## Follow-on roadmap prepared — 2026-12-02 local date

Owner authorized planning only for campaigns B–G, explicitly postponing research. [Roadmap](roadmap/INDEX.md) contains six independent plans, 36 parked packages, candidate obligations, dependencies, resource ceilings, activation and stop gates. Campaign A remains complete (5/5); final closure structural CI 47013848379 and Pages 47013848375 passed. No research or implementation begun, no campaign selected, no progress reset, no public summary changed. All 69 topics remain parked. Future explicit authorization must identify a campaign; generic continue does not activate one.
