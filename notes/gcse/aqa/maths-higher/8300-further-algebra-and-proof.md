**Specification:** AQA GCSE Mathematics 8300 (Higher tier) · **Topic:** Further Algebra and Proof · **Spec references:** A6, A7, A11, A18

This topic brings together Higher-tier algebra skills: algebraic proof, function notation, composite and inverse functions, completing the square, and using completing the square to find turning points and solve quadratic equations. These ideas connect algebra with graphs and with reasoning questions.

## 1. Key terms and formulas

- **Proof:** a logical argument that a statement is true for all possible cases.
- **Consecutive integers:** integers that follow each other, such as $n$, $n+1$, $n+2$.
- **Function:** a rule that takes an input and gives exactly one output, written $f(x)$.
- **Inverse function:** the function that reverses the effect of the original function, written $f^{-1}(x)$.
- **Composite function:** a function formed by applying one function after another, written $fg(x)$ or $f(g(x))$.
- **Completing the square:** writing a quadratic in the form $(x+p)^2+q$.

Completing the square:

$$x^2+bx+c = \left(x+\frac{b}{2}\right)^2 + c - \left(\frac{b}{2}\right)^2$$

The graph of $y=(x+p)^2+q$ has a turning point at $(-p,q)$.

## 2. Algebraic proof

Use letters to represent general numbers, then use algebra to show the result is always true. Show every step and state a conclusion.

Useful representations:

- an even number: $2n$;
- an odd number: $2n+1$;
- consecutive integers: $n$, $n+1$, $n+2$;
- a multiple of 5: $5n$.

Example: prove that the sum of three consecutive integers is always a multiple of 3.

$$n + (n+1) + (n+2) = 3n + 3 = 3(n+1)$$

Since $n+1$ is an integer, the sum is $3 \times \text{integer}$, so it is a multiple of 3.

For statements involving odd and even numbers, prove both directions when the question says "if and only if". For example, to show that $n^2+n$ is always even, factorise:

$$n^2+n = n(n+1)$$

One of $n$ and $n+1$ is even, so their product is always even.

## 3. Completing the square

Take half the coefficient of $x$, write $(x+\text{half})^2$, then subtract the square of that half.

For $x^2+8x+3$:

1. Half of 8 is 4, so start with $(x+4)^2 = x^2+8x+16$.
2. To get $+3$, subtract 13.
3. Therefore $x^2+8x+3 = (x+4)^2-13$.

If the coefficient of $x^2$ is not 1, factorise it out first:

$$2x^2 - 12x + 7 = 2(x^2-6x) + 7 = 2\left[(x-3)^2-9\right] + 7 = 2(x-3)^2 - 11$$

**Turning point:** for $y=(x-3)^2-11$, the minimum point is $(3,-11)$. The minimum value is $-11$ when $x=3$. If the coefficient of the squared term is negative, the turning point is a maximum.

**Solving equations:** set the completed-square form equal to zero:

$$(x+4)^2 - 13 = 0 \implies (x+4)^2 = 13 \implies x = -4 \pm \sqrt{13}$$

**Proving a quadratic is always positive:** write it in completed-square form. For example, $x^2-6x+11 = (x-3)^2+2$. Since $(x-3)^2 \ge 0$, the expression is always at least 2, so it is positive for every real value of $x$.

![Parabola with completed-square form showing the minimum point and the vertical line of symmetry](images/aqa/maths-higher/aqa-h-completing-square.png)

## 4. Function notation

$f(x)$ means "the output of function $f$ when the input is $x$". For example, if $f(x)=3x-2$:

$$f(4) = 3(4)-2 = 10$$

To find the inverse function $f^{-1}(x)$:

1. Write $y = 3x-2$.
2. Swap $x$ and $y$: $x = 3y-2$.
3. Rearrange for $y$: $3y=x+2$, so $y=\frac{x+2}{3}$.
4. Therefore $f^{-1}(x) = \frac{x+2}{3}$.

Check: $f(4)=10$ and $f^{-1}(10)=4$.

**Composite functions:** find $fg(x)$ by applying $g$ first, then $f$. With $f(x)=3x-2$ and $g(x)=x^2$:

$$fg(x) = f(g(x)) = f(x^2) = 3x^2-2$$

$$gf(x) = g(f(x)) = (3x-2)^2$$

In general, $fg(x)$ is not the same as $gf(x)$.

![Function machine diagram with inputs, g, f, output, and the reverse inverse function](images/aqa/maths-higher/aqa-h-function-machine.png)

## Worked examples

### Worked example 1 (easy)

Write $x^2 + 10x + 7$ in the form $(x+p)^2+q$ and state the minimum value of the expression.

Half of 10 is 5:

$$(x+5)^2 = x^2+10x+25$$

To get +7, subtract 18:

$$x^2+10x+7 = (x+5)^2 - 18$$

Since $(x+5)^2 \ge 0$, the minimum value is $-18$ when $x=-5$.

### Worked example 2 (exam-style)

The functions are $f(x)=2x+5$ and $g(x)=x^2-3$. Find $fg(x)$ and $f^{-1}(x)$.

Apply $g$ first, then $f$:

$$fg(x) = f(g(x)) = f(x^2-3) = 2(x^2-3)+5 = 2x^2-1$$

For the inverse, write $y=2x+5$, swap:

$$x = 2y+5 \implies 2y = x-5 \implies y = \frac{x-5}{2}$$

So $f^{-1}(x)=\frac{x-5}{2}$.

### Worked example 3 (exam-style)

Prove that $n^2 - n + 3$ is always positive for every integer $n$.

Complete the square:

$$n^2 - n + 3 = \left(n-\frac{1}{2}\right)^2 - \frac{1}{4} + 3 = \left(n-\frac{1}{2}\right)^2 + \frac{11}{4}$$

Since $\left(n-\frac{1}{2}\right)^2 \ge 0$, the expression is at least $\frac{11}{4}$, which is positive. Therefore $n^2-n+3\gt 0$ for every integer $n$.

## Exam tips

- In proof questions, define your letters first, show every algebraic step, and finish with a sentence explaining why the result proves the statement.
- For "always positive" questions, completing the square is usually the fastest route.
- When finding an inverse function, check it by substituting a value and its image back.
- Remember the order of composite functions: $fg(x)$ means do $g$ first.
- When completing the square, always check your answer by expanding back.

## Common mistakes

- Writing $x^2+6x+5=(x+3)^2+5$ instead of $(x+3)^2-4$.
- Forgetting to subtract the square of the number you added when completing the square.
- Thinking $fg(x)$ and $gf(x)$ are always the same.
- Writing $f^{-1}(x)=\frac{1}{f(x)}$. The inverse function is not the reciprocal.
- Proving a statement only with a few numerical examples. A proof must cover all cases using algebra.
- Forgetting that $n$ must be an integer when concluding a divisibility result.

## Higher tier notes

The **Higher-only** content in this note is algebraic arguments and proofs (A6), function notation with composite and inverse functions (A7), completing the square to find turning points (A11), and solving quadratics by completing the square (A18). Interpreting simple expressions as functions with inputs and outputs is also met at Foundation. Higher tier papers may ask you to combine these skills, for example by using a completed-square form to prove a quadratic has no real roots.

## Spec references

- **A6:** algebraic arguments and proofs (Higher only).
- **A7:** function notation $f(x)$, inverse functions $f^{-1}(x)$ and composite functions $fg(x)$ (Higher only).
- **A11:** turning points of quadratic functions found by completing the square (Higher only).
- **A18:** solving quadratic equations by completing the square (Higher only).
