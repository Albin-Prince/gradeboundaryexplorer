**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Further Algebra and Proof · **Spec references:** 6.01a, 6.01f, 6.01g, 6.02c, 6.03b, 6.05a

This Higher-tier topic brings together algebraic fractions, completing the square, functions and algebraic proof. These are the tools that turn long expressions into short ones and let you prove a result for every value, not just one example.

## Key terms and formulas

- **Algebraic fraction:** a fraction containing letters in the numerator, denominator or both.
- **Completing the square:** rewriting $x^2+bx+c$ in the form $(x+p)^2+q$. The turning point of the graph is $(-p, q)$.
- **Quadratic formula:** the solutions of $ax^2+bx+c=0$ are $x = \dfrac{-b \pm \sqrt{b^2-4ac}}{2a}$.
- **Discriminant:** $b^2-4ac$. It tells you how many real roots a quadratic equation has.
- **Function:** a rule that maps each input to exactly one output, written $f(x)$.
- **Composite function:** $fg(x)$ means $f(g(x))$: apply $g$ first, then $f$.
- **Inverse function:** $f^{-1}(x)$ undoes $f$. To find it, write $y=f(x)$, swap $x$ and $y$, then rearrange for $y$.
- **Proof:** a logical argument that uses algebra and known facts to show a statement is true for all cases.

## Algebraic fractions (Higher only)

**Higher only:** simplify an algebraic fraction by factorising the numerator and denominator, then cancelling common factors:

$$\frac{x^2-9}{x^2+x-12} = \frac{(x-3)(x+3)}{(x+4)(x-3)} = \frac{x+3}{x+4}, \qquad x \neq 3$$

To add or subtract algebraic fractions, use a common denominator:

$$\frac{1}{x} + \frac{2}{x+3} = \frac{x+3+2x}{x(x+3)} = \frac{3x+3}{x(x+3)} = \frac{3(x+1)}{x(x+3)}$$

To multiply, cancel common factors before multiplying. To divide, multiply by the reciprocal. Remember to state any value of $x$ that makes a denominator zero.

## Completing the square

Completing the square rewrites a quadratic using a squared bracket. For $x^2+bx+c$:

$$x^2+bx+c = \left(x+\frac{b}{2}\right)^2 - \left(\frac{b}{2}\right)^2 + c$$

For example:

$$x^2+6x+2 = (x+3)^2 - 9 + 2 = (x+3)^2 - 7$$

The squared bracket is always at least zero, so the minimum value is $-7$, and this happens when $x=-3$. The turning point of $y=(x+3)^2-7$ is $(-3,-7)$.

If the coefficient of $x^2$ is not 1, take it out first:

$$2x^2-8x+5 = 2(x^2-4x)+5 = 2\bigl((x-2)^2-4\bigr)+5 = 2(x-2)^2-3$$

The minimum value is $-3$ when $x=2$. Completing the square also solves equations. If $(x+3)^2-7=0$, then $(x+3)^2=7$, so $x = -3 \pm \sqrt{7}$.

![Graph of y = (x - 2)^2 - 1, showing the turning point and line of symmetry](images/ocr/maths-higher/ocr-h-completing-square.png)

## The quadratic formula and the discriminant

Use the quadratic formula when a quadratic does not factorise easily. First rearrange to $ax^2+bx+c=0$, then substitute $a$, $b$ and $c$ carefully.

The discriminant $b^2-4ac$ tells you about the roots:

- If $b^2-4ac \gt  0$, there are two distinct real roots.
- If $b^2-4ac = 0$, there is one repeated root.
- If $b^2-4ac \lt  0$, there are no real roots.

This is useful for questions that ask for the number of intersections between a line and a curve or the number of solutions of an equation.

## Functions (Higher only)

**Higher only:** function notation is used to describe inputs and outputs.

- For $f(x)=3x-2$, $f(4)=3(4)-2=10$. The input is 4 and the output is 10.
- $f^{-1}(x)$ reverses the rule. Write $y=3x-2$, so $x=\dfrac{y+2}{3}$. Swap $x$ and $y$: $f^{-1}(x)=\dfrac{x+2}{3}$. Check: $f^{-1}(10)=4$.
- For composite functions, work from the inside out. If $f(x)=2x+5$ and $g(x)=x^2-1$, then $fg(3)=f(g(3))=f(8)=21$. In general, $fg(x)=2(x^2-1)+5=2x^2+3$, while $gf(x)=(2x+5)^2-1=4x^2+20x+24$. Notice that $fg(x)$ and $gf(x)$ are usually different.

