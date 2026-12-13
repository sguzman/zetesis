import Lean
namespace Zetesis.DistributiveFairness
theorem equal_add_gap (a b r : Int) :
    (a + r) - (b + r) = a - b := by omega
theorem relative_gap_cross (gap total r : Nat) :
    gap * total ≤ gap * (total + 2*r) := by
  apply Nat.mul_le_mul_left
  omega
def shortfall (u x : Nat) : Nat := u - x
theorem zero_shortfall (u x : Nat) :
    shortfall u x = 0 ↔ u ≤ x := by
  unfold shortfall
  omega
theorem two_shortfall_bound (u x y : Nat) :
    2*u - (x+y) ≤ shortfall u x + shortfall u y := by
  unfold shortfall
  omega
theorem uniform_two_floor_bound (x y m : Nat) (hx : m ≤ x) (hy : m ≤ y) :
    2*m ≤ x+y := by omega
theorem normalized_residual (budget floors : Nat) (h : floors ≤ budget) :
    floors + (budget-floors) = budget := by omega
theorem rounding_complement (den rem : Nat) (h : 0 < rem) (hr : rem < den) :
    0 < den-rem ∧ den-rem < den := by omega
def schedule (rate duration : Nat) : Nat := rate * duration
theorem cohort_duration (rate a b : Nat) (h : a = b) :
    schedule rate a = schedule rate b := by simp [h]
theorem population_two_periods (rate n m : Nat) :
    rate*n + rate*m = rate*(n+m) := by rw [Nat.mul_add]
theorem nested_schedules (paid adopted observed full : Nat)
    (h1 : paid ≤ adopted) (h2 : adopted ≤ observed) (h3 : observed ≤ full) :
    paid ≤ full := by omega
theorem catchup_monotone (paid recovered : Nat) :
    paid ≤ paid + recovered := by omega
theorem discount_witness : (2 : Nat) > 1 := by decide
theorem quote_witness : (8 : Nat)/1 > 8/2 := by decide
theorem guarded_transfer (a b x : Nat) (h : x ≤ a) :
    a-x+(b+x) = a+b := by omega
theorem stock_burn_balance (old minted burned next : Nat)
    (h : next + burned = old + minted) :
    next = old+minted-burned := by omega
theorem estate_transfer (other estate : Nat) :
    other+estate = other+0+estate := by simp
def retainHalf (x r : Nat) : Nat := x/2+r
theorem half_retention_low (r : Nat) (h : 0 < r) :
    retainHalf (2*r-1) r = 2*r-1 := by
  unfold retainHalf
  omega
theorem half_retention_high (r : Nat) :
    retainHalf (2*r) r = 2*r := by
  unfold retainHalf
  omega
def capacity (money goods entitlements : Nat) : Nat :=
  min (min money goods) entitlements
theorem capacity_money (money goods entitlements : Nat) :
    capacity money goods entitlements ≤ money :=
  Nat.le_trans (Nat.min_le_left _ _) (Nat.min_le_left _ _)
theorem capacity_goods (money goods entitlements : Nat) :
    capacity money goods entitlements ≤ goods :=
  Nat.le_trans (Nat.min_le_left _ _) (Nat.min_le_right _ _)
theorem capacity_entitlements (money goods entitlements : Nat) :
    capacity money goods entitlements ≤ entitlements :=
  Nat.min_le_right _ _
theorem baseline_shortfall_bound (target cap delivered : Nat)
    (h : delivered ≤ cap) :
    target-cap ≤ target-delivered := by omega
theorem priority_attains (target cap : Nat) :
    target - min target cap = target-cap := by
  by_cases h : target ≤ cap
  · simp [Nat.min_eq_left h, Nat.sub_eq_zero_of_le h]
  · have hh : cap ≤ target := by omega
    simp [Nat.min_eq_right hh]
theorem target_count_tradeoff :
    (2 : Nat) + 0 = 1 + 1 ∧ min (2 : Nat) 0 < min 1 1 := by decide
theorem prefix_required (opening inflow outflow remaining : Int)
    (h : remaining = opening + inflow - outflow) (hr : 0 ≤ remaining) :
    outflow - inflow ≤ opening := by omega
theorem terminal_not_prefix :
    (0 : Int)+0+4-2-2 = 0 ∧ (0 : Int)+0-2 < 0 := by decide
end Zetesis.DistributiveFairness
#print axioms Zetesis.DistributiveFairness.equal_add_gap
#print axioms Zetesis.DistributiveFairness.relative_gap_cross
#print axioms Zetesis.DistributiveFairness.zero_shortfall
#print axioms Zetesis.DistributiveFairness.two_shortfall_bound
#print axioms Zetesis.DistributiveFairness.uniform_two_floor_bound
#print axioms Zetesis.DistributiveFairness.normalized_residual
#print axioms Zetesis.DistributiveFairness.rounding_complement
#print axioms Zetesis.DistributiveFairness.cohort_duration
#print axioms Zetesis.DistributiveFairness.population_two_periods
#print axioms Zetesis.DistributiveFairness.nested_schedules
#print axioms Zetesis.DistributiveFairness.catchup_monotone
#print axioms Zetesis.DistributiveFairness.discount_witness
#print axioms Zetesis.DistributiveFairness.quote_witness
#print axioms Zetesis.DistributiveFairness.guarded_transfer
#print axioms Zetesis.DistributiveFairness.stock_burn_balance
#print axioms Zetesis.DistributiveFairness.estate_transfer
#print axioms Zetesis.DistributiveFairness.half_retention_low
#print axioms Zetesis.DistributiveFairness.half_retention_high
#print axioms Zetesis.DistributiveFairness.capacity_money
#print axioms Zetesis.DistributiveFairness.capacity_goods
#print axioms Zetesis.DistributiveFairness.capacity_entitlements
#print axioms Zetesis.DistributiveFairness.baseline_shortfall_bound
#print axioms Zetesis.DistributiveFairness.priority_attains
#print axioms Zetesis.DistributiveFairness.target_count_tradeoff
#print axioms Zetesis.DistributiveFairness.prefix_required
#print axioms Zetesis.DistributiveFairness.terminal_not_prefix
