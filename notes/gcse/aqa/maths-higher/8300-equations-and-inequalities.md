**Specification:** AQA GCSE Mathematics 8300 (Higher tier) · **Topic:** Equations and Inequalities · **Spec references:** A17–A22

This topic covers solving linear equations, quadratic equations, simultaneous equations and inequalities. You also need to form equations from word problems and use iteration to find approximate solutions. Always check that your final answers satisfy the original equation or inequality.

## 1. Key terms and formulas

- **Solution:** a value that makes an equation true.
- **Root:** a solution of an equation where the expression equals zero.
- **Quadratic equation:** an equation with a term in $x^2$, usually rearranged to $ax^2+bx+c=0$.
- **Simultaneous equations:** two or more equations that must be solved together.
- **Inequality:** a statement using $\lt $, $\gt $, $\le$ or $\ge$.
- **Iteration:** a repeated process that produces better approximations to a solution.

Quadratic formula:

$$x = \frac{-b \pm \sqrt{b^2-4ac}}{2a}$$

For an inequality, multiplying or dividing by a negative number reverses the inequality sign.

## 2. Linear equations

To solve a linear equation:

1. Expand any brackets.
2. Collect the variable terms on one side and the numbers on the other.
3. Divide by the coefficient of the variable.
4. Check the answer by substitution.

Example: solve $5(x-2)=3x+8$.

$$5x-10=3x+8 \implies 2x=18 \implies x=9$$

If an equation has fractions, multiply every term by the common denominator.

**Forming equations (A21):** let a letter represent the unknown, write an equation from the information, solve it, then answer the question in context. For example, three consecutive integers have a sum of 63: $n+(n+1)+(n+2)=63$, so $3n+3=63$ and $n=20$. The integers are 20, 21 and 22.

## 3. Quadratic equations

Rearrange to $ax^2+bx+c=0$ first.

**Factorising:** if the product of two factors is zero, at least one factor is zero. For example,

$$x^2-5x-14=0 \implies (x-7)(x+2)=0 \implies x=7 \text{ or } x=-2$$

**Quadratic formula:** use when factorising is difficult or the question asks for decimal answers. For $2x^2-5x-3=0$, $a=2$, $b=-5$, $c=-3$:

$$x=\frac{5 \pm \sqrt{(-5)^2-4(2)(-3)}}{2(2)} = \frac{5 \pm \sqrt{25+24}}{4} = \frac{5 \pm 7}{4}$$

So $x=3$ or $x=-\frac{1}{2}$.

**Completing the square:** another exact method. For $x^2+6x-1=0$:

$$(x+3)^2-10=0 \implies (x+3)^2=10 \implies x=-3 \pm \sqrt{10}$$

**Graphical solutions:** the solutions of $f(x)=g(x)$ are the $x$-coordinates where the two graphs meet. For $x^2-4=0$, the graph of $y=x^2-4$ crosses the $x$-axis at $x=-2$ and $x=2$.

## 4. Simultaneous equations

**Linear and linear:** use elimination or substitution.

Eliminate by making the coefficients of one variable equal. For example:

$$3x+2y=16 \qquad 5x-2y=8$$

Add the equations: $8x=24$, so $x=3$. Substitute into $3x+2y=16$: $9+2y=16$, so $y=3.5$. Check in the second equation: $15-7=8$. The solution is $(3,3.5)$.

**One linear and one quadratic (Higher only):** rearrange the linear equation to make one variable the subject, substitute into the quadratic, solve, then find the matching values of the other variable. There may be two pairs of solutions, one pair or no real solutions.

## 5. Inequalities

Solve linear inequalities like equations, but reverse the sign if you multiply or divide by a negative number.

Example: solve $3-2x \ge 11$.

$$-2x \ge 8 \implies x \le -4$$

On a number line, use a closed circle for $\le$ or $\ge$ and an open circle for $\lt $ or $\gt $.

**Higher only:** quadratic inequalities can be solved from a sketch. Solve the related quadratic equation to find the roots, then decide whether the solution is between the roots or outside them.

For $x^2+3x-10 \lt  0$: $(x+5)(x-2)\lt 0$, so the roots are $-5$ and $2$. The parabola $y=(x+5)(x-2)$ opens upwards, so it is below the $x$-axis between the roots:

