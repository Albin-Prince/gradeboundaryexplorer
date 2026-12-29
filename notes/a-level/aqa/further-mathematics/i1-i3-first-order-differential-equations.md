**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.9 I: Differential equations (I1–I3).

## 1. Integrating factor method

A first-order linear differential equation has the form
$$\frac{dy}{dx}+P(x)y=Q(x).$$
The integrating factor is $I(x)=e^{\int P(x)\,dx}$. Multiplying both sides by $I$ makes the left side the derivative of a product:
$$\frac d{dx}(Iy)=I Q(x).$$
Then integrate both sides: $Iy=\int I Q(x)\,dx+C$, so $y=\frac1I\int I Q(x)\,dx+\frac{C}{I}$.

## 2. General and particular solutions

The general solution contains an arbitrary constant. Use a given condition (for example $y=1$ when $x=0$) to determine the constant and obtain the particular solution. Check by differentiating and substituting into the original differential equation. State the domain on which the solution is valid, especially when $P$ or $Q$ has a singularity.

## 3. Modelling

Differential equations model rates of change. In kinematics, equations such as $\frac{dv}{dt}+kv=g$ model motion with resistance proportional to velocity. Define variables and units, state assumptions, solve, and interpret the long-term behaviour (for example terminal velocity as $t\to\infty$). If the model is refined, explain what changes and how the solution responds.

## 4. Worked example

Solve $\frac{dy}{dx}+\frac{y}{x}=x$ for $x>0$ with $y(1)=2$. Here $I=e^{\int(1/x)dx}=x$. Then $(xy)'=x^2$, so $xy=\frac{x^3}{3}+C$ and $y=\frac{x^2}{3}+\frac Cx$. Using $y(1)=2$ gives $\frac13+C=2$, so $C=\frac53$ and $y=\frac{x^2}{3}+\frac{5}{3x}$.

## 5. Exam tips and common mistakes

- Rewrite the equation in standard form before finding the integrating factor, so that the coefficient of $y'$ is 1.
- Include an arbitrary constant after integrating, then apply the initial condition.
- Check whether the integrating factor can be simplified (e.g. $e^{\ln x}=x$ for $x>0$).
- Common mistakes: forgetting to divide by the integrating factor at the end, and dropping the arbitrary constant.
