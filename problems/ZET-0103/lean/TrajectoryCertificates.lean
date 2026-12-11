import Lean

namespace Zetesis.TrajectoryCertificates

theorem affine_compose (a b d A B D x y z : Int)
    (h : a*x+b=d*y) (g : A*y+B=D*z) :
    (A*a)*x+(A*b+B*d)=(D*d)*z := by
  calc
    (A*a)*x+(A*b+B*d) = A*(a*x+b)+B*d := by
      simp only [Int.mul_add, Int.mul_assoc]
      ac_rfl
    _ = d*(A*y+B) := by
      rw [h]
      simp only [Int.mul_add, Int.mul_assoc]
      ac_rfl
    _ = (D*d)*z := by rw [g]; ac_rfl

/-- Pullback of a supplied integer guard witness, conditional on exact endpoint. -/
theorem guard_pullback (a b d x y r M q : Int)
    (hd : d ≠ 0) (h : a*x+b=d*y) :
    y=r+M*q ↔ a*x+b=d*(r+M*q) := by
  rw [h]
  constructor
  · intro e
    rw [e]
  · intro e
    have hz : d*(y-(r+M*q))=0 := by
      rw [Int.mul_sub, e, Int.sub_self]
    rcases Int.mul_eq_zero.mp hz with he | he
    · exact False.elim (hd he)
    · omega

private theorem sq_nonneg (t : Int) : 0 ≤ t*t := by
  rcases Int.le_total 0 t with h | h
  · exact Int.mul_nonneg h h
  · have hn : 0 ≤ -t := by omega
    have hh := Int.mul_nonneg hn hn
    rwa [Int.neg_mul_neg] at hh

theorem quadratic_witness (a b d m y r M q : Int) :
    (a*m+b-d*y)*(a*m+b-d*y)+(m-r-M*q)*(m-r-M*q)=0 ↔
      a*m+b=d*y ∧ m=r+M*q := by
  let u := a*m+b-d*y
  let v := m-r-M*q
  change u*u+v*v=0 ↔ a*m+b=d*y ∧ m=r+M*q
  constructor
  · intro h
    have hu := sq_nonneg u
    have hv := sq_nonneg v
    have hu0 : u*u=0 := by omega
    have hv0 : v*v=0 := by omega
    have eu : u=0 := (Int.mul_eq_zero.mp hu0).elim id id
    have ev : v=0 := (Int.mul_eq_zero.mp hv0).elim id id
    dsimp [u] at eu
    dsimp [v] at ev
    omega
  · intro ⟨h,g⟩
    have eu : u=0 := by dsimp [u]; omega
    have ev : v=0 := by dsimp [v]; omega
    simp [eu,ev]

def iter (T : Nat → Nat) : Nat → Nat → Nat
  | 0, x => x
  | n+1, x => iter T n (T x)

theorem iter_add (T : Nat → Nat) (u v x : Nat) :
    iter T (u+v) x = iter T v (iter T u x) := by
  induction u generalizing x with
  | zero => simp [iter]
  | succ u ih =>
    rw [Nat.succ_add]
    exact ih (T x)

def Hit (T : Nat → Nat) (A : Nat → Prop) (n x : Nat) : Prop :=
  ∃ i, i<n ∧ A (iter T i x)

theorem hit_concat (T : Nat → Nat) (A : Nat → Prop) (u v x : Nat) :
    Hit T A (u+v) x ↔ Hit T A u x ∨ Hit T A v (iter T u x) := by
  constructor
  · rintro ⟨i, hi, ha⟩
    by_cases h : i<u
    · exact Or.inl ⟨i,h,ha⟩
    · apply Or.inr
      refine ⟨i-u, by omega, ?_⟩
      have he : u+(i-u)=i := by omega
      rw [← iter_add, he]
      exact ha
  · intro h
    rcases h with ⟨i,hi,ha⟩ | ⟨j,hj,ha⟩
    · exact ⟨i,by omega,ha⟩
    · exact ⟨u+j,by omega,by rwa [iter_add]⟩

def Reach (T : Nat → Nat) (A : Nat → Prop) (x : Nat) : Prop :=
  ∃ n, A (iter T n x)

theorem rank_reach (T : Nat → Nat) (A R : Nat → Prop)
    (cert : ∀ x, R x → Reach T A x ∨
      ∃ n y, 0<n ∧ y<x ∧ R y ∧ iter T n x=y) :
    ∀ x, R x → Reach T A x := by
  intro x
  induction x using Nat.strongRecOn with
  | ind x ih =>
    intro hx
    rcases cert x hx with h | ⟨n,y,_,hy,hr,he⟩
    · exact h
    · obtain ⟨v,hv⟩ := ih y hy hr
      exact ⟨n+v,by rw [iter_add,he]; exact hv⟩

theorem macro_avoid (T : Nat → Nat) (A R : Nat → Prop)
    (cert : ∀ x, R x → ∃ n, 0<n ∧ ¬ Hit T A n x ∧ R (iter T n x)) :
    ∀ fuel x, R x → ¬ A (iter T fuel x) := by
  intro fuel
  induction fuel using Nat.strongRecOn with
  | ind fuel ih =>
    intro x hx ha
    obtain ⟨n,hn,havoid,hclosed⟩ := cert x hx
    by_cases h : fuel<n
    · exact havoid ⟨fuel,h,ha⟩
    · have he : n+(fuel-n)=fuel := by omega
      have hlt : fuel-n<fuel := by omega
      apply ih (fuel-n) hlt (iter T n x) hclosed
      rw [← iter_add,he]
      exact ha

end Zetesis.TrajectoryCertificates

#print axioms Zetesis.TrajectoryCertificates.affine_compose
#print axioms Zetesis.TrajectoryCertificates.guard_pullback
#print axioms Zetesis.TrajectoryCertificates.quadratic_witness
#print axioms Zetesis.TrajectoryCertificates.iter_add
#print axioms Zetesis.TrajectoryCertificates.hit_concat
#print axioms Zetesis.TrajectoryCertificates.rank_reach
#print axioms Zetesis.TrajectoryCertificates.macro_avoid
