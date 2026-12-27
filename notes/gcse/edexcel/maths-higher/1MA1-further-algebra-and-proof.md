**Specification:** Edexcel GCSE Mathematics 1MA1 · **Tier:** Higher · **Topic:** Further Algebra and Proof · **Spec references:** A4 (Higher-only parts), A6 (Higher-only algebraic proof), A7 (Higher-only inverse and composite functions)

This topic covers the Higher algebra that links expressions, functions and logical argument. You need to prove general statements using algebra and to use function notation accurately.

## 1. Key terms and formulas

- **Identity:** an equation true for all values of the letters, written with $\equiv$. For example, $(x+3)^2 \equiv x^2+6x+9$.
- **Proof:** a logical argument that a statement is true for every possible case.
- **Counterexample:** one example that shows a statement is false.
- **Function:** a rule that maps each input to exactly one output, written $f(x)$.
- **Inverse function:** the function that reverses $f$, written $f^{-1}(x)$.
- **Composite function:** two functions applied in order, such as $fg(x) = f(g(x))$.

Useful algebraic identities:

$$(a+b)^2 = a^2 + 2ab + b^2 \qquad (a-b)^2 = a^2 - 2ab + b^2 \qquad a^2-b^2 = (a-b)(a+b)$$

To find an inverse function, write $y=f(x)$, swap $x$ and $y$, then rearrange for $y$. The domain of $f^{-1}$ is the range of $f$ and the range of $f^{-1}$ is the domain of $f$.

![Function machine for f(x) = 2x + 3 and its inverse](images/edexcel/maths-higher/edexcel-h-further-algebra-and-proof.png)

## 2. Algebra skills you will use

**Higher only:** work with algebraic fractions, expand three or more binomials and factorise $ax^2+bx+c$. For example:

$$(x+2)(x-3)(x+1) = (x^2-x-6)(x+1) = x^3 - 7x - 6$$

Simplify fractions by factorising first:

$$\frac{2x^2+7x+3}{x^2-9} = \frac{(2x+1)(x+3)}{(x-3)(x+3)} = \frac{2x+1}{x-3}$$

Useful for proof is completing the square:

$$x^2 + 6x + 2 = (x+3)^2 - 9 + 2 = (x+3)^2 - 7$$

This shows that $x^2+6x+2$ is always at least $-7$, because a square is never negative.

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

## 5. Worked examples

### Worked example 1 (easy)

$f(x)=2x+3$ and $g(x)=x^2$. Find $fg(4)$ and $gf(4)$.

$$fg(4) = f(g(4)) = f(16) = 2(16)+3 = 35$$

$$gf(4) = g(f(4)) = g(11) = 11^2 = 121$$

The answers are different, so the order of composite functions matters.

### Worked example 2 (exam-style)

Prove algebraically that $(2n+1)^2 - (2n-1)^2$ is always a multiple of 8.

Expand each square:

$$(2n+1)^2 = 4n^2 + 4n + 1$$

$$(2n-1)^2 = 4n^2 - 4n + 1$$

Subtract:

$$(4n^2+4n+1) - (4n^2-4n+1) = 8n = 8 \times n$$

Since $n$ is an integer, the result is a multiple of 8. This is a general proof, not just a check with numbers.

## 6. Exam tips

- In a proof, define your variable at the start: "Let the integer be $n$".
- Never prove a general statement by testing only a few values; use algebra for every case.
- For inverse functions, write $f^{-1}(x)=$ at the end, not $y=$.
- Remember that $fg(x)$ means $f(g(x))$, so substitute the whole of $g(x)$ into $f$.
- To show an identity, simplify one side until it matches the other; do not treat $\equiv$ like an equation to solve.

## 7. Common mistakes

- Writing $f^{-1}(x) = \frac{1}{f(x)}$. The inverse function reverses the operations; the reciprocal is a different idea.
- Thinking $fg(x) = gf(x)$. Composite functions are not usually commutative.
- Using $2n$ for an odd number. $2n$ is even; use $2n+1$.
- Proving with one example only, such as "it works for $n=3$".
- Cancelling individual terms in an algebraic fraction instead of factorising first.
- Forgetting to change the sign of every term when subtracting a bracket in a proof.

## 8. Higher tier notes

**Higher only:** algebraic proof, inverse and composite functions in function notation, algebraic fractions, products of three or more binomials, and factorising $ax^2+bx+c$. Foundation tier does not assess formal algebraic proof, inverse or composite functions, or these harder algebraic fractions.

## 9. Spec references

- **A4:** simplify, expand and factorise expressions, including Higher-only algebraic fractions, products of three or more binomials and factorising $ax^2+bx+c$.
- **A6:** know the difference between an equation and an identity; Higher-only construction of algebraic arguments and proofs.
- **A7:** understand functions as input–output rules; Higher-only inverse and composite functions using formal function notation.
- **A1–A3, A5:** previous notation, substitution, vocabulary and rearranging skills used throughout.
