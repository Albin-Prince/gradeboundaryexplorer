**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 4 Sequences and series (4.1–4.3)

## 1. Binomial expansion

For a positive integer $n$, the binomial theorem gives

$$(a+b)^n=\sum_{r=0}^{n}\binom{n}{r}a^{n-r}b^r,$$

where $\binom{n}{r}=\frac{n!}{r!(n-r)!}$ and $n!$ is the product of all positive integers up to $n$. For $(1+x)^n$:

$$(1+x)^n=1+nx+\frac{n(n-1)}{2!}x^2+\dots+x^n.$$

For $(a+bx)^n$, take care with powers of $a$, $b$ and $x$. For example, the coefficient of $x^3$ in $(2+3x)^5$ is $\binom{5}{3}2^2 3^3=10\cdot4\cdot27=1080$.

## 2. Sequences

A sequence is an ordered list of numbers. You should work with sequences given by a formula for the $n$th term, such as $u_n=3n-2$, and recurrence relations such as $u_{n+1}=2u_n+1$ with a starting value. To find a term from a recurrence, substitute repeatedly.

Sigma notation writes a sum compactly:

$$\sum_{r=1}^{n}u_r=u_1+u_2+\dots+u_n.$$

You should be able to expand and evaluate short sums, and know that $\sum_{r=1}^{n}r=\frac{n(n+1)}{2}$ and $\sum_{r=1}^{n}r^2=\frac{n(n+1)(2n+1)}{6}$.

## 3. Worked example

Evaluate $\sum_{r=1}^{4}(2r+1)$:

$$\sum_{r=1}^{4}(2r+1)=3+5+7+9=24.$$

Using the formula, $2\sum r+\sum 1=2\cdot10+4=24$.

For a sequence defined by $u_1=2$, $u_{n+1}=3u_n-1$: $u_2=5$, $u_3=14$, $u_4=41$.

## 4. Exam tips

- Write the general term clearly before summing.
- Check the number of terms in a binomial expansion: the $x^r$ term is $\binom{n}{r}a^{n-r}b^r x^r$.
- For recurrence relations, show each substitution; do not guess a pattern without evidence.
- In sigma notation, check the lower and upper limits.

## 5. Common mistakes

- Writing $\binom{n}{r}$ as $\frac{n!}{r!}$ without $(n-r)!$.
- Forgetting the power of $a$ in $(a+bx)^n$.
- Summing from $r=0$ when the question says $r=1$.
- Assuming a sequence is arithmetic or geometric without checking a common difference or ratio.
