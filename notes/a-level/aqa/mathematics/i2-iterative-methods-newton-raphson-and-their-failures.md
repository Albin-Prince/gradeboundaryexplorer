**Specification:** AQA A-Level Mathematics 7357 — 3.2–3.11 Pure mathematics, I2.

## Specification point

Specification content: Iterative methods, Newton-Raphson, and their failures. The specification links this point to: Locating roots and iteration; The Newton-Raphson method.

## Key facts and method

Always state that $f$ is continuous and quote both function values with signs. Narrow the interval by repeated bisection if a more accurate location is needed.

Rearrange $f(x)=0$ into the form $x=g(x)$ and iterate
$$
x_{n+1}=g(x_n).
$$

The Newton–Raphson iteration is
$$
x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.
$$

## Worked example

**Example.** For $x^3+x-1=0$, rearrange as $x=\sqrt[3]{1-x}$ or $x=\frac{1}{x^2+1}$. Starting from $x_0=0.7$, $x=1/(x^2+1)$ gives $x_1=0.671$, $x_2=0.689$, $x_3=0.678$, converging to about $0.682$.

## Exam tip and common mistake

**Exam tip:** For Newton–Raphson, differentiate accurately and substitute carefully.

**Common mistake:** Iterate until the value is stable to the required number of decimal places; state the root to that accuracy.

## Specification link

[Official AQA 7357 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7357/specification/subject-content) — confirm the current version and your exam series.
