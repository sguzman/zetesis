import Lean

namespace Zetesis.ProductiveEconomy

theorem transfer_conserves (a b x : Nat) (h : x ≤ a) :
    (a - x) + (b + x) = a + b := by omega

theorem trade_goods_conserve (seller buyer q : Nat) (h : q ≤ seller) :
    seller - q + (buyer + q) = seller + buyer := by omega

def guardedDebit (balance cost : Nat) : Nat :=
  if cost ≤ balance then balance - cost else balance

theorem guarded_debit (balance cost : Nat) (h : balance < cost) :
    guardedDebit balance cost = balance := by
  simp [guardedDebit, Nat.not_le.mpr h]

def baselineGrant (rate _hours : Nat) : Nat := rate

theorem grant_independent_of_labor (rate hours1 hours2 : Nat) :
    baselineGrant rate hours1 = baselineGrant rate hours2 := by rfl

theorem recipe_input_bound (raw labor capacity output : Nat)
    (h : output ≤ min raw (min labor capacity)) :
    output ≤ raw ∧ output ≤ labor ∧ output ≤ capacity := by
  simpa only [Nat.le_min] using h

theorem recipe_output_balance (raw inflow previous produced : Nat)
    (h : produced ≤ raw + inflow) :
    raw + inflow - produced + (previous + produced) =
      raw + inflow + previous := by omega

def accept (threshold previousReuse : Nat) : Bool :=
  decide (threshold ≤ previousReuse)

theorem reuse_rejection (threshold : Nat) (h : 0 < threshold) :
    accept threshold 0 = false := by
  simp [accept, Nat.not_le.mpr h]

def supplierSpend (supplierAccept : Bool) (requested : Nat) : Nat :=
  if supplierAccept then requested else 0

theorem supplier_rejection (threshold requested : Nat) (h : 0 < threshold) :
    accept threshold (supplierSpend false requested) = false := by
  exact reuse_rejection threshold h

theorem redemption_preserves_surplus (reserve liability redeemed : Nat)
    (cover : liability ≤ reserve) (h : redeemed ≤ liability) :
    liability - redeemed ≤ reserve - redeemed ∧
    (reserve - redeemed) - (liability - redeemed) = reserve - liability := by omega

theorem covered_issue (reserve liability issued : Nat)
    (cover : liability ≤ reserve) (h : issued ≤ reserve - liability) :
    liability + issued ≤ reserve := by omega

theorem funding_preserves_coverage (reserve liability funding : Nat)
    (h : liability ≤ reserve) : liability ≤ reserve + funding := by omega

theorem no_unfunded_positive_issue (issued : Nat) (h : issued ≤ 0) :
    issued = 0 := by omega

theorem cohort_accounting (scheduled settled unpaid request : Nat)
    (h : scheduled = settled + unpaid) (fundable : Bool) :
    scheduled + request =
      (settled + (if fundable then request else 0)) +
      (unpaid + (if fundable then 0 else request)) := by
  cases fundable <;> simp_all <;> omega

def feedback (gain error : Int) : Int := (1 - gain) * error

theorem zero_feedback (error : Int) : feedback 0 error = error := by
  simp [feedback]

theorem unit_gain (error : Int) : feedback 1 error = 0 := by
  simp [feedback]

theorem double_gain_two_step (error : Int) :
    feedback 2 (feedback 2 error) = error := by
  simp [feedback]
  
theorem zero_input_zero_output (output : Nat) (h : output ≤ 0) :
    output = 0 := by omega

end Zetesis.ProductiveEconomy

#print axioms Zetesis.ProductiveEconomy.transfer_conserves
#print axioms Zetesis.ProductiveEconomy.trade_goods_conserve
#print axioms Zetesis.ProductiveEconomy.guarded_debit
#print axioms Zetesis.ProductiveEconomy.grant_independent_of_labor
#print axioms Zetesis.ProductiveEconomy.recipe_input_bound
#print axioms Zetesis.ProductiveEconomy.recipe_output_balance
#print axioms Zetesis.ProductiveEconomy.reuse_rejection
#print axioms Zetesis.ProductiveEconomy.supplier_rejection
#print axioms Zetesis.ProductiveEconomy.redemption_preserves_surplus
#print axioms Zetesis.ProductiveEconomy.covered_issue
#print axioms Zetesis.ProductiveEconomy.funding_preserves_coverage
#print axioms Zetesis.ProductiveEconomy.no_unfunded_positive_issue
#print axioms Zetesis.ProductiveEconomy.cohort_accounting
#print axioms Zetesis.ProductiveEconomy.zero_feedback
#print axioms Zetesis.ProductiveEconomy.unit_gain
#print axioms Zetesis.ProductiveEconomy.double_gain_two_step
#print axioms Zetesis.ProductiveEconomy.zero_input_zero_output
