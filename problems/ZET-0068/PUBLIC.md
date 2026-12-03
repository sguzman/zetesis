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

Under investigation: the first campaign's synthetic reference specification has been frozen. It compares fixed-budget and linear activity-dependent issuance, uses exact integer allocation with deterministic rounding, distinguishes incomplete data from observed zeros, and specifies replay-safe settlement as an abstract atomic transition. Forty acceptance cases are specified but not yet executed. Intake and formalization are complete; no proof, experiment, production network, external platform integration, or economic validation has been completed.

## Reference evaluator evidence

The synthetic A-v1 Rust evaluator passed all 40 specified acceptance cases in hosted CI on 2026-12-02 UTC. This includes finite examples of zero versus missing observations, deterministic rounding, replay rejection, independent currencies and overflow handling. This is computational acceptance evidence, not a proof of general correctness or economic feasibility. Mathematical analysis remains underway.

## Mathematical analysis

Seven human-readable deductive arguments support the abstract reference model's allocation conservation, zero/missing distinction, deterministic calculation, replay protection, fixed-budget scaling invariance, exact linear issuance and independent currency state. These are conditional on the frozen model's assumptions, including serial atomic settlement and externally accepted observations. They have not been machine checked or independently reviewed; they do not prove correctness of all implementation behavior or real economic viability. Incentive analysis remains underway.

## Synthetic incentive analysis

A bounded grid of 7,670 synthetic comparisons found that largest-remainder rounding can change a group's payout when its activity is split among multiple entity identifiers, even though aggregate activity is unchanged. Both gains and losses occur. Exact linear issuance is additive in counts; ideal rational fixed-budget shares are also group-additive before rounding. This distinguishes accounting conservation from incentive neutrality. These are abstract comparisons, not real platform evidence or economic validation.

## Observation and entitlement boundaries

A conditional information argument shows that a ledger restricted to identical observation transcripts cannot distinguish external worlds with different true activity. Authenticated reports, append-only history and deterministic settlement provide different guarantees from measurement truth. Entitlement and correction alternatives are documented, but no final oracle or account-control protocol is selected. The bounded investigation is complete; evidence audit and synthesis remain.
