**Specification:** AQA A-Level Mathematics 7357 — 3.2–3.11 Pure mathematics, H6.

## Specification point

Specification content: Integrating with partial fractions. The specification links this point to: Integrating rational functions.

## Key facts and method

Substitution reverses the chain rule. Choose $u$ so that $\frac{du}{dx}$ appears in the integrand, then replace every $x$-term and $dx$:
$$
\int f(g(x))g'(x)\,dx=\int f(u)\,du.
$$

If the integrand is a rational function with a linear factor in the denominator, split it into partial fractions and integrate each term using $\int\frac{1}{ax+b}\,dx=\frac1a\ln|ax+b|+c$.

## Worked example

**Worked example.** Find $\int x e^{2x}\,dx$. Let $u=x$ and $\frac{dv}{dx}=e^{2x}$, so $\frac{du}{dx}=1$ and $v=\frac12e^{2x}$:
$$
\int xe^{2x}\,dx=\frac12xe^{2x}-\int\frac12e^{2x}\,dx
=\frac12xe^{2x}-\frac14e^{2x}+c.
$$

## Exam tip and common mistake

**Exam tip:** For integration by parts, label $u$ and $v$ clearly and keep the minus sign in the formula.

**Common mistake:** Choosing $u$ so that the new integral is harder.

## Specification link

[Official AQA 7357 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content) — confirm the current version and your exam series.
