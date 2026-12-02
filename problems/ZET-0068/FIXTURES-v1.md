# A-v1 fixture context and acceptance checklist

All outcomes are predicted from SPEC-v1.md; none are executed. Original V01–V20 retained without modification.

## Context

Unless a case says otherwise, configure currency X, source video, metric views, period 1, version 1, provenance tag p for every report, and the listed cohort. Each case starts with independent zero state, except replay cases which first settle the referenced case into a fresh state. All observations are externally finalized only after validation. V03's missing token is omitted. V06 reverses input ordering only; cohort order is canonical. V11 uses version 2 with changed count; V12 uses same snapshot and changed policy. V14 has exactly identical duplicate provenance. V18 configures currency X and Y with identical source/metric/cohort, settles both using the same snapshot, then checks both receipts and independent balances. V19 first settles V02. Test all success cases for exact receipt allocation, supply, balances and one key per successful currency/period. Test all errors and exact replays for structural equality of full pre/post state, including receipt count. Invalid inputs never finalize. No test is considered passed until actual execution is recorded.

## Additional acceptance cases

| ID | Inputs and context | Expected outcome |
| --- | --- | --- |
| V21 | a,b,c; 1,1,1; Fixed(1); fresh | Settled a:1,b:0,c:0; supply 1; key recorded |
| V22 | 100 IDs e000..e099, count 10^9 each; Linear(10^6) | Each 10^15; total 10^17; successful exact arithmetic |
| V23 | Same 100 IDs/counts; Fixed(10^9) | Each 10^7; total 10^9 |
| V24 | Empty cohort | Invalid; unchanged state |
| V25 | Cohort a,a,b | Invalid; unchanged state |
| V26 | a,b; a:1 with provenance p and a:1 with provenance q; b:0 | Conflict; unchanged state |
| V27 | V04 settled, same version but a count changed to 3 | Conflict; unchanged state |
| V28 | V04 settled, same counts but provenance of a changed to q | Conflict; unchanged state |
| V29 | V04 settled at period 1; identical counts and policy at period 2 | New settlement; a:14,b:6,c:0 cumulative; supply 20; two keys |
| V30 | V04 then request valid data for different cohort or source under currency X | Invalid; unchanged state |
| V31 | a,b; count 1 each; Linear(0) | Settled all zero; key recorded |
| V32 | Valid snapshot, Fixed(10^9+1) | Invalid; unchanged state |
| V33 | Valid snapshot, Linear(10^6+1) | Invalid; unchanged state |
| V34 | Missing b plus two conflicting reports for a | Conflict; unchanged state |
| V35 | Conflicting reports for a plus invalid nonmember report | Invalid; unchanged state |
| V36 | V04 with period 0 or version 0 | Invalid; unchanged state |
| V37 | V04 but identifier contains whitespace or provenance empty | Invalid; unchanged state |
| V38 | Valid prestate constructed with supply and a balance at u128::MAX; one new unit credit to a in an unoccupied key | Overflow; entire state unchanged; synthetic boundary injection, not a reachable-history claim |
| V39 | V04 exact replay with reports permuted and identical duplicate | AlreadySettled; unchanged state |
| V40 | V02 settled, later complete positive snapshot version 2 for same key | Conflict; unchanged state; no retroactive mint |

Twenty original and twenty additional predicted cases (40 total). A02 can implement these as individually named tests or explicitly documented equivalent parameterized cases. Any unable-to-run case remains unverified. V38 must be a clearly identified test-only state injection; do not add unsafe mutation to the public evaluator API solely for it. No proof or empirical result follows from these examples alone.
