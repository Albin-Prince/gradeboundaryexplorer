**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 9 Numerical methods (9.4–9.5)

## 1. The trapezium rule

The trapezium rule approximates a definite integral by splitting the interval into $n$ strips of equal width $h=\frac{b-a}{n}$ and joining the function values with straight lines:

$$\int_a^b f(x)\,dx\approx\frac12h\left[y_0+y_n+2(y_1+y_2+\dots+y_{n-1})\right],$$

where $y_i=f(a+ih)$.

Geometrically this is the total area of $n$ trapezia. For $n$ strips there are $n+1$ function values. Give the answer to the accuracy requested, and do not round intermediate values more than necessary.

## 2. Over- or under-estimates

Sketch the curve over the interval:

- If the curve is **convex** (bends upwards, like $y=e^x$ or $y=x^2$ with $x>0$), the chords lie above the curve, so the trapezium rule over-estimates the integral.
- If the curve is **concave** (bends downwards, like $y=\ln x$ or $y=\sqrt x$), the chords lie below the curve, so the trapezium rule under-estimates the integral.

If the curve changes concavity on the interval, compare the shape over the strips or state that the estimate may be above or below. Increasing the number of strips generally improves the estimate; for a convex curve the trapezium estimates decrease towards the true value.

**Worked example.** Estimate $\int_0^1(2x+1)\,dx$ using $h=0.25$ ($x=0,0.25,0.5,0.75,1$). The values are $1,1.5,2,2.5,3$:

$$T\approx\frac{0.25}{2}\left[1+3+2(1.5+2+2.5)\right]=0.125(4+12)=2.$$

The exact integral is $\left[x^2+x\right]_0^1=2$, so the trapezium rule is exact for a straight line.

## 3. Using numerical methods in context

Some equations cannot be solved algebraically; numerical methods give solutions to a required degree of accuracy. Iteration can be used when it converges; if it does not, try a different rearrangement or Newton-Raphson. Interpret the root in context, check that it is sensible, and state appropriate accuracy (for example, to 3 significant figures or as the question requests).

When solving a problem in context, define the function, explain what a root means, and comment on whether the model remains valid at your solution.

## 4. Exam tips and common mistakes

- Check the number of strips and list all required function values in a table.
- Use $h=\frac{b-a}{n}$, not $\frac{b-a}{n+1}$.
- For over/under-estimates, justify with the concavity of the curve or a sketch.
- Do not assume iteration converges; state the outcome and try another method if needed.
- Give the final answer to the required precision with units where appropriate.
