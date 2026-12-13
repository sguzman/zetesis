import Lean

namespace Zetesis.Composition

def eligibleCount : List Bool → Nat
  | [] => 0
  | b :: bs => (if b then 1 else 0) + eligibleCount bs

def partitionValue (cellValue : Nat) (memberships : List Bool) : Nat :=
  cellValue * eligibleCount memberships

theorem partition_value (cellValue : Nat) (memberships : List Bool)
    (hone : eligibleCount memberships = 1) :
    partitionValue cellValue memberships = cellValue := by
  simp [partitionValue, hone]

theorem partition_equal_value (cellValue : Nat)
    (a b : List Bool)
    (ha : eligibleCount a = 1)
    (hb : eligibleCount b = 1) :
    partitionValue cellValue a = partitionValue cellValue b := by
  rw [partition_value cellValue a ha, partition_value cellValue b hb]

/-- Numerators of exact normalized shares B*a_i/sum(a), with common denominator sum(a). -/
def normalizedNumerators (budget : Nat) (weights : List Nat) : List Nat :=
  weights.map (fun a => budget * a)

theorem normalized_numerators_sum (budget : Nat) (weights : List Nat) :
    (normalizedNumerators budget weights).sum = budget * weights.sum := by
  induction weights with
  | nil =>
      simp [normalizedNumerators]
  | cons a rest ih =>
      change budget * a + (normalizedNumerators budget rest).sum =
        budget * (a + rest.sum)
      rw [ih, Nat.mul_add]

structure Portfolio where
  baseline : Nat
  supplements : List Nat
  deriving Repr

def addSupplement (p : Portfolio) (amount : Nat) : Portfolio :=
  { p with supplements := amount :: p.supplements }

theorem supplement_preserves_baseline (p : Portfolio) (amount : Nat) :
    (addSupplement p amount).baseline = p.baseline := by
  rfl

def grantAt (balances : Nat → Nat) (currency amount : Nat) : Nat → Nat :=
  fun c => if c = currency then balances c + amount else balances c

theorem grant_currency_isolation (balances : Nat → Nat)
    (currency amount other : Nat) (hne : other ≠ currency) :
    grantAt balances currency amount other = balances other := by
  simp [grantAt, hne]

abbrev FamilyGrantKey := Nat × Nat × Nat

def settleFamilyKey (settled : List FamilyGrantKey) (key : FamilyGrantKey) :
    List FamilyGrantKey :=
  if key ∈ settled then settled else key :: settled

theorem settled_family_key_replay (settled : List FamilyGrantKey)
    (key : FamilyGrantKey) (h : key ∈ settled) :
    settleFamilyKey settled key = settled := by
  simp [settleFamilyKey, h]

def zipAdd : List Nat → List Nat → List Nat
  | [], _ => []
  | _, [] => []
  | x :: xs, y :: ys => (x + y) :: zipAdd xs ys

theorem sum_zipAdd (floors awards : List Nat)
    (hlen : floors.length = awards.length) :
    (zipAdd floors awards).sum = floors.sum + awards.sum := by
  induction floors generalizing awards with
  | nil =>
      cases awards with
      | nil => simp [zipAdd]
      | cons a rest => simp at hlen
  | cons f fs ih =>
      cases awards with
      | nil => simp at hlen
      | cons a rest =>
          have htail : fs.length = rest.length := Nat.succ.inj hlen
          simp [zipAdd, ih rest htail, Nat.add_assoc, Nat.add_left_comm, Nat.add_comm]

theorem rounded_allocation_conserves (budget : Nat)
    (floors awards : List Nat)
    (hlen : floors.length = awards.length)
    (hbudget : floors.sum + awards.sum = budget) :
    (zipAdd floors awards).sum = budget := by
  rw [sum_zipAdd floors awards hlen]
  exact hbudget

theorem remainder_identity (budget floorTotal remainder : Nat)
    (hfloor : floorTotal ≤ budget)
    (hremainder : remainder = budget - floorTotal) :
    floorTotal + remainder = budget := by
  omega

theorem normalized_add_membership_conserves (budget newWeight : Nat)
    (oldWeights : List Nat) :
    (normalizedNumerators budget (oldWeights ++ [newWeight])).sum =
      budget * (oldWeights ++ [newWeight]).sum := by
  exact normalized_numerators_sum budget (oldWeights ++ [newWeight])

end Zetesis.Composition

#print axioms Zetesis.Composition.partition_value
#print axioms Zetesis.Composition.partition_equal_value
#print axioms Zetesis.Composition.normalized_numerators_sum
#print axioms Zetesis.Composition.supplement_preserves_baseline
#print axioms Zetesis.Composition.grant_currency_isolation
#print axioms Zetesis.Composition.settled_family_key_replay
#print axioms Zetesis.Composition.sum_zipAdd
#print axioms Zetesis.Composition.rounded_allocation_conserves
#print axioms Zetesis.Composition.remainder_identity
#print axioms Zetesis.Composition.normalized_add_membership_conserves
