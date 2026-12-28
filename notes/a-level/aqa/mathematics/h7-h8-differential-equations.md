**Specification:** AQA A-Level Mathematics 7357 — 3.9 H: Integration, H7–H8 (analytical solutions of simple first-order separable differential equations and interpreting solutions in context).

## 1. Separable differential equations

A first-order differential equation is **separable** if it can be written as

$$
\frac{dy}{dx}=f(x)g(y).
$$

Separate the variables by dividing by $g(y)$ and multiplying by $dx$, then integrate both sides:

$$
\int \frac{1}{g(y)}\,dy=\int f(x)\,dx.
$$

Include one constant of integration on one side. If the equation gives $\frac{dy}{dx}$ as a product after factorising a common factor, separate those factors first.

**Worked example.** Solve $\frac{dy}{dx}=2xy$ with $y(0)=3$. Separate:

$$
\int\frac1y\,dy=\int 2x\,dx \quad\Rightarrow\quad \ln|y|=x^2+c.
$$

So $|y|=e^{x^2+c}=Ae^{x^2}$ with $A>0$. Using $y(0)=3$ gives $A=3$, so $y=3e^{x^2}$. Check by differentiating: $y'=6xe^{x^2}=2x(3e^{x^2})$.

## 2. Finding particular solutions

Use the given condition to find the constant. If the condition is at $x=0$, substitute first; logarithms and exponential forms are often simpler if you find $c$ before rearranging.

**Worked example.** Solve $\frac{dy}{dx}=\frac{3x^2}{y+1}$ with $y(0)=0$.

$$
(y+1)\,dy=3x^2\,dx \quad\Rightarrow\quad \frac{(y+1)^2}{2}=x^3+c.
$$

At $x=0$, $y=0$: $\frac12=c$. Hence $(y+1)^2=2x^3+1$, and since $y+1>0$ near the initial condition, $y=\sqrt{2x^3+1}-1$.

## 3. Differential equations in context

Differential equations model rates of change:

- **Population growth:** $\frac{dP}{dt}=kP$ gives $P=P_0e^{kt}$; if growth is limited, a model such as $\frac{dP}{dt}=kP\left(1-\frac{P}{M}\right)$ gives logistic growth (beyond this specification, but useful to recognise).
- **Cooling:** $\frac{dT}{dt}=-k(T-T_s)$ for surrounding temperature $T_s$ gives $T=T_s+(T_{\text{initial}}-T_s)e^{-kt}$.
- **Kinematics:** $\frac{dv}{dt}=g-kv$ can be solved by separating variables when acceleration depends on velocity.

Always state what the variables and constants mean, give units, and interpret the long-term behaviour. Mention limitations: a population cannot grow forever, temperature cannot fall below room temperature, and air resistance may change with speed.

## 4. Exam tips

- Separate variables before integrating; do not leave $y$ terms mixed with $x$ terms.
- Remember the product-to-sum algebra $y+xy'=y(1+x)$ when factorising.
- Use the initial condition to find $c$ before rearranging.
- Check the domain: for $\ln y$, $y>0$; for square roots, keep the sign consistent with the condition.
- Answer interpretation questions with a sentence in context, not just a formula.

## 5. Common mistakes

- Forgetting the constant of integration or adding two different constants.
- Losing the modulus or choosing the wrong sign of a square root.
- Dividing by $g(y)=0$ without considering the constant solution.
- Treating $k$ as dimensionless or omitting units in a model.
- Not using the initial condition to find the particular solution.
