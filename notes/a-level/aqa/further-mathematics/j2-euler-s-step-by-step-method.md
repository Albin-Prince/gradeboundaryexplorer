**Specification:** AQA A-Level Further Mathematics 7367 — Compulsory content, J2.

## Specification point

Specification content: Euler's step by step method. The specification links this point to: Numerical methods for differential equations.

## Key facts and method

For $\frac{dy}{dx}=f(x,y)$ with $y(x_0)=y_0$ and step $h$, Euler's method gives
$$x_{r+1}=x_r+h,\qquad y_{r+1}=y_r+h f(x_r,y_r).$$
The improved Euler method uses a predicted value $y^*=y_r+h f(x_r,y_r)$ and then
$$y_{r+1}=y_r+\frac h2\left[f(x_r,y_r)+f(x_{r+1},y^*)\right].$$
Keep values in a table to the required accuracy; smaller $h$ usually improves accuracy but increases rounding error.

## Worked example

Use Simpson's rule with $n=2$ to estimate $\int_0^1e^x\,dx$. $h=0.5$, $f(0)=1$, $f(0.5)=e^{0.5}\approx1.6487$, $f(1)=e\approx2.7183$. $S_2=\frac{0.5}{3}[1+2.7183+4(1.6487)]\approx1.7189$. For $y'=y$, $y(0)=1$ with $h=0.1$, Euler gives $y(0.1)\approx1+0.1(1)=1.1$.

## Exam tip and common mistake

**Exam tip:** In Euler methods, compute $f$ at the stated point and keep enough decimal places in intermediate steps.

**Common mistake:** Simpson's rule requires an even number of strips; check this before substituting.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
