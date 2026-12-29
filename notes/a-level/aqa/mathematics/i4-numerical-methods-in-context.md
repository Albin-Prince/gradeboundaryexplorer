**Specification:** AQA A-Level Mathematics 7357 — 3.2–3.11 Pure mathematics, I4.

## Specification point

Specification content: Numerical methods in context. The specification links this point to: The trapezium rule; The Newton-Raphson method.

## Key facts and method

The trapezium rule estimates $\int_a^b y\,dx$ by splitting the interval into $n$ strips of equal width $h=\frac{b-a}{n}$ with ordinates $y_0,y_1,\dots,y_n$:
$$
\int_a^b y\,dx\approx \frac{h}{2}\Bigl[y_0+y_n+2(y_1+y_2+\cdots+y_{n-1})\Bigr].
$$

The formula comes from adding the areas of $n$ trapeziums, each of width $h$ and parallel sides $y_{i-1}$ and $y_i$.

## Worked example

Using two strips instead of four for the example above gives $h=1$, ordinates $1,0.5,0.2$:
$$
\int_0^2\frac{1}{1+x^2}\,dx\approx\frac12\bigl[1+0.2+2(0.5)\bigr]=1.1.
$$

## Exam tip and common mistake

**Exam tip:** Use radians if the function or context involves trigonometric functions.

**Common mistake:** Include $y_0+y_n$ once and double every interior ordinate.

## Specification link

[Official AQA 7357 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content) — confirm the current version and your exam series.
