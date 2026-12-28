**Specification:** AQA A-Level Mathematics 7357 — 3.5 D: Sequences and series, D1–D3 (binomial expansion, sequences and sigma notation).

## 1. Binomial expansion

For a positive integer $n$,

$$
(a+bx)^n=\sum_{r=0}^{n}\binom{n}{r}a^{n-r}(bx)^r,
$$

where $\binom{n}{r}={}^nC_r=\dfrac{n!}{r!(n-r)!}$. The coefficients can be read from Pascal's triangle; the term in $x^r$ is $\binom{n}{r}a^{n-r}b^r x^r$. Use the general term to find a particular coefficient.

For any rational $n$ (including negative and fractional values),

$$
(a+bx)^n=a^n+n a^{n-1}(bx)+\frac{n(n-1)}{2!}a^{n-2}(bx)^2+\cdots
$$

This expansion is infinite and is valid only when $\left|\dfrac{bx}{a}\right|<1$. When $a=1$, the condition is $|bx|<1$; for $n$ a positive integer the series terminates and the condition is not needed.

**Worked example.** Find the first three terms of $(1+2x)^{-1/2}$.

$$
1+\left(-\frac12\right)(2x)+\frac{(-\frac12)(-\frac32)}{2!}(2x)^2
=1-x+\frac32x^2+\cdots,\qquad |2x|<1.
$$

## 2. Sequences

A sequence is an ordered list of terms. It can be defined by a formula for the $n$th term, such as $u_n=3n-2$, or by a recurrence relation such as $u_{n+1}=2u_n+1$ with a starting value. To generate terms, apply the rule repeatedly.

A sequence is **increasing** if $u_{n+1}\ge u_n$ for every $n$, **decreasing** if $u_{n+1}\le u_n$, and **periodic** if the terms repeat after a fixed period. Check whether a recurrence settles to a limit or cycles by calculating several terms and looking for a pattern.

## 3. Sigma notation

The symbol $\sum$ means "sum of". For example,

$$
\sum_{r=1}^{4}(2r+1)=3+5+7+9=24.
$$

The lower limit is the starting value of the index and the upper limit is the final value. Use the standard results $\sum_{r=1}^n 1=n$, $\sum_{r=1}^n r=\frac12n(n+1)$ and $\sum_{r=1}^n r^2=\frac16n(n+1)(2n+1)$ when needed.

## 4. Exam tips and common mistakes

- For binomial expansions, write the powers of $a$ and $bx$ separately to avoid mistakes.
- Remember the validity condition for infinite binomial expansions.
- Check the number of terms for a positive integer power: there are $n+1$ terms.
- In sigma notation, check the starting index before summing.
- Do not confuse a sequence (a list) with a series (a sum).
