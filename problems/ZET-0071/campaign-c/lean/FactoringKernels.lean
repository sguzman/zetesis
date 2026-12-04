import Mathlib

namespace FactoringKernels

variable {G : Type*} [Group G]

def ProductFiber (x : G) := { ab : G × G // ab.1 * ab.2 = x }

def fiberEquiv (x : G) : G ≃ ProductFiber x where
  toFun a := ⟨(a, a⁻¹ * x), by simp [← mul_assoc]⟩
  invFun ab := ab.val.1
  left_inv a := rfl
  right_inv ab := by
    apply Subtype.ext
    apply Prod.ext
    · rfl
    · change ab.val.1⁻¹ * x = ab.val.2
      calc
        ab.val.1⁻¹ * x = ab.val.1⁻¹ * (ab.val.1 * ab.val.2) :=
          congrArg (fun y : G => ab.val.1⁻¹ * y) ab.property.symm
        _ = ab.val.2 := by simp [← mul_assoc]

theorem fiber_card [Fintype G] (x : G) [Fintype (ProductFiber x)] :
    Fintype.card (ProductFiber x) = Fintype.card G :=
  Fintype.card_congr (fiberEquiv x).symm

theorem unique_complement (a x : G) : ∃! b : G, a * b = x := by
  refine ⟨a⁻¹ * x, by simp [← mul_assoc], ?_⟩
  intro b hb
  calc
    b = a⁻¹ * (a * b) := by simp [← mul_assoc]
    _ = a⁻¹ * x := by rw [hb]

theorem compatible_iff (S : Set G) (a x : G) :
    (∃ b ∈ S, a * b = x) ↔ a⁻¹ * x ∈ S := by
  constructor
  · rintro ⟨b, hb, h⟩
    rw [← h]
    simpa [← mul_assoc] using hb
  · intro h
    exact ⟨a⁻¹ * x, h, by simp [← mul_assoc]⟩

theorem known_complement (a b x : G) (h : a * b = x) :
    a = x * b⁻¹ := by
  rw [← h]
  simp [mul_assoc]

theorem product_collision (x a₁ a₂ : G) (h : a₁ ≠ a₂) :
    ∃ b₁ b₂ : G, a₁ * b₁ = a₂ * b₂ ∧ a₁ * b₁ = x ∧ a₁ ≠ a₂ := by
  refine ⟨a₁⁻¹ * x, a₂⁻¹ * x, ?_, ?_, h⟩
  · simp [← mul_assoc]
  · simp [← mul_assoc]

theorem no_exact_decoder (a₁ a₂ : G) (h : a₁ ≠ a₂) :
    ¬ ∃ f : G → G, ∀ a b : G, f (a * b) = a := by
  rintro ⟨f, hf⟩
  apply h
  have h₁ := hf a₁ a₁⁻¹
  have h₂ := hf a₂ a₂⁻¹
  simp at h₁ h₂
  exact h₁.symm.trans h₂

-- F01–F04: explicit finite residue fixtures, not an asymptotic prime model.
def odd8 : List Nat := [1,3,5,7]
def pairs8 : List (Nat × Nat) := odd8.flatMap fun a => odd8.map fun b => (a,b)
def fiber8 (x : Nat) := pairs8.filter fun ab => (ab.1 * ab.2) % 8 == x

theorem fixture01 : fiber8 3 = [(1,3),(3,1),(5,7),(7,5)] := by decide
theorem fixture02 :
    ((fiber8 3).filter fun ab => ab.2 == 1 || ab.2 == 5).map Prod.fst = [3,7] := by decide
theorem fixture03 :
    ((fiber8 3).filter fun ab => ab.2 == 5).map Prod.fst = [7] := by decide
theorem fixture04 :
    pairs8.length = 16 ∧
      (odd8.map fun x => ((fiber8 x).length, (fiber8 x).map Prod.fst)) =
        [(4,odd8),(4,odd8),(4,odd8),(4,odd8)] := by decide

#print axioms fiberEquiv
#print axioms fiber_card
#print axioms unique_complement
#print axioms compatible_iff
#print axioms known_complement
#print axioms product_collision
#print axioms no_exact_decoder
#print axioms fixture01
#print axioms fixture02
#print axioms fixture03
#print axioms fixture04

end FactoringKernels
