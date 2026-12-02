## Historical motivation

This investigation revisits *The Iterated Romance of Syntax: Capturing the Compositional Dynamics of Polynomials In Syntax*, written on April 16, 2023. The original aim was to obtain iteration formulas for entire function families by studying the symbolic relationships between addition, multiplication, exponentiation and higher operations.

[Read the original manuscript (PDF)](https://github.com/sguzman/articles/blob/c264c26cdfbeb55fbaa230ab47a3875710cee183/data/done/iterated-function-algebra/build/default/default.pdf).

## Mathematical direction

When can an iteration identity be transferred from one family of operations to another?

For an affine map $f(x)=\alpha x+\beta$ and a positive-real monomial $g(x)=\beta x^\alpha$ (with $\beta>0$), the formulas

$$f^{\circ n}(x)=\alpha^n x+\beta\sum_{k=0}^{n-1}\alpha^k$$

and

$$g^{\circ n}(x)=\beta^{\sum_{k=0}^{n-1}\alpha^k}x^{\alpha^n}$$

exhibit the correspondence that inspired the original manuscript. Logarithmic conjugacy explains it in this special case.

## Preliminary limitations

The original quadratic iteration formula has an error: for $f(x)=x^2$, three iterations at $x=2$ yield $256$, not $64$.

The unrestricted rank-shift formula also fails when extended to standard tetration. In one concrete instantiation, the actual second iterate of $h(x)=x^x$ at $2$ is $256$, while the proposed formula gives the height-four power tower of twos, $65536$.

These are elementary preliminary counterexamples, not machine-verified results. They motivate a more restricted future question about the conditions under which transfer is valid. No novelty or open-literature status is claimed.

## Research status

Parked for possible future work. Historical intake complete. No active investigation or formal proof campaign.
