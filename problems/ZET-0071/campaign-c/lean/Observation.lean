import Mathlib
namespace FactoringKernels

theorem decoder_iff_fiber_constant {D O T : Type*} [Nonempty T]
    (obs : D → O) (target : D → T) :
    (∃ f : O → T, ∀ d, f (obs d) = target d) ↔
      (∀ a b, obs a = obs b → target a = target b) := by
  classical
  constructor
  · rintro ⟨f, hf⟩ a b h
    calc
      target a = f (obs a) := (hf a).symm
      _ = f (obs b) := congrArg f h
      _ = target b := hf b
  · intro h
    let f : O → T := fun o =>
      if he : ∃ d, obs d = o then target (Classical.choose he)
      else Classical.choice (inferInstance : Nonempty T)
    refine ⟨f, ?_⟩
    intro d
    have he : ∃ d', obs d' = obs d := ⟨d, rfl⟩
    simp only [f, dif_pos he]
    exact h _ d (Classical.choose_spec he)

theorem collision_obstruction {D O T : Type*} (obs : D → O) (target : D → T)
    (a b : D) (ho : obs a = obs b) (ht : target a ≠ target b) :
    ¬ ∃ f : O → T, ∀ d, f (obs d) = target d := by
  rintro ⟨f, hf⟩
  apply ht
  exact (hf a).symm.trans ((congrArg f ho).trans (hf b))

-- Explicit integer witnesses: distinct smaller primes, same 12-bit product width.
theorem fixture08 : (43*59 : Nat) % 4 = (53*61 : Nat) % 4 ∧
    (43 : Nat) ≠ 53 := by decide

#print axioms decoder_iff_fiber_constant
#print axioms collision_obstruction
#print axioms fixture08
end FactoringKernels
