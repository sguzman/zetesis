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