## Algebraic proof (Higher only)

**Higher only:** use algebra to represent general cases. Let $n$ be an integer. Then:

- consecutive integers are $n$, $n+1$, $n+2$;
- consecutive even numbers are $2n$, $2n+2$;
- consecutive odd numbers are $2n+1$, $2n+3$.

To prove a statement, simplify the algebra and show the required form. For example, the sum of three consecutive integers is:

$$n+(n+1)+(n+2) = 3n+3 = 3(n+1)$$

This is always a multiple of 3. To prove a statement is false, one counterexample is enough. To show two expressions are always equal, form an identity by expanding both sides and showing they are the same.

## Worked examples

### Worked example 1 (easy)

Solve $x^2+8x+3=0$ by completing the square.

Complete the square for $x^2+8x$:

$$x^2+8x+3 = (x+4)^2 - 16 + 3 = (x+4)^2 - 13$$

Set the expression equal to zero:

$$(x+4)^2 = 13$$

Take the square root of both sides, remembering the $\pm$ sign:

$$x+4 = \pm\sqrt{13} \Rightarrow x = -4 \pm \sqrt{13}$$

So $x \approx -0.39$ or $x \approx -7.61$ to 2 decimal places.

### Worked example 2 (exam-style)

The functions are $f(x)=2x+5$ and $g(x)=x^2-1$. Find $fg(3)$, $gf(x)$ and $f^{-1}(x)$.

Work from the inside out for the composite function:

$$g(3) = 3^2-1 = 8$$

$$fg(3) = f(8) = 2(8)+5 = 21$$

For $gf(x)$, substitute $f(x)$ into $g$:

$$gf(x) = g(2x+5) = (2x+5)^2 - 1 = 4x^2 + 20x + 25 - 1 = 4x^2 + 20x + 24$$

For the inverse function, write $y=2x+5$, rearrange to $x=\dfrac{y-5}{2}$, then swap $x$ and $y$:

$$f^{-1}(x) = \frac{x-5}{2}$$

Check: $f^{-1}(21)=8$ and $fg(3)=21$.

## Exam tips

- When simplifying an algebraic fraction, factorise fully before cancelling. Cancel factors, not individual terms.
- If a quadratic asks for the turning point or minimum value, completing the square is usually fastest.
- In function questions, note whether the question asks for $fg(x)$ or $gf(x)$. They are not the same.
- In proof questions, start with "Let $n$ be an integer…" and finish with a sentence explaining what the algebra shows.
- Check a completing-the-square answer by expanding back to the original expression.

## Common mistakes

- Cancelling terms instead of factors, for example writing $\dfrac{x^2+4}{x+2}=x+2$. This is wrong.
- Forgetting the $\pm$ when taking a square root after completing the square.
- Writing the turning point of $y=(x+3)^2+5$ as $(3,5)$ instead of $(-3,5)$. The sign inside the bracket is reversed in the x-coordinate of the turning point.
- Mixing up $fg(x)$ and $gf(x)$ in composite functions.
- Treating $f^{-1}(x)$ as $\dfrac{1}{f(x)}$. The inverse function reverses the rule.
- Using a single example to "prove" a statement about all numbers. A proof needs general algebra.
- Forgetting to state restrictions on $x$ when cancelling a denominator.

## Higher tier notes

- **Higher only:** algebraic fractions, including simplifying, adding, subtracting, multiplying and dividing (6.01g).
- **Higher only:** completing the square, including when the coefficient of $x^2$ is not 1 (6.01f).
- **Higher only:** function notation, composite functions and inverse functions (6.05a).
- **Higher only:** algebraic proof using consecutive numbers, odd/even numbers and expansion (6.01a).
- Higher tier also uses the quadratic formula and discriminant to solve quadratics and determine the number of real roots.

## Spec references

- 6.01a Algebraic proofs and terms
- 6.01f Completing the square
- 6.01g Algebraic fractions (Higher only)
- 6.02c Rearranging formulae (Higher only)
- 6.03b Quadratic equations, including the quadratic formula
- 6.05a Functions: composite and inverse functions (Higher only)
