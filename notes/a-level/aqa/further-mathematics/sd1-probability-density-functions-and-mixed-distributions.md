**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 2 – statistics, SD1.

## Specification point

Specification content: Probability density functions, and mixed distributions. The specification links this point to: Continuous random variables: density and distribution functions; Discrete random variables and expectation.

## Key facts and method

For a continuous random variable $X$, a probability density function $f(x)$ satisfies $f(x)\ge0$ for all $x$ and $\int_{-\infty}^{\infty}f(x)\,dx=1$. Probabilities are areas:
$$P(a<X<b)=\int_a^b f(x)\,dx,$$
and for a continuous variable $P(X=x)=0$. The cumulative distribution function is $F(x)=P(X\le x)=\int_{-\infty}^x f(t)\,dt$, so $f(x)=\frac d{dx}F(x)$ where differentiable.

## Worked example

Let $f(x)=\frac12 x$ for $0\le x\le2$ (and 0 otherwise). Check $\int_0^2\frac x2\,dx=1$. $E(X)=\int_0^2\frac{x^2}{2}dx=\frac43$, $E(X^2)=\int_0^2\frac{x^3}{2}dx=2$, so $\operatorname{Var}(X)=2-\frac{16}{9}=\frac29$. The median satisfies $F(m)=\frac{m^2}{4}=\frac12$, so $m=\sqrt2$.

## Exam tip and common mistake

**Exam tip:** Check $f(x)\ge0$ and total probability 1 before finding constants.

**Common mistake:** For variance use $E(X^2)-(E(X))^2$, not $E(X^2)-E(X)$.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
