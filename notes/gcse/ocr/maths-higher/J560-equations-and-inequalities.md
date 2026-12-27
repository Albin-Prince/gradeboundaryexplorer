**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Equations and Inequalities · **Spec references:** 6.02d, 6.03, 6.04, 7.01c, 7.02a

Equations and inequalities ask you to find unknown values or ranges of values. This topic covers linear equations, quadratic equations, simultaneous equations, inequalities (including quadratic and graphical inequalities) and approximate solutions.

## Key terms and formulas

- **Equation:** a statement that two expressions are equal. The value that makes it true is the **solution** or **root**.
- **Linear equation:** an equation where the highest power of the unknown is 1, such as $3x-5=10$.
- **Quadratic equation:** an equation of the form $ax^2+bx+c=0$.
- **Quadratic formula:** $x = \dfrac{-b \pm \sqrt{b^2-4ac}}{2a}$.
- **Simultaneous equations:** two or more equations that are true at the same time. Their solution is the pair of values that satisfies both.
- **Inequality symbols:** $\lt $ (less than), $\gt $ (greater than), $\le$ (less than or equal to), $\ge$ (greater than or equal to).
- **Equivalent equations:** equations with the same solution set.
- **Set notation:** $\{x: -2 \le x \le 3\}$ means the set of values of $x$ from $-2$ to $3$ inclusive.
- **Iteration:** a repeated rule $x_{n+1} = g(x_n)$ used to approach a solution.

## Linear equations

To solve a linear equation, do the same operation to both sides until the unknown is alone. Expand brackets first and clear fractions by multiplying by the common denominator.

For $\dfrac{x+2}{3} - \dfrac{x-1}{2} = 1$, multiply every term by 6:

$$2(x+2) - 3(x-1) = 6$$

$$2x+4-3x+3=6 \Rightarrow -x+7=6 \Rightarrow x=1$$

Check by substituting $x=1$ back into the original equation: $\dfrac{3}{3} - \dfrac{0}{2} = 1$. Correct.

If the unknown appears on both sides, collect the unknown terms on one side and the numbers on the other. If an equation has no solution, such as $2x+3=2x+7$, the unknown terms cancel and give a false statement ($3=7$).

## Quadratic equations

A quadratic equation can be solved by factorising, completing the square or using the quadratic formula. First rearrange to $ax^2+bx+c=0$.

Factorising works well when the numbers are simple:

$$x^2 - 5x + 6 = 0 \Rightarrow (x-2)(x-3)=0 \Rightarrow x=2 \text{ or } x=3$$

If the quadratic does not factorise, use the formula. For $2x^2-7x-1=0$, $a=2$, $b=-7$ and $c=-1$:

$$x = \frac{-(-7) \pm \sqrt{(-7)^2 - 4(2)(-1)}}{2(2)} = \frac{7 \pm \sqrt{57}}{4}$$

So $x \approx 3.64$ or $x \approx -0.14$ to 2 decimal places. Always check whether a real-life context means one root must be rejected (for example, a negative length).

**Higher only:** completing the square also solves quadratics and gives exact surd answers.

## Simultaneous equations

For two linear simultaneous equations, use elimination or substitution. Eliminate a variable by making its coefficients equal and subtracting or adding the equations. Solve for one variable, then substitute back to find the other.

**Higher only:** one equation may be linear and the other quadratic. Rearrange the linear equation to make one variable the subject, substitute into the quadratic, solve the resulting quadratic, then find the matching values of the other variable. Give the solutions as coordinate pairs. Graphically, the solutions are the points where the line meets the curve.

![Line y = x + 1 and circle x^2 + y^2 = 25 intersecting at (-4, -3) and (3, 4)](images/ocr/maths-higher/ocr-h-simultaneous-graphs.png)

## Inequalities

Solve a linear inequality in the same way as an equation, but **reverse the inequality sign** when you multiply or divide by a negative number.

For $5-2x \gt  1$:

$$-2x \gt  -4 \Rightarrow x \lt  2$$

Show the solution on a number line: an open circle at 2 means 2 is not included, and a solid circle means it is included.

**Higher only:** to solve a quadratic inequality, first find the roots, then sketch the graph. For $x^2-x-6 \le 0$, factorise as $(x-3)(x+2) \le 0$. The parabola opens upwards, so it is below or on the x-axis between the roots:

