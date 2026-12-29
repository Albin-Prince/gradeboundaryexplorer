**Specification:** AQA A-Level Mathematics 7357 — 3.2–3.11 Pure mathematics, H3.

## Specification point

Specification content: Definite integrals and areas. The specification links this point to: Definite integrals and areas; Areas; parametric curves and the limit of a sum.

## Key facts and method

Find the intersection points first to determine the limits. Sketch the curves so you know which is above and whether you need to split the region.

Divide $[a,b]$ into $n$ strips of width $h=\frac{b-a}{n}$ with heights $f(x_i)$. The sum of the strip areas $\sum f(x_i)h$ approaches the exact integral as $h\to0$ and $n\to\infty$:
$$
\lim_{n\to\infty}\sum_{i=1}^n f(x_i)\,\frac{b-a}{n}=\int_a^b f(x)\,dx.
$$

## Worked example

**Worked example.** Find the area between $y=x^2$ and $y=x$ from $x=0$ to $x=1$. Since $x\ge x^2$ on $[0,1]$,
$$
A=\int_0^1(x-x^2)\,dx=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1=\frac12-\frac13=\frac16.
$$

## Exam tip and common mistake

**Exam tip:** Areas are positive; integrate across each sign change separately.

**Common mistake:** Do not forget $+c$ for indefinite integrals, or the constant factor $\frac1k$.

## Specification link

[Official AQA 7357 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content) — confirm the current version and your exam series.
