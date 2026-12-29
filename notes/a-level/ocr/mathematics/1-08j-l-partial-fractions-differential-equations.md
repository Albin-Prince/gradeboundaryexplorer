**Specification:** OCR A Level Mathematics A H240 — 1.08j–l Integration using partial fractions and simple differential equations.

## 1. Key facts

Partial fractions turn rational functions into forms that can be integrated. For example,

$$\frac{5x+1}{(x-1)(x+2)}=\frac{2}{x-1}+\frac{3}{x+2},$$

so $\int\frac{5x+1}{(x-1)(x+2)}\,dx=2\ln|x-1|+3\ln|x+2|+c$.

A **separable differential equation** can be written $\frac{dy}{dx}=f(x)g(y)$. Separate variables, integrate both sides and use a given point to find the constant. Differential equations model rates: exponential growth or decay $\frac{dy}{dt}=ky$, cooling and logistic-type contexts.

## 2. Worked example

Solve $\frac{dy}{dx}=\frac{2y}{x}$ for $y>0$ with $y=3$ when $x=1$.

Separate: $\frac1y\,dy=\frac2x\,dx$. Integrate: $\ln y=2\ln x+c$, so $y=Ax^2$. From $y(1)=3$, $A=3$; hence $y=3x^2$.

## 3. Exam tips

- Use modulus signs in logarithms when variables may be negative.
- Find the constant early using the initial condition.
- Interpret the solution in the original context, including the valid domain.

## 4. Common mistakes

- Splitting $\frac{dy}{dx}$ as if $dy$ and $dx$ were ordinary fractions without separating variables first.
- Forgetting the constant of integration.
- Losing a solution when dividing by $y$.
- Ignoring restrictions such as $y>0$ or $t\ge0$.

## 5. Specification link

OCR H240, 1.08j–l; integration.
