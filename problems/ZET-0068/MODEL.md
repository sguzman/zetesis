# Provisional reference model A-v0

This is a High-bootstrap candidate specification, not a proved result or final monetary policy. Medium A01 owns the version freeze and fixture reconciliation.

## Types and domain

- SourceID, MetricID, EntityID, CurrencyID and AccountID are canonical nonempty identifiers. Entity IDs are scoped by source. No real accounts, platform IDs or keys are used.
- Period is an abstract ordered interval ID with fixed non-overlapping boundaries under a specified metric. The daily example is not a production choice.
- Cohort C is a finite, nonempty set of distinct eligible entity IDs, fixed before measurement for this example. This is an observed eligible subset, not all channels on a platform.
- Count is a nonnegative integer of accepted incremental activity. Do not infer it by subtracting unvalidated cumulative counts.
- Units are nonnegative integer atomic units. A future currency may display divisible denominations; no real monetary value is assigned.
- Snapshot identifier includes source, metric, period, cohort identity and version. Each accepted snapshot contains exactly one validated observation for each member of C, with declared provenance. Candidate provenance records are synthetic labels only. Nonmember records and malformed/negative counts are rejected. Missing or conflicting records prevent finalization. Equal duplicate ingestion may be idempotently deduplicated; conflicting observations must not be silently resolved.
- Explicit zero is a validated count. Missing is a distinct state. An empty eligible set is out of the v0 domain, not a zero-activity snapshot.
- An externally supplied finality decision is assumed for this model. It is not an oracle consensus algorithm. Finalized inputs are immutable for the baseline; revised snapshots are separately versioned and not silently substituted into a settled period.

## Observation interface

A partial collection maps each eligible entity to Missing, Reported(n, provenance), or Conflict. Finalize only a complete conflict-free validated snapshot. The calculation is undefined on incomplete or invalid data; return a typed error rather than mint zero. Use canonical ordering of entity IDs and a documented canonical snapshot identity. Provenance is evidence metadata, not truth certification.

## Policies

For accepted counts v_i, let V = sum_i v_i. Two alternative budgets for the same observation snapshot:

- Fixed(B): if V > 0, total target issuance M=B, otherwise M=0. B is a fixed nonnegative integer budget per interval.
- Linear(k): M=k V, for nonnegative integer k in atomic units per accepted activity. This is the simplest volume-dependent rule, not a selected policy.

If V=0, every allocation is zero. If V>0, exact rational entitlement q_i=M v_i/V. For integer settlement, proposed largest-remainder allocation:

1. Compute a_i=floor(q_i) and remainder numerator r_i=(M v_i) mod V.
2. Set L=M-sum_i a_i.
3. Allocate one extra unit to each of the first L distinct entities in order of descending r_i, with a tie resolved by ascending canonical entity ID.
4. Return m_i=a_i plus that extra unit if applicable.

This algorithm is a candidate definition. Exact arithmetic and canonical ties are necessary for deterministic replication. The rounding rule may have undesirable properties; test and analyze it rather than assume fairness or invariance. Use checked wide integers or arbitrary precision, explicit overflow errors, and no floating point for authoritative allocations. For the initial Rust evaluator, restrict 1–100 entities, counts and B at most 10^9, k at most 10^6. Within those bounds u128 intermediates are a candidate; verify bounds in A01. Outside the domain reject, do not wrap or saturate.

## Identity and settlement boundary

For baseline A, allocate to immutable virtual entity balances keyed by (CurrencyID, SourceID, EntityID), independent of whether a user has claimed an entity. This is a modeling choice only, preserving the owner's option to pre-create virtual accounts. A separate abstract entitlement mapping may bind an entity to an account under trusted authorization. It does not alter the observed cohort or calculate issuance; no proof-of-control protocol is implemented, no withdrawals are modeled.

Each currency has an immutable policy for the specific settlement interval, source, metric and cohort. A settlement key (CurrencyID, Period) is unique within that currency's declared period namespace. First valid settlement records the key, policy ID/version, snapshot identity/version and allocation. Exact replay returns AlreadySettled with no state change; differing snapshot or policy for an already settled key is a Conflict, not extra minting. Zero issuance still records the settlement key for a finalized valid interval. Failed validation does not consume it. No policy change can evade replay protection. A revised observation after settlement requires a distinct future correction design; v0 rejects a changed replay without retroactive minting or burning.

Account balances start at zero and only issuance credits exist in A-v0. Total supply S for a currency is sum of its virtual balances; settlement transition adds m_i and increases S by sum_i m_i. Transfers, burns, custody release, finality and rollback are not modeled. Distinct currencies can consume the same finalized observations with separate policies, identities and supplies; a change in one policy must not mutate the other currency's settled history.

## Claim status

All obligations in CLAIMS.tsv are unverified candidate properties. TEST-VECTORS.tsv records predicted outcomes from the definitions, not executed test results. The High setup neither runs a program nor asserts a checked theorem. Freeze a specific spec before testing or proving. If a fixture is wrong, retain the original expectation with a correction entry; do not silently rewrite observed results.

## Explicit unresolved design choices

All-channel versus registered cohort, activity metrics, time windows, fixed versus adaptive issuance, rational versus atomic units and rounding, rule governance, oracle trust and revision, channel ownership changes, unclaimed balance release, transferability, exchange, real purchasing power, consensus, energy and infrastructure remain open. No market value or economic feasibility follows from the above.
