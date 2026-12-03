import Mathlib.Algebra.BigOperators.Group.Finset.Sigma
import Mathlib.Algebra.BigOperators.Ring.Finset
import Mathlib.Logic.Equiv.Fin.Basic
import Mathlib.Data.Real.Basic
import Mathlib.Tactic

open scoped BigOperators
namespace NestedQuadrature

-- The algebraic core works for any block samples and real fine weight.
def coarse {N : ℕ} (r : ℕ) (s : ℝ) (c : Fin N → ℝ) : ℝ :=
  (s * r) * ∑ i, c i

def correction {N r : ℕ} (s : ℝ) (c : Fin N → ℝ)
    (v : Fin N → Fin r → ℝ) : ℝ :=
  s * ∑ i, ∑ j, (v i j - c i)

def fineBlocks {N r : ℕ} (s : ℝ) (v : Fin N → Fin r → ℝ) : ℝ :=
  s * ∑ i, ∑ j, v i j

theorem block_refinement {N r : ℕ} (s : ℝ) (c : Fin N → ℝ)
    (v : Fin N → Fin r → ℝ) :
    coarse r s c + correction s c v = fineBlocks s v := by
  simp only [coarse, correction, fineBlocks, Finset.sum_sub_distrib,
    Finset.sum_const, Finset.card_univ, Fintype.card_fin, nsmul_eq_mul]
  rw [← Finset.mul_sum]
  ring

-- Explicit equivalence between rectangular indices and the global fine grid.
theorem reindex {N r : ℕ} (v : Fin (N * r) → ℝ) :
    (∑ i : Fin N, ∑ j : Fin r, v (finProdFinEquiv (i, j))) = ∑ m, v m := by
  rw [← Finset.sum_product']
  have h : (Finset.univ : Finset (Fin N × Fin r)) =
      Finset.univ ×ˢ Finset.univ := by ext x; simp
  rw [← h]
  exact Fintype.sum_equiv finProdFinEquiv _ _ (fun _ => rfl)

theorem index_value {N r : ℕ} (i : Fin N) (j : Fin r) :
    (finProdFinEquiv (i, j) : Fin (N * r)).val = r * i.val + j.val := by
  change j.val + r * i.val = r * i.val + j.val
  exact Nat.add_comm _ _

theorem refinement {N r : ℕ} (s : ℝ) (c : Fin N → ℝ)
    (v : Fin (N * r) → ℝ) :
    coarse r s c + correction s c (fun i j => v (finProdFinEquiv (i, j))) =
      s * ∑ m, v m := by
  rw [block_refinement, fineBlocks, reindex]

-- Real sample coordinates, uniform fine step s; coarse step is r*s.
theorem uniform_refinement {N r : ℕ} (a s : ℝ) (f : ℝ → ℝ) :
    coarse r s (fun i : Fin N => f (a + (i.val : ℝ) * (s * r))) +
      correction s (fun i : Fin N => f (a + (i.val : ℝ) * (s * r)))
        (fun (i : Fin N) (j : Fin r) =>
          f (a + (i.val : ℝ) * (s * r) + (j.val : ℝ) * s)) =
      s * ∑ m : Fin (N * r), f (a + (m.val : ℝ) * s) := by
  have h : (fun (i : Fin N) (j : Fin r) =>
      f (a + (i.val : ℝ) * (s * r) + (j.val : ℝ) * s)) =
      (fun (i : Fin N) (j : Fin r) =>
        f (a + ((finProdFinEquiv (i, j) : Fin (N * r)).val : ℝ) * s)) := by
    funext i j
    rw [index_value]
    push_cast
    congr 1
    ring
  rw [h]
  exact refinement (N := N) (r := r) s
    (fun i : Fin N => f (a + (i.val : ℝ) * (s * r)))
    (fun m : Fin (N * r) => f (a + (m.val : ℝ) * s))

theorem telescope (Q : ℕ → ℝ) (k : ℕ) :
    Q 0 + ∑ l ∈ Finset.range k, (Q (l + 1) - Q l) = Q k := by
  induction k with
  | zero => simp
  | succ k ih =>
    rw [Finset.sum_range_succ]
    linarith

theorem telescope_corrections (Q D : ℕ → ℝ)
    (h : ∀ l, Q l + D l = Q (l+1)) (k : ℕ) :
    Q 0 + ∑ l ∈ Finset.range k, D l = Q k := by
  induction k with
  | zero => simp
  | succ k ih =>
    rw [Finset.sum_range_succ]
    linarith [h k]

end NestedQuadrature

#print axioms NestedQuadrature.block_refinement
#print axioms NestedQuadrature.reindex
#print axioms NestedQuadrature.index_value
#print axioms NestedQuadrature.refinement
#print axioms NestedQuadrature.uniform_refinement
#print axioms NestedQuadrature.telescope
#print axioms NestedQuadrature.telescope_corrections
