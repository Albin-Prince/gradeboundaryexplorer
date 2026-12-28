**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 3 Coordinate geometry in the (x, y) plane (3.3–3.4)

## 1. Parametric curves

In a parametric curve, $x$ and $y$ are defined separately in terms of a parameter, usually $t$:

$$x=f(t),\qquad y=g(t).$$

Each value of $t$ gives one point on the curve. The curve is described as $t$ varies over its domain.

To convert from parametric to Cartesian form, eliminate $t$ using substitution or identities. For example, $x=2t$, $y=t^2$ gives $t=x/2$ and $y=x^2/4$. For $x=\cos t$, $y=\sin t$, use $\cos^2t+\sin^2t=1$ to get $x^2+y^2=1$.

## 2. Finding equations from parametric forms

To find where a curve crosses an axis, set $x=0$ or $y=0$ and solve for $t$, then find the other coordinate. To find intersections of two curves, solve their parametric equations simultaneously or convert to Cartesian form.

For parametric equations involving a restricted domain, remember that the Cartesian form may look like a whole curve but only part is traced. Check the range of $x$ and $y$ for the given values of $t$.

## 3. Worked example

A curve has $x=t+1$, $y=t^2-2t$. Find the Cartesian equation. From $x=t+1$, $t=x-1$. Hence

$$y=(x-1)^2-2(x-1)=x^2-4x+3.$$

For $t\in\mathbb{R}$, this is the whole parabola. If the domain were $t\ge0$, we would have $x\ge1$, so only the right-hand part of the parabola is traced.

## 4. Modelling with parametric equations

Parametric equations are useful when a point moves with time as the parameter. A projectile's position may be modelled with

$$x=ut\cos\theta,\qquad y=ut\sin\theta-\frac12gt^2,$$

where $t\ge0$ is the time after projection. This makes the dependence on time explicit and links coordinate geometry to mechanics (Paper 3, Topic 7).

Other examples include curves traced by moving points, paths of particles and shapes defined by a parameter. State the parameter domain and any physical constraints.

## 5. Exam tips

- Eliminate the parameter carefully; check whether squaring introduces extra points.
- Write the domain of the parameter and the Cartesian curve if it is restricted.
- When asked for a sketch, mark the start point, end point and direction of travel as $t$ increases.
- Use trig identities such as $\sec^2t-\tan^2t=1$ for trigonometric parametrisations.

## 6. Common mistakes

- Forgetting that a parametric curve may only trace part of its Cartesian equation.
- Losing the direction of motion when sketching.
- Dividing by a parameter expression that can be zero.
- Making sign errors when substituting $t$ back into $y$.