$$-5 \lt  x \lt  2$$

For $x^2+3x-10 \ge 0$, the solution is $x \le -5$ or $x \ge 2$.

Represent solutions using **set notation**, for example $\{x: -5 \lt  x \lt  2\}$. On a graph, use a dashed line for a strict inequality ($\lt $ or $\gt $) and a solid line for an inclusive inequality ($\le$ or $\ge$).

![Sketch of the parabola y = (x + 5)(x - 2) with the region below the x-axis shaded between the roots](images/aqa/maths-higher/aqa-h-quadratic-inequality.png)

## 6. Iteration (Higher only)

Iteration finds approximate solutions using a rearrangement in the form $x_{n+1}=F(x_n)$.

For example, to solve $x^3+x-5=0$ using $x_{n+1}=\sqrt[3]{5-x_n}$ with $x_0=1$:

$$x_1 = \sqrt[3]{4} \approx 1.5874 \qquad x_2 = \sqrt[3]{5-1.5874} \approx 1.5055$$

$$x_3 = \sqrt[3]{5-1.5055} \approx 1.5175$$

The values are settling near $1.516$, so the root is about $1.52$ to 2 decimal places. A change of sign in $f(x)$ between two values shows that a root lies between them.

## Worked examples

### Worked example 1 (easy)

Solve $4(x-3) = 2x+10$.

Expand the bracket:

$$4x-12=2x+10$$

Subtract $2x$ from both sides and add 12:

$$2x=22 \implies x=11$$

Check: left side $=4(8)=32$; right side $=22+10=32$.

### Worked example 2 (exam-style)

Solve the simultaneous equations

$$y=x+1 \qquad x^2+y^2=25$$

Substitute $y=x+1$ into the quadratic equation:

$$x^2+(x+1)^2=25 \implies x^2+x^2+2x+1=25$$

$$2x^2+2x-24=0 \implies x^2+x-12=0 \implies (x+4)(x-3)=0$$

So $x=-4$ or $x=3$. Use $y=x+1$ to find the $y$-values:

- When $x=-4$, $y=-3$.
- When $x=3$, $y=4$.

The solutions are $(-4,-3)$ and $(3,4)$.

## Exam tips

- For a quadratic equation, always rearrange to $=0$ before factorising or using the formula.
- If the question says "give your answers to 2 decimal places", use the quadratic formula and keep full accuracy in intermediate steps.
- With simultaneous equations, write your final answer as coordinate pairs, for example $(3,4)$.
- For inequalities, check your answer by testing a number from the solution set.
- If you multiply or divide an inequality by a negative number, reverse the sign immediately.
- In iteration questions, copy the formula carefully and show at least three iterations.

## Common mistakes

- Forgetting to set a quadratic equal to zero before factorising.
- Using $a=1$ in the quadratic formula when the coefficient of $x^2$ is not 1.
- Dividing only one term of an equation by a number instead of every term.
- Losing one of the two solutions when solving a quadratic or a linear-quadratic pair of simultaneous equations.
- Writing a quadratic inequality as two separate values, such as "$x \lt  2$ or $x \gt  -5$", when the answer should be between the roots.
- Using a closed circle on a number line for a strict inequality.
- Rounding too early in iteration and getting the wrong final decimal place.

## Higher tier notes

Higher tier includes **linear inequalities in two variables and quadratic inequalities**, **set notation and graphical representation of inequalities**, **simultaneous equations with one linear and one quadratic equation**, and **numerical solutions using iteration**. Foundation students only need to solve linear equations, quadratics by factorising, linear simultaneous equations and linear inequalities in one variable. All content is assessed on Higher papers.

## Spec references

- **A17:** solve linear equations in one unknown, including unknowns on both sides, and find approximate solutions using a graph.
- **A18:** solve quadratic equations by factorising, completing the square or the quadratic formula (Higher only for completing the square and formula).
- **A19:** simultaneous equations (linear/linear; linear/quadratic Higher only).
- **A20:** approximate numerical solutions using iteration (Higher only).
- **A21:** form and solve equations and simultaneous equations from situations, including geometry problems.
- **A22:** linear inequalities in one or two variables and quadratic inequalities; represent solutions on a number line, using set notation and on a graph (Higher only).
