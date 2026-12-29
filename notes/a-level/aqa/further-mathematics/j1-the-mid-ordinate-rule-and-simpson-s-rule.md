**Specification:** AQA A-Level Further Mathematics 7367 — Compulsory content, J1.

## Specification point

Specification content: The mid-ordinate rule and Simpson's rule. The specification links this point to: Numerical methods for differential equations; The trapezium rule.

## Key facts and method

Divide $[a,b]$ into $n$ equal strips of width $h=(b-a)/n$. Evaluate $f$ at the midpoint of each strip:
$$M_n=h\sum_{i=1}^n f\left(a+\left(i-\tfrac12\right)h\right).$$
The mid-ordinate rule is exact for linear functions and is often more accurate than the trapezium rule for the same $n$. Use radians for trigonometric functions.

## Worked example

Use Simpson's rule with $n=2$ to estimate $\int_0^1e^x\,dx$. $h=0.5$, $f(0)=1$, $f(0.5)=e^{0.5}\approx1.6487$, $f(1)=e\approx2.7183$. $S_2=\frac{0.5}{3}[1+2.7183+4(1.6487)]\approx1.7189$. For $y'=y$, $y(0)=1$ with $h=0.1$, Euler gives $y(0.1)\approx1+0.1(1)=1.1$.

## Exam tip and common mistake

**Exam tip:** Common mistakes: using $n$ odd in Simpson's rule, confusing midpoint ordinates with endpoints, and forgetting to update $x$ before evaluating $f$.

**Common mistake:** Simpson's rule requires an even number of strips; check this before substituting.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
