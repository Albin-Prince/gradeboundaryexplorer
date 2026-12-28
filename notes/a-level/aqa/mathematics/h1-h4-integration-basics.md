**Specification:** AQA A-Level Mathematics 7357 — 3.9 H: Integration, H1–H4 (Fundamental Theorem of Calculus, standard integrals, definite integrals, areas and integration as a limit of a sum).

## 1. The Fundamental Theorem of Calculus

Integration reverses differentiation. If $F'(x)=f(x)$, then $F$ is an **antiderivative** of $f$, and

$$
\int f(x)\,dx=F(x)+c.
$$

The Fundamental Theorem connects the two processes: for a continuous $f$ on $[a,b]$ with antiderivative $F$,

$$
\int_a^b f(x)\,dx=F(b)-F(a).
$$

The integral gives the signed area between the graph and the $x$-axis: area below the axis counts as negative.

## 2. Standard integrals

For any rational $n\ne-1$,

$$
\int x^n\,dx=\frac{x^{n+1}}{n+1}+c.
$$

The remaining standard results you must know are

$$
\int \frac1x\,dx=\ln|x|+c,\quad
\int e^{kx}\,dx=\frac1k e^{kx}+c,\quad
\int \sin kx\,dx=-\frac1k\cos kx+c,
$$
$$
\int \cos kx\,dx=\frac1k\sin kx+c,\qquad
\int \sec^2 kx\,dx=\frac1k\tan kx+c.
$$

**Worked example.** Evaluate $\int_0^2(3x^2+4x)\,dx$.

$$
\left[x^3+2x^2\right]_0^2=(8+8)-0=16.
$$

When integrating $x^n$ with terms involving $x$, always include $+c$ for an indefinite integral.

## 3. Area under a curve and between curves

For a curve above the $x$-axis, the area from $x=a$ to $x=b$ is $\int_a^b y\,dx$. If the curve dips below the axis, split the integral at each root and take the absolute value of each piece; never integrate straight across a root and add signs.

For the area between $y=f(x)$ and $y=g(x)$ from $a$ to $b$, where $f(x)\ge g(x)$,

$$
A=\int_a^b\bigl(f(x)-g(x)\bigr)\,dx.
$$

Find the intersection points first to determine the limits. Sketch the curves so you know which is above and whether you need to split the region.

**Worked example.** Find the area between $y=x^2$ and $y=x$ from $x=0$ to $x=1$. Since $x\ge x^2$ on $[0,1]$,

$$
A=\int_0^1(x-x^2)\,dx=\left[\frac{x^2}{2}-\frac{x^3}{3}\right]_0^1=\frac12-\frac13=\frac16.
$$

## 4. Integration as the limit of a sum

Divide $[a,b]$ into $n$ strips of width $h=\frac{b-a}{n}$ with heights $f(x_i)$. The sum of the strip areas $\sum f(x_i)h$ approaches the exact integral as $h\to0$ and $n\to\infty$:

$$
\lim_{n\to\infty}\sum_{i=1}^n f(x_i)\,\frac{b-a}{n}=\int_a^b f(x)\,dx.
$$

This is the meaning of definite integration and the basis of the trapezium rule (I3).

## 5. Exam tips and common mistakes

- Rewrite roots and fractions with fractional or negative indices before integrating.
- Do not forget $+c$ for indefinite integrals, or the constant factor $\frac1k$.
- Use $\ln|x|$, not $\ln x$, when the input may be negative.
- Subtract in the correct order: upper limit value minus lower limit value.
- Areas are positive; integrate across each sign change separately.
- Always calculate intersection points before finding an area between two curves.
