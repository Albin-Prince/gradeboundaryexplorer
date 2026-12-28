**Specification:** AQA A-Level Mathematics 7357 — 3.10 I: Numerical methods, I3–I4 (numerical integration and the trapezium rule).

## 1. The trapezium rule

The trapezium rule estimates $\int_a^b y\,dx$ by splitting the interval into $n$ strips of equal width $h=\frac{b-a}{n}$ with ordinates $y_0,y_1,\dots,y_n$:

$$
\int_a^b y\,dx\approx \frac{h}{2}\Bigl[y_0+y_n+2(y_1+y_2+\cdots+y_{n-1})\Bigr].
$$

The formula comes from adding the areas of $n$ trapeziums, each of width $h$ and parallel sides $y_{i-1}$ and $y_i$.

**Worked example.** Estimate $\int_0^2 \frac{1}{1+x^2}\,dx$ using four strips. Then $h=\frac{2}{4}=0.5$ and the ordinates are:

| $x$ | 0 | 0.5 | 1 | 1.5 | 2 |
| --- | --- | --- | --- | --- | --- |
| $y$ | 1 | 0.8 | 0.5 | 0.3077 | 0.2 |

$$
\int_0^2\frac{1}{1+x^2}\,dx\approx\frac{0.5}{2}\bigl[1+0.2+2(0.8+0.5+0.3077)\bigr]
=0.25(1.2+3.2154)\approx1.104.
$$

The exact value is $\arctan 2\approx1.107$, so the estimate is slightly low.

## 2. Over- and under-estimates

For a curve that is **concave up** (convex) on the interval, each chord lies above the curve, so the trapezium rule over-estimates the integral. For a curve that is **concave down** on the interval, the chords lie below the curve, so the rule under-estimates. If concavity changes, the estimate may be above or below.

You can also bound the error by comparing with simpler triangles or rectangles, or by using a sketch. Increasing the number of strips generally improves the estimate; doubling the number of strips roughly quarters the error for a smooth curve.

## 3. Numerical methods in context

Numerical integration is useful when:

- the function cannot be integrated analytically in a simple form;
- the function is only known from data or a graph;
- a quick estimate is needed before a more detailed calculation.

State the strip width, list the ordinates, and show the substitution into the formula. For definite integrals where the exact area is known, compare the estimate with the exact value and comment on the error.

## 4. Worked error example

Using two strips instead of four for the example above gives $h=1$, ordinates $1,0.5,0.2$:

$$
\int_0^2\frac{1}{1+x^2}\,dx\approx\frac12\bigl[1+0.2+2(0.5)\bigr]=1.1.
$$

Four strips gave $1.104$, closer to $1.107$, showing how increasing $n$ improves accuracy.

## 5. Exam tips and common mistakes

- Use radians if the function or context involves trigonometric functions.
- Include $y_0+y_n$ once and double every interior ordinate.
- Do not round ordinates too early; keep at least 4 significant figures.
- Check concavity before stating whether the estimate is too high or too low.
- Remember $h=(b-a)/n$, not $b-a$.
