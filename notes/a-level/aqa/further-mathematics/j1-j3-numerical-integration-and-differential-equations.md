**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.10 J: Numerical methods (J1–J3).

## 1. Mid-ordinate rule

Divide $[a,b]$ into $n$ equal strips of width $h=(b-a)/n$. Evaluate $f$ at the midpoint of each strip:
$$M_n=h\sum_{i=1}^n f\left(a+\left(i-\tfrac12\right)h\right).$$
The mid-ordinate rule is exact for linear functions and is often more accurate than the trapezium rule for the same $n$. Use radians for trigonometric functions.

## 2. Simpson's rule

For an even number $n$ of strips (odd number of ordinates),
$$S_n=\frac h3\left[f(x_0)+f(x_n)+4\sum_{\text{odd }i}f(x_i)+2\sum_{\text{even }i}f(x_i)\right],$$
where $h=(b-a)/n$ and $x_i=a+ih$. Simpson's rule is exact for quadratics and cubics. Choose $n$ even; doubling $n$ lets you estimate the error by comparing results.

## 3. Euler and improved Euler methods

For $\frac{dy}{dx}=f(x,y)$ with $y(x_0)=y_0$ and step $h$, Euler's method gives
$$x_{r+1}=x_r+h,\qquad y_{r+1}=y_r+h f(x_r,y_r).$$
The improved Euler method uses a predicted value $y^*=y_r+h f(x_r,y_r)$ and then
$$y_{r+1}=y_r+\frac h2\left[f(x_r,y_r)+f(x_{r+1},y^*)\right].$$
Keep values in a table to the required accuracy; smaller $h$ usually improves accuracy but increases rounding error.

## 4. Worked example

Use Simpson's rule with $n=2$ to estimate $\int_0^1e^x\,dx$. $h=0.5$, $f(0)=1$, $f(0.5)=e^{0.5}\approx1.6487$, $f(1)=e\approx2.7183$. $S_2=\frac{0.5}{3}[1+2.7183+4(1.6487)]\approx1.7189$. For $y'=y$, $y(0)=1$ with $h=0.1$, Euler gives $y(0.1)\approx1+0.1(1)=1.1$.

## 5. Exam tips and common mistakes

- Simpson's rule requires an even number of strips; check this before substituting.
- Use the correct weights $4,2,4,2,\ldots,4$ between the endpoints.
- In Euler methods, compute $f$ at the stated point and keep enough decimal places in intermediate steps.
- Common mistakes: using $n$ odd in Simpson's rule, confusing midpoint ordinates with endpoints, and forgetting to update $x$ before evaluating $f$.
