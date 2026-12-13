import Lean

namespace Zetesis.Economics

/-- Cross-multiplied one-step deviation from an assumed fixed point.
    b is the denominator of retention a/b; input is scaled by b. -/
theorem scaled_stock_deviation (a b s next steady input : Int)
    (step : b * next = a * s + input)
    (fixed : b * steady = a * steady + input) :
    b * (next - steady) = a * (s - steady) := by
  simp only [Int.mul_sub, step, fixed]
  omega

/-- With constant obligations at least as large as funding, backlog cannot decrease. -/
theorem positive_deficit_step (backlog obligations funding : Nat)
    (h : funding ≤ obligations) :
    backlog ≤ backlog + obligations - funding := by
  omega

/-- Integer reserve model, funding before payments, no borrowing.
    Two-period feasibility is equivalent to the two prefix bounds. -/
theorem two_period_prefix (r f1 f2 c1 c2 : Int) :
    (0 ≤ r + f1 - c1 ∧ 0 ≤ r + f1 - c1 + f2 - c2) ↔
    (c1 - f1 ≤ r ∧ c1 + c2 - f1 - f2 ≤ r) := by
  omega

/-- Priority achieves the largest feasible baseline payout. -/
theorem priority_upper_bound (r h paid : Nat)
    (hr : paid ≤ r) (hh : paid ≤ h) :
    paid ≤ min r h := by
  exact Nat.le_min.mpr ⟨hr, hh⟩

/-- Two priority branches both exhaust the lesser of reserves and obligations.
    The reserve-first branch has no funds left for supplements. -/
theorem priority_fills_reserve (r h m : Nat) :
    min r h + min (r - min r h) m = min r (h + m) := by
  omega

theorem segregated_capacity (rh rm h m : Nat) :
    min rh h + min rm m ≤ rh + rm := by
  have h1 : min rh h ≤ rh := Nat.min_le_left _ _
  have h2 : min rm m ≤ rm := Nat.min_le_left _ _
  omega

/-- P(u)=y*u/(x+u) < y, expressed without division;
    denominator positive follows from x>0. -/
theorem pool_reserve_bound (x y u : Nat)
    (hx : 0 < x) (hy : 0 < y) :
    y * u < y * (x + u) := by
  rw [Nat.mul_add]
  have h : 0 < y * x := Nat.mul_pos hy hx
  omega

/-- Average output is below the initial quote for positive trade:
    y*u/(x+u) < y*u/x, cross multiplied; x,y,u positive. -/
theorem pool_quote_bound (x y u : Nat)
    (hy : 0 < y) (hu : 0 < u) :
    y * u * x < y * u * (x + u) := by
  rw [Nat.mul_add]
  have h : 0 < (y * u) * u := Nat.mul_pos (Nat.mul_pos hy hu) hu
  omega

/-- Uniform allocation of whole units across n recipients. -/
def uniformTotal (units : Nat) : Nat → Nat
  | 0 => 0
  | n+1 => uniformTotal units n + units

theorem uniform_cost (units n : Nat) :
    uniformTotal units n = n * units := by
  induction n with
  | zero => simp [uniformTotal]
  | succ n ih => simp [uniformTotal, ih, Nat.succ_mul]

theorem uniform_resource_bound (units n inventory : Nat)
    (h : uniformTotal units n ≤ inventory) : n * units ≤ inventory := by
  rw [uniform_cost] at h
  exact h

/-- Once individual, financial and physical capacities are expressed in whole
    baskets/person, the target is feasible iff it fits each bound. -/
theorem capacity_frontier (individual financial physical target : Nat) :
    target ≤ min individual (min financial physical) ↔
      target ≤ individual ∧ target ≤ financial ∧ target ≤ physical := by
  simp only [Nat.le_min]

theorem quote_not_execution_witness :
    (10 : Nat) / 2 = 5 ∧ (2 : Nat) / 2 = 1 := by decide

theorem shared_reserve_witness :
    min (100 : Nat) 80 = 80 ∧ min (100 - 60 : Nat) 80 = 40 := by decide

theorem terminal_solvency_witness :
    (0 : Int) + 0 - 5 < 0 ∧ (0 : Int) + 0 - 5 + 10 - 5 = 0 := by decide

end Zetesis.Economics

#print axioms Zetesis.Economics.scaled_stock_deviation
#print axioms Zetesis.Economics.positive_deficit_step
#print axioms Zetesis.Economics.two_period_prefix
#print axioms Zetesis.Economics.priority_upper_bound
#print axioms Zetesis.Economics.priority_fills_reserve
#print axioms Zetesis.Economics.segregated_capacity
#print axioms Zetesis.Economics.pool_reserve_bound
#print axioms Zetesis.Economics.pool_quote_bound
#print axioms Zetesis.Economics.uniform_cost
#print axioms Zetesis.Economics.uniform_resource_bound
#print axioms Zetesis.Economics.capacity_frontier
#print axioms Zetesis.Economics.quote_not_execution_witness
#print axioms Zetesis.Economics.shared_reserve_witness
#print axioms Zetesis.Economics.terminal_solvency_witness
