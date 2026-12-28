**Specification:** AQA A-Level Mathematics 7357 — 3.18 Q: Kinematics, Q5 (modelling motion under gravity in a vertical plane using vectors; projectiles).

## 1. Setting up a projectile model

Model the projectile as a **particle** moving under gravity alone: ignore air resistance, the Earth's curvature and rotation, and assume $g$ is constant. Take the launch point as the origin, with $x$ horizontal and $y$ vertical upwards. If the initial speed is $u$ at angle $\theta$ above the horizontal, resolve:

$$
u_x=u\cos\theta,\qquad u_y=u\sin\theta.
$$

The acceleration components are $a_x=0$ and $a_y=-g$ (taking $g\approx9.8$ m/s² unless the question specifies another value or takes $g=10$). Horizontal and vertical motions share the same time $t$.

## 2. Equations of motion

Horizontal: constant velocity,

$$
x=ut\cos\theta.
$$

Vertical: constant acceleration $-g$,

$$
y=ut\sin\theta-\frac12gt^2,\qquad v_y=u\sin\theta-gt.
$$

The velocity vector at time $t$ is $\mathbf v=(u\cos\theta)\,\mathbf i+(u\sin\theta-gt)\,\mathbf j$, and speed is its magnitude:

$$
|\mathbf v|=\sqrt{(u\cos\theta)^2+(u\sin\theta-gt)^2}.
$$

**Worked example.** A ball is projected at $20$ m/s at $30^\circ$ above horizontal. Then $u_x=20\cos30^\circ=10\sqrt3\approx17.32$ m/s and $u_y=20\sin30^\circ=10$ m/s.

Time to greatest height (where $v_y=0$): $t=\frac{10}{g}\approx1.02$ s.
Maximum height: $y=10t-\frac12gt^2\approx5.10$ m.
Time of flight to the same horizontal level: $y=0$ gives $t=0$ or $t=\frac{2u_y}{g}\approx2.04$ s.
Horizontal range: $x=u_x t\approx17.32\times2.04\approx35.3$ m.

## 3. Equation of the trajectory

Eliminating $t$ using $t=\frac{x}{u\cos\theta}$ gives

$$
y=x\tan\theta-\frac{gx^2}{2u^2\cos^2\theta}.
$$

This is a parabola (when air resistance is ignored). It is useful for finding whether a projectile passes over an obstacle, hits a target at a given horizontal distance, or lands on a sloping plane.

If the projectile is launched from a point above the ground, add the initial height $y_0$: $y=y_0+ut\sin\theta-\frac12gt^2$. Set $y=0$ at ground level to find the time of landing.

## 4. Projectiles on a slope or with a different direction

When a particle is projected down an incline or from a cliff, still use horizontal and vertical components, but the final vertical position will be negative relative to the launch point. Solve the resulting quadratic for $t>0$. For a target moving horizontally or a projectile launched towards a wall, use the horizontal equation to find the time to reach the wall, then evaluate vertical height and velocity at that time.

## 5. Exam tips and common mistakes

- Resolve the initial velocity into horizontal and vertical components before starting.
- Keep the same positive direction for vertical motion; if up is positive, $a_y=-g$.
- Use $g=9.8$ m/s² unless told otherwise; state the value used.
- At maximum height, vertical velocity is zero, but horizontal velocity is unchanged (ignoring air resistance).
- Time of flight to the same level is $2u\sin\theta/g$, valid only when landing at launch height.
- Do not assume speed is zero at the top; it is $u\cos\theta$.
- Comment on model limitations: air resistance reduces range and height, and spin or wind may matter.
