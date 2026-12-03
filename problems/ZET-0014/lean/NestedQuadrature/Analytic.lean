import NestedQuadrature
import Mathlib.Analysis.SpecialFunctions.Integrals

open scoped BigOperators
open MeasureTheory Set
namespace NestedQuadrature

theorem local_residual (f : ℝ → ℝ) (a b : ℝ)
    (hf : IntervalIntegrable f volume a b) :
    (∫ t in a..b, f t - f a) =
      (∫ t in a..b, f t) - (b-a)*f a := by
  rw [intervalIntegral.integral_sub hf (continuous_const.intervalIntegrable a b)]
  simp [smul_eq_mul]

theorem local_lipschitz (f : ℝ → ℝ) (a b L : ℝ)
    (hab : a ≤ b) (hf : ContinuousOn f (Icc a b))
    (hl : ∀ t ∈ Icc a b, |f t - f a| ≤ L * (t-a)) :
    |(∫ t in a..b, f t) - (b-a)*f a| ≤ L*(b-a)^2/2 := by
  have hi : IntervalIntegrable f volume a b := hf.intervalIntegrable_of_Icc hab
  have hg : ContinuousOn (fun t => |f t - f a|) (Icc a b) :=
    (hf.sub continuousOn_const).abs
  have hh : Continuous (fun t : ℝ => L * (t-a)) :=
    continuous_const.mul (continuous_id.sub continuous_const)
  rw [← local_residual f a b hi]
  calc
    |∫ t in a..b, f t - f a| ≤ ∫ t in a..b, |f t-f a| :=
      intervalIntegral.abs_integral_le_integral_abs hab
    _ ≤ ∫ t in a..b, L*(t-a) :=
      intervalIntegral.integral_mono_on hab
        (hg.intervalIntegrable_of_Icc hab) (hh.intervalIntegrable a b) hl
    _ = L*(b-a)^2/2 := by
      have hid : IntervalIntegrable (fun t : ℝ => t) volume a b :=
        continuous_id.intervalIntegrable a b
      have hc : IntervalIntegrable (fun _ : ℝ => a) volume a b :=
        continuous_const.intervalIntegrable a b
      have hsub : (∫ t in a..b, t - a) =
          (∫ t in a..b, t) - (∫ _ in a..b, a) :=
        intervalIntegral.integral_sub hid hc
      rw [intervalIntegral.integral_const_mul, hsub]
      simp only [integral_id, intervalIntegral.integral_const, smul_eq_mul]
      ring

-- Finite adjacent-interval decomposition, including nonuniform grids.
theorem residual_decomposition (f : ℝ → ℝ) (x : ℕ → ℝ) (N : ℕ)
    (hf : ∀ i < N, IntervalIntegrable f volume (x i) (x (i+1))) :
    (∫ t in (x 0)..(x N), f t) -
      (∑ i ∈ Finset.range N, (x (i+1)-x i)*f (x i)) =
      ∑ i ∈ Finset.range N, (∫ t in (x i)..(x (i+1)), f t-f (x i)) := by
  have h : (∑ i ∈ Finset.range N, (∫ t in (x i)..(x (i+1)), f t)) =
      ∫ t in (x 0)..(x N), f t := by
    rw [← Nat.Ico_zero_eq_range]
    exact intervalIntegral.sum_integral_adjacent_intervals_Ico (Nat.zero_le N)
      (fun i hi => hf i (Set.mem_Ico.mp hi).2)
  rw [← h, ← Finset.sum_sub_distrib]
  apply Finset.sum_congr rfl
  intro i hi
  exact (local_residual f (x i) (x (i+1)) (hf i (Finset.mem_range.mp hi))).symm

-- Composite uniform-step certificate in geometric form N*L*h^2/2.
theorem composite_bound (f : ℝ → ℝ) (a h L : ℝ) (N : ℕ)
    (hh : 0 ≤ h) (_hL : 0 ≤ L) (hf : ContinuousOn f (Icc a (a+(N:ℝ)*h)))
    (hl : ∀ s ∈ Icc a (a+(N:ℝ)*h), ∀ t ∈ Icc a (a+(N:ℝ)*h),
      |f t-f s| ≤ L*|t-s|) :
    |(∫ t in a..a+(N:ℝ)*h, f t) -
      h * ∑ i ∈ Finset.range N, f (a+(i:ℝ)*h)| ≤ (N:ℝ)*L*h^2/2 := by
  let x : ℕ → ℝ := fun i => a+(i:ℝ)*h
  have hx : ∀ i < N, x i ≤ x (i+1) := by
    intro i hi
    dsimp [x]
    push_cast
    linarith
  have hs : ∀ i < N, Icc (x i) (x (i+1)) ⊆ Icc a (a+(N:ℝ)*h) := by
    intro i hi t ht
    have hi' : ((i+1:ℕ):ℝ) ≤ (N:ℝ) := by exact_mod_cast (Nat.succ_le_of_lt hi)
    have hi0 : (0:ℝ) ≤ (i:ℝ) := Nat.cast_nonneg _
    constructor
    · exact le_trans (by dsimp [x]; nlinarith [mul_nonneg hi0 hh]) ht.1
    · exact le_trans ht.2 (by dsimp [x]; linarith [mul_le_mul_of_nonneg_right hi' hh])
  have hi : ∀ i < N, IntervalIntegrable f volume (x i) (x (i+1)) :=
    fun i hi => (hf.mono (hs i hi)).intervalIntegrable_of_Icc (hx i hi)
  have hc : ∀ i < N, x (i+1)-x i = h := by
    intro i hi
    dsimp [x]
    push_cast
    ring
  have hd := residual_decomposition f x N hi
  have hsum : (∑ i ∈ Finset.range N, (x (i+1)-x i)*f (x i)) =
      h * ∑ i ∈ Finset.range N, f (x i) := by
    rw [Finset.mul_sum]
    apply Finset.sum_congr rfl
    intro i hi
    rw [hc i (Finset.mem_range.mp hi)]
  rw [hsum] at hd
  have hx0 : x 0 = a := by simp [x]
  rw [hx0] at hd
  change |(∫ t in a..(x N), f t) - h * ∑ i ∈ Finset.range N, f (x i)| ≤ _
  rw [hd]
  calc
    _ ≤ ∑ i ∈ Finset.range N, |∫ t in (x i)..(x (i+1)), f t-f (x i)| := by
      simpa only [Real.norm_eq_abs] using
        (norm_sum_le (Finset.range N) (fun i => ∫ t in (x i)..(x (i+1)), f t-f (x i)))
    _ ≤ ∑ _i ∈ Finset.range N, L*h^2/2 := by
      apply Finset.sum_le_sum
      intro i hi'
      have hin := Finset.mem_range.mp hi'
      have hb := local_lipschitz f (x i) (x (i+1)) L (hx i hin)
        (hf.mono (hs i hin)) (by
          intro t ht
          have hp := hl (x i) (hs i hin ⟨le_rfl, hx i hin⟩) t (hs i hin ht)
          rwa [abs_of_nonneg (sub_nonneg.mpr ht.1)] at hp)
      rw [local_residual f (x i) (x (i+1)) (hi i hin)]
      simpa only [hc i hin] using hb
    _ = _ := by simp [Finset.sum_const, nsmul_eq_mul]; ring

end NestedQuadrature

#print axioms NestedQuadrature.local_residual
#print axioms NestedQuadrature.local_lipschitz
#print axioms NestedQuadrature.residual_decomposition
#print axioms NestedQuadrature.composite_bound
