**Specification:** AQA A-Level Mathematics 7357 — 3.8 G: Differentiation, G5–G6 (implicit differentiation, parametric differentiation and simple differential equations).

## 1. Implicit differentiation

When $y$ is defined implicitly by an equation such as $x^2+y^2=25$, differentiate every term with respect to $x$. Remember that $y$ is a function of $x$, so by the chain rule

$$
\frac{d}{dx}\bigl(f(y)\bigr)=f'(y)\frac{dy}{dx}.
$$

**Worked example.** Find $\frac{dy}{dx}$ for $x^2+y^2=25$.

$$
2x+2y\frac{dy}{dx}=0 \quad\Rightarrow\quad \frac{dy}{dx}=-\frac{x}{y}\quad(y\ne0).
$$

At the point $(3,4)$ the gradient is $-\frac34$. Differentiating again gives

$$
\frac{d^2y}{dx^2}=-\frac{y-x\frac{dy}{dx}}{y^2}
=-\frac{y+\frac{x^2}{y}}{y^2}=-\frac{y^2+x^2}{y^3}=-\frac{25}{y^3}.
$$

You may need the product rule when a term contains both $x$ and $y$, for example $\frac{d}{dx}(xy)=y+x\frac{dy}{dx}$.

## 2. Parametric differentiation

For a curve given by $x=x(t)$ and $y=y(t)$,

$$
\frac{dy}{dx}=\frac{dy/dt}{dx/dt},\qquad \frac{dx}{dt}\ne0.
$$

**Worked example.** For $x=t^2+1$, $y=t^3-3t$, find $\frac{dy}{dx}$.

$$
\frac{dx}{dt}=2t,\qquad \frac{dy}{dt}=3t^2-3,\qquad
\frac{dy}{dx}=\frac{3t^2-3}{2t}.
$$

The curve is stationary when $\frac{dy}{dt}=0$ and $\frac{dx}{dt}\ne0$, so $t=\pm1$. The second derivative is

$$
\frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{\frac{dx}{dt}}.
$$

## 3. Constructing differential equations (G6)

A differential equation relates a quantity to its rate of change. Translate each phrase into a derivative:

- "rate of increase of $P$ is proportional to $P$" gives $\frac{dP}{dt}=kP$.
- "rate of cooling is proportional to the excess temperature" gives $\frac{dT}{dt}=-k(T-T_0)$.
- In kinematics, $v=\frac{ds}{dt}$ and $a=\frac{dv}{dt}=\frac{d^2s}{dt^2}$.

State the variables and constants clearly, and check units. The next stage, solving simple separable equations, is in H7–H8.

## 4. Exam tips

- For implicit differentiation, keep $\frac{dy}{dx}$ attached to every $y$-term.
- For parametric curves, substitute the required value of $t$ after differentiating.
- Use the product rule for mixed terms such as $x^2y$ or $xy^2$.
- When forming a model, explain what the constant of proportionality represents.

## 5. Common mistakes

- Forgetting the $\frac{dy}{dx}$ factor when differentiating $y^n$ or $f(y)$.
- Inverting $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$ to $\frac{dx/dt}{dy/dt}$.
- Treating $y$ as a constant in implicit equations.
- Including stationary points where $\frac{dx}{dt}=0$ or the curve is not defined.
