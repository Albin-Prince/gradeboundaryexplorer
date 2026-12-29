**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.4 D: Further algebra and functions (D5–D7).

## 1. Maclaurin series

If a function has derivatives at $0$, its Maclaurin series is
$$f(x)=f(0)+xf'(0)+\frac{x^2}{2!}f''(0)+\cdots+\frac{x^n}{n!}f^{(n)}(0)+\cdots.$$
Substitute $ax$, products and compositions to build series efficiently instead of differentiating repeatedly. The general term can be found from the pattern of coefficients.

## 2. Standard series and validity

Know these expansions and where they converge:
$$e^x=\sum_{n=0}^\infty\frac{x^n}{n!}\ (\text{all }x),\qquad \ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\cdots\ (-1<x\le1),$$
$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots,\qquad \cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots\ (\text{all }x),$$
$$(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\cdots\quad(|x|<1\text{ for non-integer }n).$$

## 3. Limits

Use series expansions for indeterminate forms. For example, $\lim_{x\to0}\frac{\sin x-x}{x^3}=\lim_{x\to0}\frac{-x^3/6+\cdots}{x^3}=-\frac16$. L'Hôpital's rule applies to $\frac00$ or $\frac\infty\infty$: differentiate numerator and denominator separately, and repeat only while the indeterminate form persists. Check the conditions before applying it.

## 4. Worked example

Find the first three non-zero terms of $e^x\cos x$. Use $e^x=1+x+\frac{x^2}2+\cdots$ and $\cos x=1-\frac{x^2}2+\cdots$: multiplying and collecting gives $1+x+0x^2-\frac{x^3}{3}+\cdots$.

## 5. Exam tips and common mistakes

- Expand about $0$ for Maclaurin; for limits, match orders to cancel the leading terms.
- State the range of validity when asked; do not assume a series converges everywhere.
- Do not apply l'Hôpital's rule to a form that is not indeterminate.
- Common mistakes: wrong factorial denominators and dropping the alternating sign in $\ln(1+x)$ or $\cos x$.
