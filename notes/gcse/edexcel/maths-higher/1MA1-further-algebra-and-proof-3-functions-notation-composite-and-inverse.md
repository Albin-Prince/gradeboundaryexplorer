**Specification:** Edexcel GCSE Mathematics 1MA1 · **Tier:** Higher · **Topic:** Further Algebra and Proof · **Spec references:** A4 (Higher-only parts), A6 (Higher-only algebraic proof), A7 (Higher-only inverse and composite functions)

## 3. Functions: notation, composite and inverse

A function such as $f(x)=2x+3$ takes an input, multiplies by 2 and adds 3. To evaluate $f(5)$, substitute 5: $f(5)=2(5)+3=13$.

**Composite functions** work from the inside out:

$$fg(x) = f(g(x))$$

The order matters: $fg(x)$ and $gf(x)$ are usually different.

**Inverse functions** undo the original function. To find $f^{-1}(x)$ for $f(x)=2x+3$:

1. Write $y=2x+3$.
2. Swap: $x=2y+3$.
3. Rearrange: $2y=x-3$, so $y=\frac{x-3}{2}$.
4. Write $f^{-1}(x)=\frac{x-3}{2}$.

Check by substituting: $f(4)=11$ and $f^{-1}(11)=4$. Also $f^{-1}f(x)=x$.

## 4. Algebraic proof

**Higher only:** prove a statement using algebra. Start with a general expression, expand or factorise, and finish with a clear statement such as "this is $3 \times \text{integer}$, so it is a multiple of 3".

Use these representations:

- Any integer: $n$.
- Consecutive integers: $n, n+1, n+2$.
- An even number: $2n$.
- An odd number: $2n+1$ or $2n-1$.
- A multiple of $k$: $kn$.

For example, prove the sum of three consecutive integers is a multiple of 3:

$$n+(n+1)+(n+2) = 3n+3 = 3(n+1)$$

Since $n+1$ is an integer, the sum is a multiple of 3. To disprove a statement, one valid counterexample is enough.

## Worked examples — Worked example 1 (easy)

$f(x)=2x+3$ and $g(x)=x^2$. Find $fg(4)$ and $gf(4)$.

$$fg(4) = f(g(4)) = f(16) = 2(16)+3 = 35$$

$$gf(4) = g(f(4)) = g(11) = 11^2 = 121$$

The answers are different, so the order of composite functions matters.

## Worked examples — Worked example 2 (exam-style)

Prove algebraically that $(2n+1)^2 - (2n-1)^2$ is always a multiple of 8.

Expand each square:

$$(2n+1)^2 = 4n^2 + 4n + 1$$

$$(2n-1)^2 = 4n^2 - 4n + 1$$

Subtract:

$$(4n^2+4n+1) - (4n^2-4n+1) = 8n = 8 \times n$$

Since $n$ is an integer, the result is a multiple of 8. This is a general proof, not just a check with numbers.

Specification link: check the current Pearson Edexcel GCSE Mathematics specification (1MA1 Higher) for this topic.
