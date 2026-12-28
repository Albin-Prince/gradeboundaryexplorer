**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 9 Numerical methods (9.1–9.3)

## 1. Locating roots by sign changes

If $f(x)$ is continuous on $[a,b]$ and $f(a)$ and $f(b)$ have opposite signs, then $f(x)=0$ has at least one root in $(a,b)$. This is a change-of-sign method. It can fail if:

- the interval is too wide and contains an even number of roots, so the signs at the endpoints are the same;
- the function is not continuous and a sign change occurs across an asymptote, not a root.

To locate a root more precisely, evaluate $f(x)$ at successive points and narrow the interval; usually a change of sign over a small interval is accepted as evidence of a root.

## 2. Iteration $x_{n+1}=f(x_n)$

Rearranging $f(x)=0$ into the form $x=f(x)$ gives an iteration. Starting from $x_0$, compute successive values. A root is a point where the graph of $y=f(x)$ meets $y=x$. If the sequence converges, the limit is the root.

Draw a **staircase diagram** when the iteration climbs or descends in steps towards the root (for example, $0<f'(x)<1$ near the root). Draw a **cobweb diagram** when the values spiral alternately around the root (for example, $-1<f'(x)<0$ near the root). The iteration fails to converge when $|f'(x)|>1$ near the root or when it cycles.

## 3. Newton-Raphson method

The Newton-Raphson iteration is

$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.$$

Geometrically, from $x_n$ draw the tangent to $y=f(x)$; $x_{n+1}$ is where it meets the $x$-axis. It usually converges quickly near a root, but it can fail if $f'(x_n)=0$ or is small, if the starting value is far from the root, or if it cycles or diverges. Use a sign change to choose a good starting value.

**Worked example.** For $f(x)=x^3-x-2$, $f'(x)=3x^2-1$. With $x_0=2$, $x_1=2-\frac{4}{11}=1.6364$; $x_2\approx1.5304$; the root converges to about $1.5214$.

## 4. Exam tips and common mistakes

- Show the values at both ends of an interval and state the sign change.
- Give your answer to the required accuracy and state the iteration used.
- Do not use a sign change across a discontinuity.
- In Newton-Raphson, differentiate accurately and keep enough decimal places in intermediate values.
- State why an iteration may fail, using the gradient or a sketch.
