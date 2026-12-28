**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 8 Integration (8.6–8.8)

## 1. Integrating with partial fractions

A rational expression with linear factors in the denominator can be split into partial fractions (Topic 2) and integrated term by term. For example,

$$\frac{3x+5}{(x-1)(x+2)}=\frac{A}{x-1}+\frac{B}{x+2},$$

so the integral gives $A\ln|x-1|+B\ln|x+2|+c$. Repeated linear factors may give terms such as $\frac{C}{(x-1)^2}$, which integrate to $-\frac{C}{x-1}$. If the numerator degree is not lower than the denominator, divide first. Integrals such as $\int\frac{2x+5}{x^2+5x+1}\,dx$ can also be handled by recognising the derivative of the denominator, or by completing the square and using logarithms.

## 2. Separable first-order differential equations

A differential equation of the form

$$\frac{dy}{dx}=f(x)g(y)$$

can be solved by separating the variables:

$$\int\frac{1}{g(y)}\,dy=\int f(x)\,dx.$$

Integrate both sides, including one constant of integration, then make $y$ the subject if possible. Use an initial condition to find the particular constant. Factorisation involving a common factor may be needed before separating.

**Worked example.** Solve $\frac{dy}{dx}=\frac{2x}{y}$ with $y=3$ when $x=0$:

$$y\,dy=2x\,dx\Rightarrow \frac12y^2=x^2+c.$$

Using $y=3$, $x=0$: $\frac92=c$. So $y^2=2x^2+9$ and $y=\sqrt{2x^2+9}$ (positive since $y(0)=3$).

## 3. Interpreting solutions and limitations

Differential-equation solutions model real situations such as cooling, population growth, kinematics or falling objects. State the domain of the solution, interpret constants in context, and comment on limitations: for example, a solution may predict unlimited growth or negative values that are not physically meaningful. Check whether the solution remains valid for large values of the variable, and whether a refined model is needed.

## 4. Exam tips and common mistakes

- Separate variables fully before integrating.
- Include the constant and use the initial condition to find it.
- Check whether the square root should be positive or negative in context.
- Use partial fractions only when the degree of the numerator is lower than the denominator; divide first otherwise.
- Do not forget modulus signs in logarithms.
