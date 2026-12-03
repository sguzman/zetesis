# A-v1 expected exact examples

All inputs are rational and refer to the uniform left rule. I is the known analytic integral for the stated elementary functions. D is the signed local refinement correction. These values are hand-specified expectations, not executed tests or checked theorems.

| ID | f; [a,b]; N,r | Q_N | D | Q_(rN) | I | E_N-D | Supplied L; refined radius |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| V01 | 0; [0,1]; 2,2 | 0 | 0 | 0 | 0 | 0 | 0; 0 |
| V02 | 3; [0,1]; 2,3 | 3 | 0 | 3 | 3 | 0 | 0; 0 |
| V03 | x; [0,1]; 1,2 | 0 | 1/4 | 1/4 | 1/2 | 1/4 | 1; 1/4 |
| V04 | x; [0,1]; 2,2 | 1/4 | 1/8 | 3/8 | 1/2 | 1/8 | 1; 1/8 |
| V05 | -x; [0,1]; 1,2 | 0 | -1/4 | -1/4 | -1/2 | -1/4 | 1; 1/4 |
| V06 | x^2; [0,1]; 1,2 | 0 | 1/8 | 1/8 | 1/3 | 5/24 | 2; 1/2 |
| V07 | x; [2,4]; 2,3 | 5 | 2/3 | 17/3 | 6 | 1/3 | 1; 1/3 |
| V08 | x^2; [2,2]; 1,2 | 0 | 0 | 0 | 0 | 0 | 0; 0 |
| V09 | x(x-1/2); [0,1]; 1,2 | 0 | 0 | 0 | 1/12 | 1/12 | 3/2; 3/8 |
| V10 | x^2; [0,1]; 2,2 | 1/8 | 3/32 | 7/32 | 1/3 | 11/96 | 2; 1/4 |

V09 illustrates agreement of two finite sums despite nonzero error, not failure of a bound using a supplied L. V03 and V04 target sharpness of the Lipschitz left-rule bound on a linear function. V08 treats the zero-length domain as a singleton, so L=0 is valid there.

Additional telescoping expectation V11: f(x)=x on [0,1], N=1, k=3, sequence Q_1=0, Q_2=1/4, Q_4=3/8, Q_8=7/16; D values 1/4, 1/8, 1/16. k=0 has no corrections. A02 should independently evaluate these values and record any fixture error without silently rewriting the expectations.

Expected noncertification witness V12: for S={0,1/2} on [0,1], compare f_0=0 with f_1=x^2(x-1/2)^2. Both vanish at S and f_1 has positive integral; a positive scalar multiple preserves samples while scaling the integral. No numerical integral value required in this fixture. General finite-set witness is a proof target, not inferred from this example.