$$-2 \le x \le 3$$

In set notation this is $\{x: -2 \le x \le 3\}$.

![Number line showing the solution -2 <= x <= 3](images/ocr/maths-higher/ocr-h-quadratic-inequality.png)

**Higher only:** for inequalities in two variables, draw the boundary line. Use a solid line for $\le$ or $\ge$ and a dashed line for $\lt $ or $\gt $. Test a point not on the line to decide which side to shade.

## Approximate solutions: graphs and iteration (Higher only)

**Higher only:** a graph can give approximate solutions. The roots of $f(x)=0$ are the x-intercepts. The solutions of two simultaneous equations are the coordinates of the intersection points. Read values from the graph and give them to a sensible accuracy.

A root lies between $a$ and $b$ if $f(a)$ and $f(b)$ have opposite signs (a sign change). Iteration uses a rule such as $x_{n+1} = \sqrt{x_n+2}$ with a starting value $x_0$. Each new value is substituted into the rule. Continue until the values settle to the required number of decimal places.

## Worked examples

### Worked example 1 (easy)

Solve the inequality $5-2x \gt  1$.

Subtract 5 from both sides:

$$-2x \gt  -4$$

Divide both sides by $-2$. Because you are dividing by a negative number, reverse the inequality sign:

$$x \lt  2$$

The solution is $x \lt  2$: an open circle at 2 on a number line, with an arrow to the left.

### Worked example 2 (exam-style)

Solve the simultaneous equations $y=x+1$ and $x^2+y^2=25$.

Substitute $y=x+1$ into the circle equation:

$$x^2 + (x+1)^2 = 25$$

Expand and simplify:

$$x^2 + x^2 + 2x + 1 = 25 \Rightarrow 2x^2 + 2x - 24 = 0 \Rightarrow x^2 + x - 12 = 0$$

Factorise:

$$(x+4)(x-3) = 0 \Rightarrow x=-4 \text{ or } x=3$$

Find the matching $y$ values using $y=x+1$:

- If $x=-4$, $y=-3$.
- If $x=3$, $y=4$.

The solutions are $(-4,-3)$ and $(3,4)$. These are the two intersection points shown in the graph.

## Exam tips

- If an inequality involves multiplying or dividing by a negative number, reverse the sign and say so in your working.
- For a quadratic inequality, sketch the parabola. It is much safer than trying to remember the sign pattern.
- When solving a quadratic by the formula, write down $a$, $b$ and $c$ with their signs before substituting.
- For simultaneous equations with a quadratic, give both coordinate pairs and check each pair in both original equations.
- If you use iteration, write each iteration to at least one more decimal place than the final answer needs.

## Common mistakes

- Forgetting to reverse the inequality when dividing by a negative number.
- Dividing only some terms by the common denominator when clearing fractions.
- Losing a solution when taking a square root, for example writing $x^2=9 \Rightarrow x=3$ only.
- Substituting $y=x+1$ into the circle equation incorrectly, or forgetting to find the corresponding $y$ values.
- Writing a quadratic inequality as $x \le -2$ or $x \ge 3$ instead of $-2 \le x \le 3$ when the parabola is below the axis between the roots.
- Drawing a solid boundary line for a strict inequality such as $y\lt 2x+1$.

## Higher tier notes

- **Higher only:** quadratic inequalities in one variable and solutions in set notation (6.04a).
- **Higher only:** linear inequalities in two variables, with the solution set shown on a graph using solid or dashed boundary lines (6.04b).
- **Higher only:** simultaneous equations where one equation is quadratic, including the graphical interpretation (6.03c–d).
- **Higher only:** approximate solutions using iteration and sign-change methods (6.03e).
- Both tiers solve linear equations, factorise and solve simple quadratics, and solve pairs of linear simultaneous equations.

## Spec references

- 6.02d Standard formulae, including the quadratic formula
- 6.03a Linear equations in one unknown
- 6.03b Quadratic equations: factorising, completing the square and the quadratic formula
- 6.03c Simultaneous equations, including one linear and one quadratic equation (Higher only for quadratic pairs)
- 6.03d Approximate solutions using graphs; 6.03e Approximate solutions by iteration (Higher only)
- 6.04a Inequalities in one variable, including quadratic inequalities and set notation (Higher only)
- 6.04b Inequalities in two variables on a graph (Higher only)
