**Specification:** AQA A-Level Mathematics 7357 — 3.18 Q: Kinematics, Q3–Q4 (constant acceleration formulae in one and two dimensions, and calculus in kinematics).

## 1. The constant acceleration formulae

For motion in a straight line with **constant acceleration** $a$, initial velocity $u$, final velocity $v$, displacement $s$ and time $t$, the SUVAT equations are:

$$
v=u+at,
$$
$$
s=ut+\frac12at^2,
$$
$$
v^2=u^2+2as,
$$
$$
s=\left(\frac{u+v}{2}\right)t,
$$
$$
s=vt-\frac12at^2.
$$

Use them only when acceleration is constant (or piecewise constant over separate intervals). Choose a positive direction, then substitute signed values consistently. List the five quantities and decide which equation lacks the one you do not know.

**Worked example.** A car accelerates from rest at $2.5$ m/s² for 8 s. Find its final speed and distance travelled.

$$
v=0+2.5(8)=20\text{ m/s},\qquad
s=0(8)+\frac12(2.5)(8^2)=80\text{ m}.
$$

If a car travelling at 30 m/s brakes to rest in 60 m, then $0=30^2+2a(60)$, so $a=-7.5$ m/s² (deceleration $7.5$ m/s²).

## 2. Motion in two dimensions

For motion in two dimensions with constant acceleration vector $\mathbf a$, resolve into perpendicular components and apply SUVAT independently in each direction. Use vectors:

$$
\mathbf v=\mathbf u+\mathbf a t,\qquad
\mathbf s=\mathbf u t+\frac12\mathbf a t^2.
$$

The components decouple, but they share the same time $t$. For example, a particle with initial velocity $(u_x,u_y)$ and acceleration $(0,-g)$ has constant horizontal velocity $u_x$ and vertical velocity $u_y-gt$.

## 3. Calculus in kinematics

When acceleration is not constant, use differentiation and integration:

$$
v=\frac{ds}{dt},\qquad a=\frac{dv}{dt}=\frac{d^2s}{dt^2},
$$
$$
s=\int v\,dt,\qquad v=\int a\,dt.
$$

Integrate with respect to time and use initial conditions to find the constant of integration.

**Worked example.** A particle moves along a straight line with velocity $v=6t-2t^2$ m/s for $0\le t\le3$. Then

$$
a=\frac{dv}{dt}=6-4t\text{ m/s}^2,
$$
$$
s=\int_0^3(6t-2t^2)\,dt=\left[3t^2-\frac23t^3\right]_0^3=27-18=9\text{ m}.
$$

The particle is instantaneously at rest when $v=0$: $t(6-2t)=0$, so $t=0$ or $t=3$ s. Between these times velocity is positive, so total distance equals displacement over $0\le t\le3$; if it changed sign within the interval, split the integral and add absolute displacements.

## 4. Exam tips and common mistakes

- Write down $u,v,a,s,t$ with signs and units before choosing an equation.
- "Starts from rest" means $u=0$; "comes to rest" means $v=0$.
- Remember acceleration due to gravity is directed downwards: if up is positive, $a=-g$.
- Integrate with respect to $t$, and remember $+c$ for indefinite integrals; find $c$ from initial conditions.
- Split motion into time intervals when acceleration changes.
- Do not use SUVAT when acceleration depends on time; use calculus instead.
