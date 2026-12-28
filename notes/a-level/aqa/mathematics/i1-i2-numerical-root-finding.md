**Specification:** AQA A-Level Mathematics 7357 — 3.10 I: Numerical methods, I1–I2 (change of sign, iterative methods, cobweb and staircase diagrams, Newton–Raphson).

## 1. Locating roots by change of sign

If $f(x)$ is continuous on $[a,b]$ and $f(a)$ and $f(b)$ have opposite signs, then $f(x)=0$ has at least one root in $(a,b)$. This is the **change-of-sign** method. A sign change can fail to find a root when:

- the graph only touches the $x$-axis (a repeated root, no sign change);
- there is an asymptote or discontinuity in the interval;
- two roots lie in the same interval, so the graph crosses twice and returns to the same sign.

Always state that $f$ is continuous and quote both function values with signs. Narrow the interval by repeated bisection if a more accurate location is needed.

**Example.** $f(x)=x^3+x-1$ has $f(0)=-1$ and $f(1)=1$, so there is a root in $(0,1)$. Evaluating $f(0.6)=-0.184$ and $f(0.7)=0.043$ locates it in $(0.6,0.7)$.

## 2. Iteration $x_{n+1}=g(x_n)$

Rearrange $f(x)=0$ into the form $x=g(x)$ and iterate

$$
x_{n+1}=g(x_n).
$$

A sequence may converge to a root, diverge or cycle. A **cobweb diagram** plots the line $y=x$ and the curve $y=g(x)$: a staircase approaches a stable fixed point from one side, while a cobweb spirals around it. Convergence generally occurs when $|g'(x)|<1$ near the root.

**Example.** For $x^3+x-1=0$, rearrange as $x=\sqrt[3]{1-x}$ or $x=\frac{1}{x^2+1}$. Starting from $x_0=0.7$, $x=1/(x^2+1)$ gives $x_1=0.671$, $x_2=0.689$, $x_3=0.678$, converging to about $0.682$.

## 3. Newton–Raphson method

The Newton–Raphson iteration is

$$
x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.
$$

Geometrically, it uses the tangent to $y=f(x)$ at $x_n$ and takes its $x$-intercept as the next approximation. It converges quadratically near a simple root but can fail if $f'(x_n)=0$, if the starting value is poor, or near a stationary point or point of inflection.

**Worked example.** Solve $x^2-2=0$ starting at $x_0=1.5$. With $f'(x)=2x$:

$$
x_1=1.5-\frac{0.25}{3}=1.41667,\qquad
x_2=1.41667-\frac{0.00694}{2.83333}=1.41422.
$$

## 4. Exam tips and common mistakes

- Show the sign change with values, not just "the graph crosses".
- Iterate until the value is stable to the required number of decimal places; state the root to that accuracy.
- For Newton–Raphson, differentiate accurately and substitute carefully.
- Give answers to the accuracy asked for and beware of rounding too early.
- Do not conclude a root exists from a sign change if $f$ is not continuous on the interval.
- A sequence that oscillates between two values is not converging.
