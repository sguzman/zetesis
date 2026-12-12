# Model v0.1 — existence-based entitlement and issuance

Status: provisional definitions; informal mathematical consequences only. No Lean theorem checked. Date: 2026-12-12.

## 1. Objects and interfaces

Let P and C be finite sets of persons and currencies. Time t is a natural-number period. For each t let L_t be a subset of P (persons eligible as living participants in the reference model), and E(c,p,t) be an eligibility predicate. The baseline currency h satisfies E(h,p,t) iff p belongs to L_t. Supplementary predicates may depend on age, citizenship, community or developmental milestones. These are examples, not adopted demographic policies.

Let r(c) be a fixed nonnegative integer issuance rate per eligible person per period, expressed in currency-specific smallest units. Define g(c,p,t) = r(c) if E(c,p,t), and 0 otherwise. Assume all supplementary eligibility implies membership in L_t for this baseline only. The aggregate issuance is I(c,t) = sum over P of g(c,p,t). Use distinct currency units; do not sum unlike units to assert wealth.

A reference grant event is identified by (c,p,t). The abstract ledger accepts each event at most once; this is a required state-machine property, not a consequence of the arithmetic. Enrollment, death, revocation, late claims and corrections are unspecified. Treat real persons as a model set, not a proven identity system.

Let S(c,t) be total outstanding nominal units before period t, B(c,t) be units destroyed during t, and enforce 0 <= B(c,t) <= S(c,t)+I(c,t). The accounting equation is S(c,t+1)+B(c,t)=S(c,t)+I(c,t). Transfers preserve total supply in the model; fees, redemption and burns must be explicitly accounted for. No consensus or custody assumptions are selected.

## 2. Economic interpretation

Distinguish:
- nominal grant vector g(p,t) indexed by currency;
- exchange prices or redemption values q(c,t) in a common reference unit;
- a real consumption basket with positive price K(t);
- actual executable spending or redemption, which additionally depends on liquidity, merchant acceptance and constraints.

Under the deliberately strong simplifying assumption that all granted units can be exchanged at exogenous quoted prices without costs or market impact, nominal reference-value grant V(p,t)=sum over c of q(c,t)*g(c,p,t), and real basket-equivalent grant is V(p,t)/K(t). This is an accounting expression, not an equilibrium model or guarantee that the prices exist. In particular, a fixed number of units per person is not a fixed real income. Issuance policy does not determine q or K. Future campaigns must specify the source of value and market-clearing assumptions, including possible shared revenues, reserves, taxes, redemption, or voluntary demand; no choice yet.

## 3. Preliminary candidate arguments

A-C01: Equal eligible persons in the same currency and period receive equal nominal grants, by definition of g. Ineligible persons receive zero. This does not establish equal purchasing power across currencies or periods.

A-C02: I(c,t)=r(c)*|{p in P:E(c,p,t)}|. Partition P into eligible and ineligible persons; the latter summands vanish and each former summand equals r(c).

A-C03: In a burn-free ledger with constant n eligible persons and rate r for T periods, S(c,T)=S(c,0)+T*r*n. Induct on T using A-C02 and the accounting identity. No statement about price inflation follows.

A-C04: If the same positive per-person rate r is fixed in two periods with distinct eligible counts n and m, total issuance cannot also be a single fixed aggregate amount: r*n=r*m would imply n=m by cancellation. A variable per-person rate or variable aggregate budget is necessary if eligible counts vary. This is a nominal constraint, not an impossibility of UBI.

A-C05: Positive nominal grants alone do not imply a positive real grant floor across unconstrained exchange values. In the simplified value model, take q(c,t)=0 for all currencies and K(t)=1, yielding zero despite a positive nominal grant. Even restricting q>0 without a positive lower bound, prices can be arbitrarily small. This is non-identification under the stated assumptions, not proof that any real-world currency will be worthless.

A-C06: A universal baseline and discretionary supplements are distinct. For a partition of L_t into disjoint exhaustive groups, each with an equal rate r in a distinct currency, each person has the same number of supplemental units under an explicitly chosen unit-count convention; their real values need not match. For overlapping predicates a person can qualify for multiple supplements; no fairness conclusion without an aggregation rule and value model.

A-C07: A proof of per-account replay prevention does not establish one grant per physical person unless the identity-to-account mapping is unique and robust under the assumed verifier. Model the identity interface separately in C.

## 4. Open choices

One base currency versus a family; separate denomination versus common settlement; fixed rate per person versus fixed issuance pool; unconditional human baseline versus group supplements; privacy-preserving credentials and trust sources; age transitions and nonbinary or otherwise nonexhaustive classifications; treatment of children and excluded persons; lifetime accumulation versus periodic payments; supply destruction, fees and redemption; economic backing; protocol-level restrictions versus externally created financial instruments.

No demographic or citizenship predicate is necessary for the baseline. A supplemental rule should not condition the unconditional baseline on achievement. This is a provisional normative design constraint, not a proven fairness theorem. No claim that the system is novel or economically viable.
