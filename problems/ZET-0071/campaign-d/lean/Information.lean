import Mathlib
namespace Representation

theorem coordinate_capacity {ι : Type*} [Fintype ι]
    (A : ι → Type*) [∀ i, Fintype (A i)]
    {X : Type*} [Fintype X] (E : X → ∀ i, A i)
    (h : Function.Injective E) :
    Fintype.card X ≤ ∏ i, Fintype.card (A i) := by
  classical
  simpa only [Fintype.card_pi] using Fintype.card_le_of_injective E h

theorem finite_collision {X Y : Type*} [Fintype X] [Fintype Y]
    (E : X → Y) (h : Fintype.card Y < Fintype.card X) :
    ∃ a b, a ≠ b ∧ E a = E b := by
  classical
  by_contra hn
  have hi : Function.Injective E := by
    intro a b hab
    by_contra hne
    exact hn ⟨a,b,hne,hab⟩
  exact (not_le_of_gt h) (Fintype.card_le_of_injective E hi)

theorem lift_preserves_collision {X Y Z : Type*}
    (E : X → Y) (F : Y → Z) {a b : X}
    (h : E a = E b) : F (E a) = F (E b) := congrArg F h

theorem lift_with_projection_injective {X Y : Type*}
    (F : X → Y) (P : Y → X) (h : Function.LeftInverse P F) :
    Function.Injective F := h.injective

theorem reshape_injective {X Y Z : Type*} (E : X → Y)
    (R : Y ≃ Z) (h : Function.Injective E) :
    Function.Injective (fun x => R (E x)) :=
  fun _ _ he => h (R.injective he)

theorem fixture01 (E : Fin 5 → Bool × Bool) :
    ∃ a b, a ≠ b ∧ E a = E b := by
  apply finite_collision E
  decide

def quadraticPair (x : ℕ × ℕ) : ℕ × ℕ × ℕ :=
  (x.1, x.2, x.1*x.2)

theorem fixture02 (x y : ℕ × ℕ) (hx : x = (1,0)) (hy : y = (1,0)) :
    quadraticPair x = quadraticPair y := by rw [hx,hy]

#print axioms coordinate_capacity
#print axioms finite_collision
#print axioms lift_preserves_collision
#print axioms lift_with_projection_injective
#print axioms reshape_injective
#print axioms fixture01
#print axioms fixture02
end Representation
