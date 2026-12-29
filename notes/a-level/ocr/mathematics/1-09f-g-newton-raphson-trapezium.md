**Specification:** OCR A Level Mathematics A H240 — 1.09f–g Newton-Raphson iteration and the trapezium rule.

## 1. Key facts

The **Newton-Raphson method** uses the tangent to approximate a root:

$$x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}.$$

It usually converges quickly but can fail if $f'(x_n)=0$, if the initial value is poor, or if the sequence cycles or diverges.

The **trapezium rule** estimates $\int_a^b y\,dx$ using $n$ strips of width $h=\frac{b-a}{n}$:

$$\int_a^b y\,dx\approx\frac h2\left[y_0+2(y_1+\cdots+y_{n-1})+y_n\right].$$

The estimate is an overestimate for a convex curve (curving upwards) and an underestimate for a concave curve. More strips generally improve accuracy.

## 2. Worked example

Estimate $\int_0^2\sqrt{x+1}\,dx$ with 4 strips: $h=0.5$, values $1,1.225,1.414,1.581,1.732$. Then

$$\approx\frac{0.5}{2}[1+1.732+2(1.225+1.414+1.581)]\approx3.22.$$

Using Newton-Raphson on $f(x)=x^3-x-1$ with $x_0=1$: $x_1=1-\frac{-1}{2}=1.5$.

## 3. Exam tips

- Tabulate function values for the trapezium rule.
- State whether the estimate is an over- or underestimate, with a reason.
- Show $f'(x)$ before applying Newton-Raphson.

## 4. Common mistakes

- Using the wrong strip width or number of strips.
- Forgetting to double interior ordinates.
- Applying Newton-Raphson where $f'(x)=0$.
- Rounding intermediate values too aggressively.

## 5. Specification link

OCR H240, 1.09f–g; numerical methods.
