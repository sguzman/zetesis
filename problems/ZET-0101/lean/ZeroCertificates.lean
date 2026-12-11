import Lean

namespace Zetesis.ZeroCertificates

def advance (T : Nat → Nat) : Nat → Nat → Nat
  | 0, n => n
  | t + 1, n => advance T t (T n)

theorem and_zero (a b : Nat) : a + b = 0 ↔ a = 0 ∧ b = 0 := by
  omega

theorem or_zero (a b : Nat) : a * b = 0 ↔ a = 0 ∨ b = 0 := by
  exact Nat.mul_eq_zero

theorem rank_bound (T r : Nat → Nat) (hzero : T 0 = 0)
    (hrzero : r 0 = 0) (hdec : ∀ n, n ≠ 0 → r (T n) < r n) :
    ∀ fuel n, r n ≤ fuel → advance T fuel n = 0 := by
  intro fuel
  induction fuel with
  | zero =>
    intro n hn
    by_cases h : n = 0
    · simpa [advance] using h
    · have hlt := hdec n h
      omega
  | succ fuel ih =>
    intro n hn
    change advance T fuel (T n) = 0
    by_cases h : n = 0
    · subst n
      rw [hzero]
      apply ih
      omega
    · apply ih
      have hlt := hdec n h
      omega

theorem rank_terminates (T r : Nat → Nat) (hzero : T 0 = 0)
    (hrzero : r 0 = 0) (hdec : ∀ n, n ≠ 0 → r (T n) < r n) :
    ∀ n, ∃ fuel, advance T fuel n = 0 := by
  intro n
  exact ⟨r n, rank_bound T r hzero hrzero hdec (r n) n (Nat.le_refl _)⟩

theorem closed_nonterminal (T : Nat → Nat) (C : Nat → Prop)
    (hclosed : ∀ n, C n → C (T n)) (hnozero : ¬ C 0) :
    ∀ fuel n, C n → advance T fuel n ≠ 0 := by
  intro fuel
  induction fuel with
  | zero =>
    intro n hn h
    change n = 0 at h
    subst n
    exact hnozero hn
  | succ fuel ih =>
    intro n hn
    exact ih (T n) (hclosed n hn)

end Zetesis.ZeroCertificates

#print axioms Zetesis.ZeroCertificates.and_zero
#print axioms Zetesis.ZeroCertificates.or_zero
#print axioms Zetesis.ZeroCertificates.rank_bound
#print axioms Zetesis.ZeroCertificates.rank_terminates
#print axioms Zetesis.ZeroCertificates.closed_nonterminal

namespace Zetesis.ZeroCertificates

/-- Traverse the finite digit transition table, least significant digit first. -/
def walkDigits {Q k : Nat} (step : Fin Q → Fin k → Fin Q)
    (q : Fin Q) : List (Fin k) → Fin Q
  | [] => q
  | r :: rs => walkDigits step (step q r) rs

/-- The finite certificate obligations: initial membership, closure, and rejection
    after every nonzero final digit. Padding and the empty word are excluded. -/
def DigitZeroCertificate {Q k : Nat} (step : Fin Q → Fin k → Fin Q)
    (bad invariant : Fin Q → Bool) (start : Fin Q) : Prop :=
  invariant start = true ∧
  (∀ q r, invariant q = true → invariant (step q r) = true) ∧
  (∀ q r, invariant q = true → r.val ≠ 0 → bad (step q r) = false)

theorem walkDigits_invariant {Q k : Nat} (step : Fin Q → Fin k → Fin Q)
    (invariant : Fin Q → Bool)
    (closed : ∀ q r, invariant q = true → invariant (step q r) = true)
    (w : List (Fin k)) (q : Fin Q) (hq : invariant q = true) :
    invariant (walkDigits step q w) = true := by
  induction w generalizing q with
  | nil => exact hq
  | cons r rs ih =>
    exact ih (step q r) (closed q r hq)

theorem digit_zero_certificate_sound {Q k : Nat}
    (step : Fin Q → Fin k → Fin Q) (bad invariant : Fin Q → Bool)
    (start : Fin Q) (cert : DigitZeroCertificate step bad invariant start)
    (digits : List (Fin k)) (last : Fin k) (hlast : last.val ≠ 0) :
    bad (step (walkDigits step start digits) last) = false := by
  exact cert.2.2 _ last
    (walkDigits_invariant step invariant cert.2.1 digits start cert.1) hlast

end Zetesis.ZeroCertificates

#print axioms Zetesis.ZeroCertificates.walkDigits_invariant
#print axioms Zetesis.ZeroCertificates.digit_zero_certificate_sound

namespace Zetesis.ZeroCertificates

/-- The exact binary carry decomposition, including negative offsets. -/
theorem binary_carry_step (y r c d : Int) :
    (2 * y + r + c + d) / 2 = y + (r + c + d) / 2 := by
  omega

/-- A symmetric carry interval is invariant; strict interior is not required. -/
theorem binary_carry_bound (r c d B D : Int)
    (hr0 : 0 ≤ r) (hr1 : r ≤ 1) (hD : 0 ≤ D) (hBD : D ≤ B)
    (hc0 : -B ≤ c) (hc1 : c ≤ B) (hd0 : -D ≤ d) (hd1 : d ≤ D) :
    -B ≤ (r + c + d) / 2 ∧ (r + c + d) / 2 ≤ B := by
  omega

/-- Prepending the least significant digit applies exactly one transition. -/
theorem digit_output_recurrence {Q k : Nat} (step : Fin Q → Fin k → Fin Q)
    (h : Fin Q → Bool) (q : Fin Q) (r : Fin k) (w : List (Fin k)) :
    h (walkDigits step q (r :: w)) = h (walkDigits step (step q r) w) := by
  rfl

end Zetesis.ZeroCertificates

#print axioms Zetesis.ZeroCertificates.binary_carry_step
#print axioms Zetesis.ZeroCertificates.binary_carry_bound
#print axioms Zetesis.ZeroCertificates.digit_output_recurrence
