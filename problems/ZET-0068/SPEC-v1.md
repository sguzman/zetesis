# Reference specification A-v1 — frozen for Campaign A

2026-12-02. A01 specification freeze; all rules below are stipulations for a synthetic research model, not validated economic or cryptographic results. A-v0 remains unchanged in MODEL.md. The owner's original wording remains unchanged in PROBLEM.md.

## 1. Scope and interpretation

Study two independent issuance rules over the same complete synthetic observations. No mining requirement for entitlement. An observed zero-total period issues nothing. Missing data is not zero. Model virtual entity balances before beneficiary claims. The observed cohort is explicitly finite, not a claim of all-platform coverage. These choices instantiate the original idea for comparison without selecting a final monetary policy, consensus, real oracle, or account-claim mechanism.

## 2. Canonical data and arithmetic

Identifiers are case-sensitive ASCII strings of length 1–64 matching [A-Za-z0-9_-]+; ordering is unsigned ASCII lexicographic, not locale-dependent. SourceID, MetricID, EntityID, CurrencyID and AccountID are distinct semantic types even if represented by strings. Entities are scoped by SourceID. Period is a positive u64 ordinal in a currency's declared namespace; the synthetic namespace denotes nonoverlapping intervals and has no calendar conversion. Version is a positive u64. Cohort is a sorted set of 1–100 distinct EntityIDs fixed before measurement; reject duplicate cohort IDs. Count and Fixed budget are integers in [0,10^9]; Linear coefficient in [0,10^6]. Reject malformed inputs before arithmetic. Provenance is a nonempty canonical synthetic identifier, not a truth certificate.

A finalized snapshot has structural identity (source, metric, period, version, ordered cohort, ordered pairs of entity and (count, provenance)). The exact tuple defines equality, including contents: a reused version label cannot hide a changed count or provenance. No hash or serialization scheme is required; typed structural equality suffices. A currency-specific immutable configuration binds source, metric and cohort to that currency's period namespace; the baseline accepts a single such configuration per currency. Policy parameters are supplied for a settlement interval and become immutable upon first successful settlement. Policy identity includes the rule tag and parameter; versioned policy changes are not modeled. Different currency IDs may independently use the same snapshot.

Validation order: reject invalid identifiers, bounds, duplicate cohort members, nonmember reports or malformed counts/provenance/configuration first (Invalid). Then detect conflicting reports for the same member (Conflict), even if another member is absent. Identical count AND provenance duplicates collapse. Any absent member yields Incomplete. An explicit missing marker in fixtures denotes absence of a report, not a stored count. A valid complete snapshot is assumed externally finalized; no consensus is inferred. Input report order has no bearing on identity or allocation. The evaluator may expose a finalization function followed by a settlement function; failed finalization never changes settlement state.

## 3. Pure allocation

For counts v_i let V=sum(v_i). Fixed(B) sets M=B if V>0, else M=0. Linear(k) sets M=kV. For V=0 return zero for every cohort member. Otherwise compute exact n_i=M*v_i, a_i=n_i div V, r_i=n_i mod V and L=M-sum(a_i). Award one extra atomic unit to each of the first L distinct entities sorted by descending r_i and then ascending EntityID. Return the entire ordered vector, including zeros. For a malformed internal state (e.g. L exceeds cohort size), fail explicitly rather than truncate or wrap. This is a chosen largest-remainder baseline; properties remain obligations for A03, not assertions of proof here.

Arithmetic envelope (elementary bound calculation, not executed tests): V<=100*10^9=10^11; M<=max(10^9,10^6*10^11)=10^17; M*v_i<=10^26. These are below 2^128-1 (approximately 3.4*10^38). Thus u128 accommodates each bounded allocation intermediate. Cumulative balances and supply across arbitrarily many intervals still need checked addition; no lifetime supply bound is assumed. Use checked arithmetic throughout; any overflow yields Overflow, with no mutation. No floating point authoritative allocation.

## 4. Settlement transition

State: per-currency configuration, map from (CurrencyID,Period) to receipt containing exact finalized snapshot and policy and ordered allocation, per-(CurrencyID,SourceID,EntityID) virtual balances and per-currency supply, initially zero. Absent balance means zero. Validate inputs and configuration before checking the key. For a valid request: if key exists and exact snapshot and policy equal receipt, return AlreadySettled without mutation; otherwise if key exists, return Conflict without mutation. For a fresh key calculate allocation and stage every balance and supply addition with overflow checks before committing any changes. Commit receipt and credits together; return Settled(receipt). This is an abstract atomic transition in a single-threaded evaluator, not a crash-consistency or distributed-finality guarantee. A finalized zero allocation still consumes its key. Failed requests never consume a key. Receipt comparisons include all identity fields and contents. A newer snapshot version is not a correction mechanism.

If a currency ID is already configured for a different source, metric or cohort, reject as Invalid before settlement; no configuration mutation is allowed during a request. Configure currencies explicitly before testing. Separate currency state is disjoint. Total supply is tracked alongside balances for the invariants to test. No transfers, burns, redemption, ownership proof, withdrawal, correction, consensus or economic valuation modeled.

## 5. Acceptance conventions

TEST-VECTORS.tsv retains the original twenty expected cases. FIXTURES-v1.md binds their shorthand to explicit synthetic context, preconditions and required postconditions and adds boundary/error cases. Expected outcomes are specification examples, not executed evidence. Verify all error/replay cases with a full state comparison before/after, and all successful cases with receipt, balances, supply and key count. The implementation must distinguish Invalid, Conflict, Incomplete, Overflow, AlreadySettled and Settled. No promise of unique diagnostics beyond these classifications. Preserve expected cases when recording later actual results.

## 6. Unresolved questions and exclusions

C001–C009 remain unverified; C010 deferred. This finite model deliberately separates an accepted record from reality, eligibility from beneficiary control, and issuance from value. No actual token, legal assessment, external data access, mining/consensus implementation, platform integration or investment action. The next package is A02, a dependency-minimal reference evaluator and actual tests, not a production network.
