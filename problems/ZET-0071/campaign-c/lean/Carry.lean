import Mathlib
namespace FactoringKernels

-- A recursive weighted evaluation of a finite coefficient prefix.
def coeffValue (B : ℕ) (s : ℕ → ℕ) : ℕ → ℕ
  | 0 => 0
  | k+1 => coeffValue B s k + s k * B^k

def carry (B : ℕ) (s : ℕ → ℕ) : ℕ → ℕ
  | 0 => 0
  | k+1 => (s k + carry B s k) / B

def digit (B : ℕ) (s : ℕ → ℕ) (k : ℕ) :=
  (s k + carry B s k) % B

theorem carry_step (B : ℕ) (s : ℕ → ℕ) (k : ℕ) :
    s k + carry B s k = digit B s k + B * carry B s (k+1) := by
  simp only [digit, carry]
  exact (Nat.mod_add_div (s k + carry B s k) B).symm

theorem carry_digit_lt (B : ℕ) (s : ℕ → ℕ) (k : ℕ) (hB : 0 < B) :
    digit B s k < B := Nat.mod_lt _ hB

-- Local equalities imply the weighted telescope for any proposed digits/carries.
theorem carry_telescope (B : ℕ) (s d c : ℕ → ℕ)
    (h0 : c 0 = 0) (hstep : ∀ k, s k + c k = d k + B * c (k+1))
    (L : ℕ) :
    coeffValue B s L = coeffValue B d L + c L * B^L := by
  induction L with
  | zero => simp [coeffValue, h0]
  | succ k ih =>
    have h := congrArg (fun x : ℕ => x * B^k) (hstep k)
    simp only [Nat.add_mul, Nat.mul_assoc] at h
    simp only [coeffValue, pow_succ]
    rw [ih]
    nlinarith [h]

theorem canonical_telescope (B : ℕ) (s : ℕ → ℕ) (L : ℕ) :
    coeffValue B s L =
      coeffValue B (digit B s) L + carry B s L * B^L :=
  carry_telescope B s (digit B s) (carry B s) rfl (carry_step B s) L

theorem carry_terminal_zero (B : ℕ) (s : ℕ → ℕ) (L : ℕ)
    (h : coeffValue B s L < B^L) : carry B s L = 0 := by
  have he := canonical_telescope B s L
  by_contra hn
  have hc : 1 ≤ carry B s L := by omega
  have hm : B^L ≤ carry B s L * B^L := by
    simpa using Nat.mul_le_mul_right (B^L) hc
  omega

theorem carry_bound (B M : ℕ) (s : ℕ → ℕ) (hB : 2 ≤ B)
    (hs : ∀ k, s k ≤ M * (B-1)^2) (k : ℕ) :
    carry B s k ≤ M * (B-1) := by
  induction k with
  | zero => simp [carry]
  | succ k ih =>
    simp only [carry]
    apply (Nat.div_le_iff_le_mul_add_pred (by omega : 0 < B)).2
    have hb : B-1+1=B := by omega
    have hprod : M*(B-1)^2 + M*(B-1) = M*(B-1)*B := by
      calc
        _ = M*(B-1)*((B-1)+1) := by ring
        _ = _ := by rw [hb]
    have hsum := Nat.add_le_add (hs k) ih
    rw [hprod] at hsum
    nlinarith

theorem carry_uniqueness (B : ℕ) (s d c : ℕ → ℕ)
    (hB : 0 < B) (h0 : c 0 = 0)
    (hd : ∀ k, d k < B)
    (hstep : ∀ k, s k + c k = d k + B * c (k+1))
    (k : ℕ) : c k = carry B s k := by
  induction k with
  | zero => simpa [carry] using h0
  | succ k ih =>
    simp only [carry]
    rw [← ih, hstep k]
    rw [Nat.add_mul_div_left _ _ hB]
    rw [Nat.div_eq_of_lt (hd k)]
    simp

-- If terminal carry vanishes, proposed digits reconstruct precisely the raw sum.
theorem zero_terminal_value (B : ℕ) (s d c : ℕ → ℕ) (L : ℕ)
    (h0 : c 0 = 0) (hL : c L = 0)
    (hstep : ∀ k, s k + c k = d k + B * c (k+1)) :
    coeffValue B s L = coeffValue B d L := by
  simpa [hL] using carry_telescope B s d c h0 hstep L

-- Finite fixtures: the raw coefficient stream is explicitly specified.
def raw13x17 (k : ℕ) : ℕ := if k=0 then 21 else if k=1 then 10 else if k=2 then 1 else 0
def raw3x3 (k : ℕ) : ℕ := if k=0 then 1 else if k=1 then 2 else if k=2 then 1 else 0
def raw99x99 (k : ℕ) : ℕ := if k=0 then 81 else if k=1 then 162 else if k=2 then 81 else 0
theorem fixture12 :
    coeffValue 10 raw13x17 4 = 13*17 ∧
    List.map (carry 10 raw13x17) [0,1,2,3,4] = [0,2,1,0,0] ∧
    List.map (digit 10 raw13x17) [0,1,2,3] = [1,2,2,0] := by decide
theorem fixture13 :
    coeffValue 2 raw3x3 4 = 3*3 ∧
    List.map (carry 2 raw3x3) [0,1,2,3,4] = [0,0,1,1,0] ∧
    List.map (digit 2 raw3x3) [0,1,2,3] = [1,0,0,1] := by decide
theorem fixture14 :
    coeffValue 10 raw99x99 4 = 99*99 ∧
    List.map (carry 10 raw99x99) [0,1,2,3,4] = [0,8,17,9,0] ∧
    List.map (digit 10 raw99x99) [0,1,2,3] = [1,0,8,9] := by decide

#print axioms carry_step
#print axioms carry_digit_lt
#print axioms carry_telescope
#print axioms canonical_telescope
#print axioms carry_terminal_zero
#print axioms carry_bound
#print axioms carry_uniqueness
#print axioms zero_terminal_value
#print axioms fixture12
#print axioms fixture13
#print axioms fixture14
end FactoringKernels
