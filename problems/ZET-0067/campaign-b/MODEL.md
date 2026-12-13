# B01 — typed monetary interface v0.1

Status: frozen candidate reference for B02–B05, 2026-12-12 local. Not a production protocol or monetary policy. All sets finite in a fixed research horizon; arithmetic exact, Nat smallest units unless explicitly stated. The conceptual types below are distinct even if represented by integers.

## 1. Domain and configuration
- PersonKey: canonical abstract person entitlement identifier; uniqueness/authenticity assumed, not established. AccountKey: spending/custody identifier; may rotate or be multiple per person. Resolve authenticated payout destination separately from PersonKey.
- CurrencyId: denomination/ledger identity, including one baseline h. FamilyId: policy grouping, distinct from CurrencyId. PeriodId: canonical issuance interval. PolicyVersion: immutable identifier for schedule and membership semantics.
- Amount(c): natural number in currency c's smallest units. Addition/subtraction only within same c. A portfolio is a vector indexed by c. A common valuation requires a separate price map and market assumptions; never sum heterogeneous units as wealth.
- EligibilitySnapshot(t,v): finalized abstract predicate E(c,p,t), with evidence reference, version, and completeness status. Unknown is not false; grant evaluation on unknown or conflicting evidence is deferred. Baseline eligibility depends on living participation, not supplements. No proof of real-world truth, coverage or oracle finality.
- CurrencySpec(c): denomination, fixed nonnegative rate r_c, policy version, authority over mint/burn, settlement mode. Baseline and supplementary policies remain separate. Only registered c and canonical period are valid. Version changes must not create extra grant events.

## 2. State
For each c, Balance(c,a) in Nat; S_c = sum over all ledger accounts, including escrow/reserve accounts; Mint_c and Burn_c are cumulative event totals since initial state. Initial S_c0 specified; invariant target S_c + Burn_c = S_c0 + Mint_c.
GrantKey=(c,p,t) is canonical across policy version and account rotations; Settled is a set of GrantKeys, independently of transfer operation IDs. Entitlement evaluation is pure; settlement atomically changes balance and records key. A grant promise is not a settled balance. No liveness assumed.
OperationId namespace distinguishes transfer/conversion/redemption events; replay state covers entire atomic operation. A single abstract serialized ledger transition is assumed; distributed consensus and cross-chain atomicity not implemented.
Collateral positions (only collateralized alternative): VaultId, source c, representation d distinct from c, vault account, fixed integer redemption ratio k>0 source units per d unit, locked L_{c,d}, outstanding claim D_d. One dedicated vault per d in baseline; no recursive collateral/reuse, no other d mint authority. d supply includes all holders, not vault reserve. Locked units are still part of S_c but not independently spendable by depositor. Target L_{c,d}=k D_d under exact fully backed mint/redeem; initial backing zero, no fees or losses. No external asset value asserted.

## 3. Transition contracts (all atomic; reject/defer leaves state unchanged)
Grant(c,p,t,a): validate registered independent grant currency and finalized eligible E=true, authentic canonical person and payout binding, unused GrantKey; amount r_c. Increase Balance(c,a), S_c and Mint_c by r_c, mark key settled. Zero-rate event may be recorded once, creates no units. Unknown -> defer; false, duplicate, wrong version/period or invalid authorization -> reject. For this model policy version is determined by period, not part of replay key. A failed supplement must not block a valid baseline grant (separate events, absent resource contention).
Transfer(c,a,b,x,id): authenticate source and unused operation ID, x<=available balance, authorized destination; debit a and credit b in same c; S, Mint, Burn unchanged. For a=b no net balance change; still validate and record id. Vault accounts cannot be debited by ordinary users.
Burn(c,a,x,id): authorized policy and spendable balance >=x, debit balance, increment Burn_c, reduce S_c. No implicit fee or destruction.
Exchange(c,d,a,b,x,y,id): distinct denominations, separately agreed positive x and y, sufficient spendable balances, authenticated atomic two-leg transfer; no mint/burn in either currency. Exchange ratio y/x is a transaction term, not a price guarantee. If any check fails neither leg commits.
Common settlement alternative: predicates c are entitlement labels, not issued token denominations. Settlement asset z distinct from labels, GrantKey remains (label,p,t); each eligible label maps to fixed z amount k_c in this model. Mint or funded transfer in z are explicitly distinct policies. Sum actual z transfers only; never book both label grants and z amounts as currency assets. Funding insufficiency -> defer/reject; no guaranteed liveness.
Wrap(c,d,a,x,id): x>0 representation units, source requirement k*x, sufficient spendable source, unused operation id; transfer k*x from a to dedicated vault, mint x units d to a, increase locked and outstanding claims. Does not mint c. No independent grant to d in this alternative.
Redeem(c,d,a,x,id): x>0, a has x spendable d, sufficient locked c, unused id; burn x d, release k*x c from vault to a, decrease locked and outstanding claims. Does not burn or mint c. No recursive collateral or unilateral reserve withdrawal. Redemption is contract claim in c units, not fiat value.

