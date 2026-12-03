## Motivation and proposed question

The standard SKI combinatory basis motivates a possible dual system obtained by reversing which argument is retained by a projection and which argument is duplicated by a distribution rule. Does such a transformation preserve combinatory completeness, and if not, what distinguishes complete alternative bases from incomplete ones?

## Broader thesis: combinators as primitives of application

The owner's clarification on 2026-12-03 shifts the emphasis from a single alternative basis to a general intuition about the operations available in combinatory systems. Combinators provide ways to process application expressions. A primitive's particular choice of argument role need not be the only conceivable choice: if $K$ selects the first input, consider a corresponding primitive $L$ that selects the second; if $S$ distributes an argument across functions, consider a corresponding operation $Z$ that distributes a function across arguments.

The central question is whether such role-reversed operations can support alternative systems with comparable expressive power, and whether a systematic notion of duality could explain which transformations preserve completeness. The tentative I/L/Z basis is an illustrative instance, not the entire thesis. The earlier obstruction for that instance must not be mistaken for a refutation of the broader research direction.

The terms "process," "execute," "distribute," "dual," and "equivalent" express the owner's intuition here. Their precise mathematical meanings, including what structure a duality would preserve and whether equivalence means definability, abstraction completeness or some other translation, are deliberately left for future authorized research. No theorem that all combinators have such duals, or that dual bases must be complete, is asserted.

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
