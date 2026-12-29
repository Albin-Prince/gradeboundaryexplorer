**Specification:** OCR A Level Mathematics A H240 — 1.04a–d Binomial expansion.

## 1. Key facts

For positive integer $n$:

$$(a+bx)^n=\sum_{r=0}^{n}\binom nr a^{n-r}(bx)^r,$$

where $\binom nr=\frac{n!}{r!(n-r)!}$, with $0!=1$ and $\binom n0=\binom nn=1$. Pascal's triangle gives the coefficients. For any rational $n$:

$$(a+bx)^n=a^n\left(1+\frac{bx}{a}\right)^n,$$

$$(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\cdots,$$

valid for $|x|<1$ after scaling: $|bx/a|<1$.

## 2. Worked example

Find the coefficient of $x^3$ in $(2-3x)^7$: it is $\binom73 2^4(-3)^3=35\cdot16\cdot(-27)=-15120$.

Find the first three terms of $(1+2x)^{-1/2}$:

$$1+\left(-\frac12\right)(2x)+\frac{(-\frac12)(-\frac32)}{2!}(2x)^2=1-x+\frac32x^2,$$

valid for $|2x|<1$, i.e. $|x|<\frac12$.

## 3. Exam tips

- Write powers of both parts explicitly.
- State the validity range for infinite expansions.
- Use the general term to find a particular coefficient.

## 4. Common mistakes

- Forgetting the power of $a$ in $(a+bx)^n$.
- Using $n!/(r!)$ without $(n-r)!$.
- Omitting the validity condition.
- Losing signs when $b$ or $x$ is negative.

## 5. Specification link

OCR H240, 1.04a–d; sequences and series.
