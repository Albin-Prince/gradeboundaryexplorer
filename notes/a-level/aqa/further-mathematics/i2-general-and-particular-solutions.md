**Specification:** AQA A-Level Further Mathematics 7367 — Compulsory content, I2.

## Specification point

Specification content: General and particular solutions. The specification links this point to: First order equations and integrating factors; Second order equations; Solving differential equations.

## Key facts and method

A first-order linear differential equation has the form
$$\frac{dy}{dx}+P(x)y=Q(x).$$
The integrating factor is $I(x)=e^{\int P(x)\,dx}$. Multiplying both sides by $I$ makes the left side the derivative of a product:
$$\frac d{dx}(Iy)=I Q(x).$$
Then integrate both sides: $Iy=\int I Q(x)\,dx+C$, so $y=\frac1I\int I Q(x)\,dx+\frac{C}{I}$.

## Worked example

Solve $\frac{dy}{dx}+\frac{y}{x}=x$ for $x>0$ with $y(1)=2$. Here $I=e^{\int(1/x)dx}=x$. Then $(xy)'=x^2$, so $xy=\frac{x^3}{3}+C$ and $y=\frac{x^2}{3}+\frac Cx$. Using $y(1)=2$ gives $\frac13+C=2$, so $C=\frac53$ and $y=\frac{x^2}{3}+\frac{5}{3x}$.

## Exam tip and common mistake

**Exam tip:** Rewrite the equation in standard form before finding the integrating factor, so that the coefficient of $y'$ is 1.

**Common mistake:** Check whether the integrating factor can be simplified (e.g. $e^{\ln x}=x$ for $x>0$).

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
