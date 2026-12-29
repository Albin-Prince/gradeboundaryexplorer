**Specification:** OCR A Level Mathematics A H240 — 1.09a–e Locating roots and iterative methods.

## 1. Key facts

If $f(x)$ is continuous on $[a,b]$ and $f(a)$ and $f(b)$ have opposite signs, then there is a root in $(a,b)$ (the change-of-sign rule). To locate a root, evaluate $f$ at integer or decimal values and identify a sign change.

An iterative formula $x_{n+1}=g(x_n)$ can converge to a root of $f(x)=0$ if it is rearranged as $x=g(x)$ and the sequence approaches a limit. A **staircase diagram** converges monotonically; a **cobweb diagram** spirals. Convergence requires the iteration to settle, often when $|g'(x)|<1$ near the root.

## 2. Worked example

Show $x^3+x-4=0$ has a root between 1 and 2. $f(1)=-2$ and $f(2)=6$, so by continuity a root lies in $(1,2)$.

Using $x_{n+1}=\sqrt[3]{4-x_n}$ starting at $x_0=1.5$: $x_1\approx1.357$, $x_2\approx1.382$, $x_3\approx1.378$, converging to about 1.3788.

## 3. Exam tips

- State continuity and the sign change explicitly.
- Give values to enough decimal places and show the interval.
- For iteration, state the starting value and show successive values.
- Use a change of sign on a smaller interval to improve accuracy.

## 4. Common mistakes

- Claiming a root exists from a sign change without continuity.
- Rounding too early and losing convergence.
- Assuming every rearrangement converges.
- Giving the root to more accuracy than the working supports.

## 5. Specification link

OCR H240, 1.09a–e; numerical methods.
