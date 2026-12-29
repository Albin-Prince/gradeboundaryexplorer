**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 2 – statistics, SD5.

## Specification point

Specification content: Linear functions and functions of a continuous variable. The specification links this point to: Mean; variance and skewness of continuous variables; Discrete random variables and expectation.

## Key facts and method

$$E(X)=\int x f(x)\,dx,\qquad E(X^2)=\int x^2f(x)\,dx,\qquad \operatorname{Var}(X)=E(X^2)-[E(X)]^2.$$
For a function $g$, $E(g(X))=\int g(x)f(x)\,dx$. The median $m$ solves $\int_{-\infty}^m f(x)\,dx=\frac12$ (or $F(m)=\frac12$); the lower quartile solves $F(q)=\frac14$, the upper quartile $F(q)=\frac34$. For a random variable that is partly discrete and partly continuous, treat the discrete point masses separately and use integrals on the continuous intervals.

## Worked example

Let $f(x)=\frac12 x$ for $0\le x\le2$ (and 0 otherwise). Check $\int_0^2\frac x2\,dx=1$. $E(X)=\int_0^2\frac{x^2}{2}dx=\frac43$, $E(X^2)=\int_0^2\frac{x^3}{2}dx=2$, so $\operatorname{Var}(X)=2-\frac{16}{9}=\frac29$. The median satisfies $F(m)=\frac{m^2}{4}=\frac12$, so $m=\sqrt2$.

## Exam tip and common mistake

**Exam tip:** For variance use $E(X^2)-(E(X))^2$, not $E(X^2)-E(X)$.

**Common mistake:** Check $f(x)\ge0$ and total probability 1 before finding constants.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