## 4. Families and failure semantics
Independent memberships each grant full fixed amount. Partition and normalized policies remain alternative evaluators per A03; normalization uses exact common-unit rational allocation before deterministic rounding, not fixed per-membership rate. No policy chosen. Unknown membership cannot remove baseline. Atomic transaction correctness is conditional on validated snapshot, authorization, and serialized commits; no live identity, network, oracle or concurrency guarantees. Fees, burns outside specified routes, demurrage, market pricing and lending excluded for now. State-machine contracts are definitions; invariant preservation still to prove.

## 5. Hand-derived fixtures (expected only; not executed)
Initial balances zero unless stated. H and M independent; Z common settlement; W representation of H with k=2. Person p qualifies H and M, q only H; r_H=2, r_M=3. Account a for p, b for q.
F01: H grants p,q -> H(a)=2,H(b)=2,S_H=4. M p -> M(a)=3,S_M=3; M q rejects. Separate supplies.
F02: Repeat H p in same period with new payout account or new policy version -> reject; H unchanged. Unknown M snapshot -> defer, H grant remains independently valid.
F03: transfer 1 H from a to b after F01 -> H balances 1,3; S_H=4. Transfer 2 H from a -> reject. Self transfer b->b 1 -> unchanged.
F04: from F01 exchange 1 H from b to a and 2 M from a to b -> H balances 3,1; M balances 1,2; both supplies unchanged. If b lacks H, neither leg commits.
F05: separate common-settlement scenario: mint 2 Z for H label p and 3 Z for M label p -> Z(a)=5, S_Z=5; no H/M token assets. q H -> Z(b)=2,S_Z=7. Funded alternative requires source balance and leaves S_Z unchanged.
F06: from F01 wrap 1 W using 2 H from a -> H(a)=0,H(vault)=2,H(b)=2,S_H=4; W(a)=1,S_W=D_W=1,L=2. Redeem 1 W -> initial balances and zero locked/outstanding, H supply unchanged; W cumulative mint=burn=1.
F07: after wrap, attempting another wrap from a without H or an ordinary vault withdrawal -> reject. Redeem duplicate operation ID -> reject; no second release. These are expected contract behaviors, not implementation tests.
F08: report portfolio after wrap: spendable H outside vault=2 and W claims=1 (redeemable for 2 H); counting vault H plus W claim as independent additional H-equivalent wealth would report 6 instead of 4. Correct look-through nominal H-equivalent claims = outside H + kW=4, under full backing. No claim about market valuation.
F09: normalized example common-unit budget 6, weights 1 and 2 -> 2 and 4. Equal full fixed 6 per membership instead gives 12; separate candidate rules.
F10: independently valid H grant with unknown/failed M does not depend on M state. A grant key settles once per person and period, even across wallet rotation, conditional on canonical person mapping.

## 6. Handoff
B02 compare architectures using these fixed examples, explicit state vectors and balance sheet treatment; identify conditions for equivalence and failure. B03 prove invariants; B04 analyze family policies. B05 check a tractable subset in Lean. No results beyond specification/hand-derived expectations in B01.
