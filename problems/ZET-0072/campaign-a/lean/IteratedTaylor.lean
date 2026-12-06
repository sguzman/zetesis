import Mathlib

namespace IteratedTaylor

-- A finite coefficient action, indexed from zero.
def step (d : ℕ) (N : ℕ → ℕ → ℚ) (v : ℕ → ℚ) (i : ℕ) : ℚ :=
  ∑ l ∈ Finset.range (d + 1), N i l * v l

def walk (d : ℕ) (N : ℕ → ℕ → ℚ) (j : ℕ) : ℕ → ℕ → ℚ
  | 0 => fun i => if i = j then 1 else 0
  | m + 1 => step d N (walk d N j m)

-- Every application of N raises the least supported degree by s.
theorem walk_support (d s j : ℕ) (N : ℕ → ℕ → ℚ)
    (hN : ∀ i l, i < l + s → N i l = 0) (m i : ℕ)
    (hi : i < j + m * s) : walk d N j m i = 0 := by
  induction m generalizing i with
  | zero =>
    have h : i ≠ j := by simp at hi; omega
    simp [walk, h]
  | succ m ih =>
    simp only [walk, step]
    apply Finset.sum_eq_zero
    intro l hl
    by_cases h : l < j + m * s
    · rw [ih l h, mul_zero]
    · have h' : i < l + s := by
        rw [Nat.succ_mul] at hi
        omega
      rw [hN i l h', zero_mul]

theorem walk_degree_cutoff (d s k m : ℕ) (N : ℕ → ℕ → ℚ)
    (hN : ∀ i l, i < l + s → N i l = 0)
    (hk : k < 1 + m * s) : walk d N 1 m k = 0 :=
  walk_support d s 1 N hN m k hk

-- Polynomial expressions in binomial coefficients have no terms
-- above the support cutoff. The analytic interpretation is separate.
theorem cutoff_term (d s k m n : ℕ) (N : ℕ → ℕ → ℚ)
    (hN : ∀ i l, i < l + s → N i l = 0)
    (hk : k < 1 + m * s) :
    (Nat.choose n m : ℚ) * walk d N 1 m k = 0 := by
  rw [walk_degree_cutoff d s k m N hN hk, mul_zero]

theorem binomial_matrix (d n : ℕ) (N : Matrix (Fin d) (Fin d) ℚ) :
    (1 + N)^n = ∑ m ∈ Finset.range (n + 1),
      (1 : Matrix (Fin d) (Fin d) ℚ)^(n-m) * N^m * (Nat.choose n m : ℕ) := by
  rw [add_comm (1 : Matrix (Fin d) (Fin d) ℚ) N]
  simpa only [one_pow, one_mul, mul_one] using (Commute.one_right N).add_pow n

-- Unit and resonant cases in the degree-two recurrence.
def quad (a b : ℚ) : ℕ → ℚ
  | 0 => 0
  | n + 1 => a * quad a b n + b * a^(2*n)

theorem quad_unit (b : ℚ) (n : ℕ) : quad 1 b n = (n : ℚ) * b := by
  induction n with
  | zero => simp [quad]
  | succ n ih =>
    simp [quad, ih, Nat.cast_succ]
    ring

theorem quad_nonunit_relation (a b : ℚ) (n : ℕ) :
    (a - 1) * quad a b (n+1) = b * a^n * (a^(n+1) - 1) := by
  induction n with
  | zero => simp [quad]; ring
  | succ n ih =>
    rw [quad]
    rw [show (a-1)*(a*quad a b (n+1)+b*a^(2*(n+1))) =
      a*((a-1)*quad a b (n+1))+(a-1)*b*a^(2*(n+1)) by ring]
    rw [ih, show 2*(n+1) = (n+1)+(n+1) by omega, pow_add]
    simp only [pow_succ]
    ring

theorem quad_resonance (b : ℚ) (n : ℕ) :
    quad (-1) b (n+2) = quad (-1) b n := by
  have h (m : ℕ) : (-1 : ℚ)^(2*m) = 1 := by rw [pow_mul]; norm_num
  rw [quad, quad, h, h]
  ring

#print axioms walk_support
#print axioms walk_degree_cutoff
#print axioms cutoff_term
#print axioms binomial_matrix
#print axioms quad_unit
#print axioms quad_nonunit_relation
#print axioms quad_resonance

end IteratedTaylor
