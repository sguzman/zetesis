import Mathlib
namespace FactoringKernels

-- An affine functional preserves equality of midpoints; strict positive
-- and nonpositive labels on the two pairs are consequently incompatible.
theorem affine_midpoint_obstruction (u v s t : ℝ)
    (h : u + v = s + t) (hu : 0 < u) (hv : 0 < v)
    (hs : s ≤ 0) (ht : t ≤ 0) : False := by linarith

theorem affine_four_point {ι : Type*} [Fintype ι]
    (w x y z t : ι → ℝ) (c : ℝ)
    (h : ∀ i, x i + y i = z i + t i)
    (hx : 0 < (∑ i, w i * x i) + c)
    (hy : 0 < (∑ i, w i * y i) + c)
    (hz : (∑ i, w i * z i) + c ≤ 0)
    (ht : (∑ i, w i * t i) + c ≤ 0) : False := by
  have he : (∑ i, w i * x i) + (∑ i, w i * y i) =
      (∑ i, w i * z i) + (∑ i, w i * t i) := by
    rw [← Finset.sum_add_distrib, ← Finset.sum_add_distrib]
    apply Finset.sum_congr rfl
    intro i _
    rw [← mul_add, ← mul_add, h i]
  linarith

theorem xor_fixture (a b c : ℝ)
    (h0 : c ≤ 0) (h1 : 0 < a + c) (h2 : 0 < b + c)
    (h3 : a + b + c ≤ 0) : False := by linarith

#print axioms affine_midpoint_obstruction
#print axioms affine_four_point
#print axioms xor_fixture
end FactoringKernels
