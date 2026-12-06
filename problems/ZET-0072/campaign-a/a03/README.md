# A03 exact coefficient engine

Two algorithms: Horner composition and substitution matrix binary exponentiation. Both share exact rational arithmetic and polynomial convolution for matrix construction; their iteration algorithms differ. Ten families, n=0..12, degrees 0..16, 2210 comparisons. Independent historical fixtures and elementary controls. Tan coefficients from y'=1+y^2. Run with Rust 1.85.1: bash run.sh. Cargo direct dependency versions pinned; generated transitive lockfile must be archived from successful CI before A03 closes. No moving-center functions in this package. No claim of verified execution until CI passes.

Verified run: 47692609739, Rust 1.85.1; generated lockfile archived verbatim. Subsequent runs use --locked without regenerating dependency resolution. See ../results/A03.md.
