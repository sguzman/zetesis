import Lean

namespace Zetesis.Issuance

def grant (r : Nat) (eligible : Bool) : Nat :=
  if eligible then r else 0

theorem eligible_grant (r : Nat) : grant r true = r := by
  rfl

theorem ineligible_grant (r : Nat) : grant r false = 0 := by
  rfl

def eligibleCount : List Bool → Nat
  | [] => 0
  | b :: bs => (if b then 1 else 0) + eligibleCount bs

def scheduled (r : Nat) : List Bool → Nat
  | [] => 0
  | b :: bs => grant r b + scheduled r bs

/-- Each Boolean list entry represents one distinct person or one distinct period. -/
theorem scheduled_eq (r : Nat) (bs : List Bool) :
    scheduled r bs = r * eligibleCount bs := by
  induction bs with
  | nil => simp [scheduled, eligibleCount]
  | cons b bs ih =>
    cases b <;> simp [scheduled, eligibleCount, grant, ih, Nat.mul_add]

def stock (s k : Nat) : Nat → Nat
  | 0 => s
  | t+1 => stock s k t + k

/-- Burn-free stock with full settlement and constant issuance k. -/
theorem stock_closed (s k t : Nat) : stock s k t = s + t*k := by
  induction t with
  | zero => simp [stock]
  | succ t ih => simp [stock, ih, Nat.succ_mul, Nat.add_assoc]

/-- Integer formulation; includes nonnegative population counts as a special case. -/
theorem fixed_budget_cancel (r n m : Int) (hr : r ≠ 0)
    (h : r*n = r*m) : n = m := by
  have hz : r*(n-m) = 0 := by
    rw [Int.mul_sub, h, Int.sub_self]
  rcases Int.mul_eq_zero.mp hz with he | he
  · exact False.elim (hr he)
  · omega

theorem distinct_count_obstruction (r n m : Int) (hr : r ≠ 0)
    (hne : n ≠ m) : r*n ≠ r*m := by
  intro h
  exact hne (fixed_budget_cancel r n m hr h)

def total : List Nat → Nat
  | [] => 0
  | w :: ws => w + total ws

theorem total_append (a b : List Nat) :
    total (a ++ b) = total a + total b := by
  induction a with
  | nil => simp [total]
  | cons w ws ih => simp [total, ih, Nat.add_assoc]

/-- Nested membership represented by retained weights followed by added weights;
    weights are nonnegative integer values in a common unit, not token counts. -/
theorem nested_weak (base : Nat) (retained added : List Nat) :
    base + total retained ≤ base + total (retained ++ added) := by
  rw [total_append]
  omega

theorem nested_strict (base : Nat) (retained added : List Nat)
    (hp : 0 < total added) :
    base + total retained < base + total (retained ++ added) := by
  rw [total_append]
  omega

/-- Equal eligible durations, with no change in the rate, imply equal scheduled accrual. -/
theorem equal_duration (r : Nat) (a b : List Bool)
    (h : eligibleCount a = eligibleCount b) :
    scheduled r a = scheduled r b := by
  simp only [scheduled_eq, h]

/-- Concrete positive-price rational witness encoded by integer numerators:
    2 and 3 units, both priced at 1/10, give value 5/10 < 1. -/
theorem positive_price_witness :
    0 < (1 : Nat) ∧ (2*1+3*1 : Nat) < 10 := by
  decide

/-- Equal rates, distinct memberships, unequal reference-value supplements. -/
theorem unequal_value_witness :
    grant 1 true = grant 1 true ∧ (2+1 : Nat) ≠ 2+3 := by
  decide

def owner (_ : Bool) : Nat := 0

/-- Two distinct account keys can correspond to one person, and pay two grants. -/
theorem account_collision_witness :
    true ≠ false ∧ owner true = owner false ∧
    scheduled 1 [true, true] = 2 ∧ grant 1 true = 1 := by
  decide

end Zetesis.Issuance

#print axioms Zetesis.Issuance.eligible_grant
#print axioms Zetesis.Issuance.ineligible_grant
#print axioms Zetesis.Issuance.scheduled_eq
#print axioms Zetesis.Issuance.stock_closed
#print axioms Zetesis.Issuance.fixed_budget_cancel
#print axioms Zetesis.Issuance.distinct_count_obstruction
#print axioms Zetesis.Issuance.total_append
#print axioms Zetesis.Issuance.nested_weak
#print axioms Zetesis.Issuance.nested_strict
#print axioms Zetesis.Issuance.equal_duration
#print axioms Zetesis.Issuance.positive_price_witness
#print axioms Zetesis.Issuance.unequal_value_witness
#print axioms Zetesis.Issuance.account_collision_witness
