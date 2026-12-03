# ZET-0070 — Duality and Combinatorial Completeness of Alternative Combinator Bases

- Status: paused (parked candidate).
- Field: Logic, type theory and computation.
- Source: owner's combinator intuition in conversation, 2026-12-02 local date (2026-12-03 UTC).
- Owner authorization: write up and preserve the idea; explicitly do not research yet. Public question summary under standing all-registered-questions publication instruction.
- Next action: none until explicitly resumed.
- Research budget: none authorized.

## Original intuition (verbatim)

> very good thats it for now. oh i do have another idea related to combinators. basically as i understeand the ski combinatorss form a completely system. i basically made an inverse of it to achieve something simliiar but i never proved it. oh **I**_x_ = _x,&#x20;_**K**_xy_ = _x,&#x20;_**S**_xyz_ = *xz*(*yz*). so i made like an inverse of K as Lxy = y and Zxyz = ... i forgot z. this si very sloppy but thats something like what i wanted. and my claim was that this was an eqvuialent system

## Motivation and proposed question

The standard SKI combinatory basis motivates a possible dual system obtained by reversing which argument is retained by a projection and which argument is duplicated by a distribution rule. Does such a transformation preserve combinatory completeness, and if not, what distinguishes complete alternative bases from incomplete ones?

## Tentative reconstruction

Application associates to the left. The standard rules are

$$Ix\to x,\qquad Kxy\to x,\qquad Sxyz\to(xz)(yz).$$

The proposed alternative replaces the first projection by the second and tentatively replaces $S$ by a first-argument distribution rule:

$$Ix\to x,\qquad Lxy\to y,\qquad Zxyz\to(xy)(xz).$$

The owner remembered $L$ explicitly but did not remember the exact original $Z$ definition. The displayed $Z$ is an AI-assisted reconstruction accepted for recording, not a recovered verbatim definition. The word inverse denotes an informal reversal of argument roles, not a demonstrated algebraic inverse. The original conjecture was that the resulting system was equivalent to SKI; combinatory completeness is one precise interpretation of that conjecture.

## Preliminary obstruction from the intake discussion

For the reconstructed rules, every contraction preserves the rightmost leaf of the application tree. This remains true for contraction inside any application context: a left-subtree contraction cannot alter the rightmost leaf of its parent, while a right-subtree contraction preserves it by the same property.

For distinct fresh variables $x,y$, a closed candidate term $T$ over $I,L,Z$ has rightmost leaf $y$ in $Txy$. Thus the proposed invariant obstructs the required reduction $Txy\to^* x$ for representing the first projection $K$ in this operational sense. This is a preliminary human-readable argument recorded from the intake conversation, not a machine-checked or independently reviewed result. It applies to the tentative $Z$ rule and the stated reduction criterion; it does not refute every possible duality or definition of equivalence.

## Future research questions

- Which transformations of combinatory bases preserve completeness?
- Can a complete basis use the second projection $L$ instead of the first projection $K$?
- Which syntactic invariants obstruct abstraction or representation of particular combinators?
- Can duality be defined systematically, with precise translations between systems?
- Can the candidate obstruction and any eventual completeness results be checked in Lean?

## Research status

Parked at intake. The original intuition, tentative definitions and preliminary argument are preserved; no new research, literature review, computational search, or formal verification is authorized or performed. No novelty claim.

## Provenance and limitations

The immediately preceding assistant proposed the reconstruction of Z and the rightmost-leaf argument. The owner then requested this write-up without further research. No claim is made here to have recovered or inspected the original historical discussion; the earlier assistant's reference to a March 22 conversation is not independently verified for this intake. Treat the reconstruction as provisional. Preserve the owner's original equivalence conjecture even if a particular reconstruction is obstructed. The original system, formalization of equivalence, and relationship to known combinator bases remain questions for later authorized work.
