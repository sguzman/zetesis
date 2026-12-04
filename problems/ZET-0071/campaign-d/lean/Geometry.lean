import Mathlib
namespace Representation

def quadraticLift (x y : ℤ) : ℤ × ℤ × ℤ := (x,y,x*y)

theorem quadraticLift_injective :
    Function.Injective (fun p : ℤ × ℤ => quadraticLift p.1 p.2) := by
  intro a b h
  have hp := congrArg (fun t : ℤ × ℤ × ℤ => (t.1, t.2.1)) h
  change (a.1, a.2) = (b.1, b.2) at hp
  simpa only [Prod.mk.eta] using hp

def bit (b : Bool) : ℤ := if b then 1 else 0

theorem xor_quadratic (a b : Bool) :
    bit (xor a b) = bit a + bit b - 2 * bit a * bit b := by
  cases a <;> cases b <;> decide

def indicator {X : Type*} [DecidableEq X] (a x : X) : ℚ :=
  if a = x then 1 else 0

theorem indicator_interpolation {X : Type*} [Fintype X] [DecidableEq X]
    (f : X → ℚ) (x : X) :
    (∑ a : X, f a * indicator a x) = f x := by
  classical
  simp [indicator, mul_ite]

def outer {ι κ : Type*} (p : ι → ℤ) (q : κ → ℤ) (i : ι) (j : κ) : ℤ :=
  p i * q j

theorem outer_antidiagonal (p q : ℕ → ℤ) (k : ℕ) :
    (∑ ij ∈ Finset.antidiagonal k, outer p q ij.1 ij.2) =
      ∑ ij ∈ Finset.antidiagonal k, p ij.1 * q ij.2 := by
  rfl

theorem nonzero_mod_implies_nonzero (m : ℕ) (z : ℤ)
    (h : (z : ZMod m) ≠ 0) : z ≠ 0 := by
  intro hz
  apply h
  simp [hz]

theorem fixture08 :
    bit (xor false false) = 0 ∧ bit (xor false true) = 1 ∧
    bit (xor true false) = 1 ∧ bit (xor true true) = 0 := by decide

theorem fixture09 : 1 + 12 + 12*11/2 = (79 : ℕ) := by decide

theorem fixture10 :
    ((3:ℤ)*7, 3*1+1*7, 1*1) = (21,10,1) := by decide

theorem fixture11 :
    ((1:ℤ)*4-2*3 = -2) ∧ ((-2 : ZMod 101) ≠ 0) := by decide

theorem fixture12 : ((101 : ZMod 101) = 0) ∧ ((101 : ℤ) ≠ 0) := by decide

#print axioms quadraticLift_injective
#print axioms xor_quadratic
#print axioms indicator_interpolation
#print axioms outer_antidiagonal
#print axioms nonzero_mod_implies_nonzero
#print axioms fixture08
#print axioms fixture09
#print axioms fixture10
#print axioms fixture11
#print axioms fixture12
end Representation
