**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.4 D: Further algebra and functions (D1–D4).

## 1. Roots and coefficients

For a polynomial $a_nx^n+\cdots+a_0=0$ with roots $\alpha_1,\ldots,\alpha_n$, Vieta's formulae link elementary symmetric sums to coefficients. For a cubic $x^3+px^2+qx+r=0$:
$$\sum\alpha=-p,\qquad \sum\alpha\beta=q,\qquad \alpha\beta\gamma=-r.$$
For a quartic $x^4+px^3+qx^2+rx+s=0$, add $\sum\alpha\beta\gamma=-r$ and $\alpha\beta\gamma\delta=s$. For general leading coefficient $a$, divide by $a$ first.

## 2. Linear transformations of roots

If a new variable $w$ is related to old roots by $w=k\alpha+c$, write $\alpha=(w-c)/k$ and substitute into the original polynomial. For reciprocals, substitute $x=1/w$ and clear denominators. For squares, use $w=\alpha^2$ with $\alpha=\pm\sqrt w$, or derive symmetric sums.

## 3. Sums and method of differences

Know
$$\sum_{r=1}^n r=\frac{n(n+1)}2,\quad \sum_{r=1}^n r^2=\frac{n(n+1)(2n+1)}6,\quad \sum_{r=1}^n r^3=\left(\frac{n(n+1)}2\right)^2.$$
For a telescoping series, write each term as $f(r)-f(r+1)$ or $f(r+1)-f(r)$; most terms cancel and only the ends remain. Partial fractions often reveal the difference form, for example $\frac1{r(r+1)}=\frac1r-\frac1{r+1}$.

## 4. Worked example

Given the roots $\alpha,\beta,\gamma$ of $x^3-3x^2+2x-1=0$, find $\sum\alpha^2$. Use $(\sum\alpha)^2=\sum\alpha^2+2\sum\alpha\beta$: $3^2=\sum\alpha^2+2(2)$, so $\sum\alpha^2=5$. Also $\sum_{r=1}^n\frac1{r(r+1)}=1-\frac1{n+1}=\frac{n}{n+1}$.

## 5. Exam tips and common mistakes

- Divide by the leading coefficient before quoting Vieta's formulae.
- Check signs: for a monic cubic, sum of roots is $-p$ and product is $-r$.
- For method of differences, write out the first two and last two terms before cancelling.
- Common mistakes: forgetting the $2$ in $(\sum\alpha)^2$, and not converting roots before substitution.
