**Specification:** AQA A-Level Mathematics 7357 — 3.2–3.11 Pure mathematics, H1.

## Specification point

Specification content: The Fundamental Theorem of Calculus. The specification links this point to: Integration as antidifferentiation; Definite integrals and areas.

## Key facts and method

Integration reverses differentiation. If $F'(x)=f(x)$, then $F$ is an **antiderivative** of $f$, and
$$
\int f(x)\,dx=F(x)+c.
$$

The Fundamental Theorem connects the two processes: for a continuous $f$ on $[a,b]$ with antiderivative $F$,
$$
\int_a^b f(x)\,dx=F(b)-F(a).
$$

Divide $[a,b]$ into $n$ strips of width $h=\frac{b-a}{n}$ with heights $f(x_i)$. The sum of the strip areas $\sum f(x_i)h$ approaches the exact integral as $h\to0$ and $n\to\infty$:
$$
\lim_{n\to\infty}\sum_{i=1}^n f(x_i)\,\frac{b-a}{n}=\int_a^b f(x)\,dx.
$$

## Worked example

**Worked example.** Evaluate $\int_0^2(3x^2+4x)\,dx$.
$$
\left[x^3+2x^2\right]_0^2=(8+8)-0=16.
$$

## Exam tip and common mistake

**Exam tip:** Areas are positive; integrate across each sign change separately.

**Common mistake:** Do not forget $+c$ for indefinite integrals, or the constant factor $\frac1k$.

## Specification link

[Official AQA 7357 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content) — confirm the current version and your exam series.
