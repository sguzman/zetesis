import Lean

namespace Zetesis.EntitlementIdentity

structure GrantKey where
  slot : Nat
  subject : Nat
  period : Nat
  deriving DecidableEq, Repr

def settle (spent : List GrantKey) (k : GrantKey) : List GrantKey :=
  if k ∈ spent then spent else k :: spent

theorem settle_mem (spent : List GrantKey) (k : GrantKey) :
    k ∈ settle spent k := by
  by_cases h : k ∈ spent
  · simp [settle, h]
  · simp [settle, h]

theorem settle_replay (spent : List GrantKey) (k : GrantKey)
    (h : k ∈ spent) : settle spent k = spent := by
  simp [settle, h]

theorem settle_idempotent (spent : List GrantKey) (k : GrantKey) :
    settle (settle spent k) k = settle spent k :=
  settle_replay _ _ (settle_mem spent k)

theorem old_members_preserved (spent : List GrantKey) (k old : GrantKey)
    (h : old ∈ spent) : old ∈ settle spent k := by
  by_cases present : k ∈ spent
  · simpa [settle, present] using h
  · simp [settle, present, h]

def claimKey (slot subject period _account _credential _version : Nat) : GrantKey :=
  ⟨slot, subject, period⟩

theorem rotation_key (slot subject period a b c d v w : Nat) :
    claimKey slot subject period a c v = claimKey slot subject period b d w := by rfl

theorem period_distinct (slot subject t u : Nat) (h : t ≠ u) :
    (⟨slot, subject, t⟩ : GrantKey) ≠ ⟨slot, subject, u⟩ := by
  intro eq
  exact h (congrArg GrantKey.period eq)

theorem independent_slot_distinct (slot other subject t : Nat) (h : slot ≠ other) :
    (⟨slot, subject, t⟩ : GrantKey) ≠ ⟨other, subject, t⟩ := by
  intro eq
  exact h (congrArg GrantKey.slot eq)

theorem two_keys_settle :
    (settle (settle [] ⟨0, 1, 0⟩) ⟨0, 2, 0⟩).length = 2 := by decide

theorem event_accounting (eligible missing served duplicates falseAccepted unknown : Nat)
    (h : eligible = served + missing) :
    eligible - missing + duplicates + falseAccepted + unknown =
      served + duplicates + falseAccepted + unknown := by omega

theorem balanced_error_witness : (2 - 1 + 1 : Nat) = 2 := by decide

def eligibleAt (birth exit t : Nat) : Bool :=
  decide (birth ≤ t ∧ t < exit)

theorem before_entry (birth exit t : Nat) (h : t < birth) :
    eligibleAt birth exit t = false := by
  simp [eligibleAt, Nat.not_le.mpr h]

theorem at_exit (birth exit : Nat) :
    eligibleAt birth exit exit = false := by simp [eligibleAt]

def historicalRate (period _claimTime : Nat) : Nat :=
  if period < 3 then 2 else 3

theorem historical_rate (period now later : Nat) :
    historicalRate period now = historicalRate period later := by rfl

theorem correction_delta (original corrected : Int) :
    original + (corrected - original) = corrected := by omega

theorem identifier_link_monotone (a b x y : Nat) (h : a = b) :
    a = b ∨ x = y := Or.inl h

theorem scope_distinct (scope other subject : Nat) (h : scope ≠ other) :
    (scope, subject) ≠ (other, subject) := by
  intro eq
  exact h (congrArg Prod.fst eq)

theorem fault_threshold_bound (yes faults q : Nat)
    (h : yes ≤ faults) (hf : faults < q) : yes < q := by omega

def affirmative (yes no q : Nat) : Bool :=
  decide (q ≤ yes ∧ no < q)

theorem affirmative_rule (yes no q : Nat) (h : q ≤ yes) (hn : no < q) :
    affirmative yes no q = true := by simp [affirmative, h, hn]

theorem conflict_defers (yes no q : Nat) (h : q ≤ no) :
    affirmative yes no q = false := by simp [affirmative, Nat.not_lt.mpr h]

theorem unanimity_abstention (yes no : Nat) (h : yes ≤ 2) :
    affirmative yes no 3 = false := by
  have hn : ¬ 3 ≤ yes := by omega
  simp [affirmative, hn]

end Zetesis.EntitlementIdentity

#print axioms Zetesis.EntitlementIdentity.settle_mem
#print axioms Zetesis.EntitlementIdentity.settle_replay
#print axioms Zetesis.EntitlementIdentity.settle_idempotent
#print axioms Zetesis.EntitlementIdentity.old_members_preserved
#print axioms Zetesis.EntitlementIdentity.rotation_key
#print axioms Zetesis.EntitlementIdentity.period_distinct
#print axioms Zetesis.EntitlementIdentity.independent_slot_distinct
#print axioms Zetesis.EntitlementIdentity.two_keys_settle
#print axioms Zetesis.EntitlementIdentity.event_accounting
#print axioms Zetesis.EntitlementIdentity.balanced_error_witness
#print axioms Zetesis.EntitlementIdentity.before_entry
#print axioms Zetesis.EntitlementIdentity.at_exit
#print axioms Zetesis.EntitlementIdentity.historical_rate
#print axioms Zetesis.EntitlementIdentity.correction_delta
#print axioms Zetesis.EntitlementIdentity.identifier_link_monotone
#print axioms Zetesis.EntitlementIdentity.scope_distinct
#print axioms Zetesis.EntitlementIdentity.fault_threshold_bound
#print axioms Zetesis.EntitlementIdentity.affirmative_rule
#print axioms Zetesis.EntitlementIdentity.conflict_defers
#print axioms Zetesis.EntitlementIdentity.unanimity_abstention
