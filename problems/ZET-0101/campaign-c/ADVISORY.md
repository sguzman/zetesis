# External assessment and design decisions

Owner provided two Gemini assessments (2026-12-10) and explicitly asked to combine them with our proposed next campaign. Summarized here, not treated as proof or authority.

Adopted: matrix Mahler systems and base-k automatic/regular representations; exact symbolic zero tests; certificate-producing compiler with independent Lean checker rather than immediately formalizing the entire implementation; asymmetric digit/additive cascades; controlled hybrid boundary experiments. Also retain our kernel weighting, actual integral evaluation and moment-recursion agenda (C01/C03). We do NOT replace integration research with termination checking.

Qualified claims: arbitrary interleaving of addition and digit shifts is not established Turing-complete by the supplied reasoning. Fixed constant carry propagation is compatible with finite-state arithmetic, though iterated composition may be harder. Even a Turing-complete language can express individual programs with rational or Mahler residuals, so lack of a particular function class cannot be inferred solely from language expressiveness. A negative benchmark should be an explicit counterexample or failure of a specified construction, not a blanket declaration of nonclosure. Exact function identity in finite linear representations is a different question from arbitrary Mahler-function relations or values, and neither guarantees an integral algorithm. Precision-vs-witness concern motivates C01, not a ban on numerical methods. No claim of a publishable phase transition without proof.

Initial source discovery, 2026-12-10 local date (search snippets/abstracts only, not full papers):
- Allouche and Shallit, Automatic Sequences, https://www.cambridge.org/core/books/automatic-sequences/B092437A099192BA22DE4CF638142558 and k-Regular Sequences chapter https://www.cambridge.org/core/books/abs/automatic-sequences/kregular-sequences/474383BEAD7CF7CFFC5C406CDE05D1FF : automatic sequences, finite kernels and regular generalization.
- Adamczewski and Faverjon, Méthode de Mahler, transcendance et relations linéaires: aspects effectifs, https://archive.numdam.org/articles/10.5802/jtnb.1039/ : effective linear relations between values under stated hypotheses.
- Adamczewski and Faverjon, Mahler’s method in several variables and finite automata, https://annals.math.princeton.edu/2026/204-2/p01 : further relevant framework; assess actual hypotheses in C02/C06.
- B report contains one-counter literature and previous Mahler references.
No novelty or external peer-review claim. C02/C06 will compare specific theorem hypotheses rather than cite these as proof of the new model.
