**Specification:** AQA A-Level Further Mathematics 7367 — 3.4.4 SD: Continuous random variables (SD1–SD8).

## 1. Probability density functions

For a continuous random variable $X$, a probability density function $f(x)$ satisfies $f(x)\ge0$ for all $x$ and $\int_{-\infty}^{\infty}f(x)\,dx=1$. Probabilities are areas:
$$P(a<X<b)=\int_a^b f(x)\,dx,$$
and for a continuous variable $P(X=x)=0$. The cumulative distribution function is $F(x)=P(X\le x)=\int_{-\infty}^x f(t)\,dt$, so $f(x)=\frac d{dx}F(x)$ where differentiable.

## 2. Mean, variance and quantiles

$$E(X)=\int x f(x)\,dx,\qquad E(X^2)=\int x^2f(x)\,dx,\qquad \operatorname{Var}(X)=E(X^2)-[E(X)]^2.$$
For a function $g$, $E(g(X))=\int g(x)f(x)\,dx$. The median $m$ solves $\int_{-\infty}^m f(x)\,dx=\frac12$ (or $F(m)=\frac12$); the lower quartile solves $F(q)=\frac14$, the upper quartile $F(q)=\frac34$. For a random variable that is partly discrete and partly continuous, treat the discrete point masses separately and use integrals on the continuous intervals.

## 3. Rectangular distribution and independent sums

For $X$ uniform (rectangular) on $[a,b]$, $f(x)=\frac1{b-a}$ on that interval and $0$ otherwise. Then $E(X)=\frac{a+b}{2}$ and $\operatorname{Var}(X)=\frac{(b-a)^2}{12}$. If $X$ and $Y$ are independent (discrete or continuous), then $E(X+Y)=E(X)+E(Y)$ and $\operatorname{Var}(X+Y)=\operatorname{Var}(X)+\operatorname{Var}(Y)$.

## 4. Worked example

Let $f(x)=\frac12 x$ for $0\le x\le2$ (and 0 otherwise). Check $\int_0^2\frac x2\,dx=1$. $E(X)=\int_0^2\frac{x^2}{2}dx=\frac43$, $E(X^2)=\int_0^2\frac{x^3}{2}dx=2$, so $\operatorname{Var}(X)=2-\frac{16}{9}=\frac29$. The median satisfies $F(m)=\frac{m^2}{4}=\frac12$, so $m=\sqrt2$.

## 5. Exam tips and common mistakes

- Check $f(x)\ge0$ and total probability 1 before finding constants.
- Set up limits outside which $f(x)=0$; include the zero contribution implicitly.
- For variance use $E(X^2)-(E(X))^2$, not $E(X^2)-E(X)$.
- Common mistakes: forgetting to square the coefficient $a$ in $\operatorname{Var}(aX+b)$, and integrating the pdf instead of solving $F(m)=\frac12$ for the median.
