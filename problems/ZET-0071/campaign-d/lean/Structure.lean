import Mathlib
namespace Representation

def residues {ι : Type*} (m : ι → ℕ) (n : ℕ) : ι → ℕ :=
  fun i => n % m i

theorem residue_add {ι : Type*} (m : ι → ℕ) (a b : ℕ) :
    residues m (a+b) = fun i => (residues m a i + residues m b i) % m i := by
  funext i
  exact Nat.add_mod a b (m i)

theorem residue_mul {ι : Type*} (m : ι → ℕ) (a b : ℕ) :
    residues m (a*b) = fun i => (residues m a i * residues m b i) % m i := by
  funext i
  exact Nat.mul_mod a b (m i)

theorem residue_period {ι : Type*} (m : ι → ℕ) (M a : ℕ)
    (h : ∀ i, m i ∣ M) : residues m (a+M) = residues m a := by
  funext i
  change (a+M) % m i = a % m i
  rw [Nat.add_mod, Nat.mod_eq_zero_of_dvd (h i), Nat.add_zero, Nat.mod_mod]

theorem bounded_mod_injective (M : ℕ) :
    Function.Injective (fun x : Fin M => x.val % M) := by
  intro x y he
  apply Fin.ext
  simpa only [Nat.mod_eq_of_lt x.isLt, Nat.mod_eq_of_lt y.isLt] using he

theorem interval_injective_of_mod_complete {ι : Type*} (m : ι → ℕ) (M : ℕ)
    (hcomplete : ∀ a b, residues m a = residues m b → a % M = b % M) :
    Function.Injective (fun x : Fin M => residues m x.val) := by
  intro x y h
  exact bounded_mod_injective M (hcomplete x.val y.val h)

theorem positive_log_mul (a b : ℝ) (ha : 0 < a) (hb : 0 < b) :
    Real.log (a*b) = Real.log a + Real.log b :=
  Real.log_mul (ne_of_gt ha) (ne_of_gt hb)

theorem phase_mul (a b t : ℝ) (ha : 0 < a) (hb : 0 < b) :
    Complex.exp (((t * Real.log (a*b) : ℝ) : ℂ) * Complex.I) =
      Complex.exp (((t * Real.log a : ℝ) : ℂ) * Complex.I) *
      Complex.exp (((t * Real.log b : ℝ) : ℂ) * Complex.I) := by
  rw [positive_log_mul a b ha hb, mul_add, Complex.ofReal_add, add_mul, Complex.exp_add]

theorem fixture04 : (2 % 3, 2 % 5) = (17 % 3, 17 % 5) := by decide

theorem fixture05 :
    (28 % 3, 28 % 5) = ((4%3 * (7%3))%3, (4%5 * (7%5))%5) ∧
    (28 % 3, 28 % 5) = (1,3) := by decide

theorem fixture06 : Real.log 2 + Real.log 3 = Real.log 6 := by
  have h := positive_log_mul 2 3 (by norm_num) (by norm_num)
  norm_num at h
  exact h.symm

theorem fixture07 :
    (2+0, 1+0, 0+1) = ((2 : ℕ),1,1) ∧
    2^2 * 3 * 5 = (60 : ℕ) := by decide

#print axioms residue_add
#print axioms residue_mul
#print axioms residue_period
#print axioms bounded_mod_injective
#print axioms interval_injective_of_mod_complete
#print axioms positive_log_mul
#print axioms phase_mul
#print axioms fixture04
#print axioms fixture05
#print axioms fixture06
#print axioms fixture07
end Representation
