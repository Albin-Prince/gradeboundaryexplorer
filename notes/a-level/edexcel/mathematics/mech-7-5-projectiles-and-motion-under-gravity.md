**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Mechanics Topic 7 Kinematics (7.5)

## 1. Modelling assumptions

A projectile is modelled as a **particle** moving under gravity alone. The standard model assumes air resistance is negligible, the acceleration due to gravity is constant and vertically downwards (usually $g=9.8\text{ m s}^{-2}$), and the ground is horizontal where relevant. In two dimensions, horizontal and vertical motions are independent: horizontal acceleration is zero; vertical acceleration is $-g$ (taking upwards as positive).

## 2. Equations of motion

If a particle is projected from the origin with speed $u$ at angle $\theta$ above the horizontal:

- Horizontal: $x=ut\cos\theta$, $v_x=u\cos\theta$.
- Vertical: $y=ut\sin\theta-\frac12gt^2$, $v_y=u\sin\theta-gt$.

At time $t$ these may be written as a position vector $\mathbf r=(ut\cos\theta)\mathbf i+(ut\sin\theta-\frac12gt^2)\mathbf j$. The velocity vector is the derivative: $\mathbf v=(u\cos\theta)\mathbf i+(u\sin\theta-gt)\mathbf j$.

Eliminating $t$ gives the equation of the path:

$$y=x\tan\theta-\frac{gx^2}{2u^2\cos^2\theta}.$$

## 3. Key results and problems

For a projectile on level ground:

- Time of flight: $T=\frac{2u\sin\theta}{g}$.
- Maximum height: $H=\frac{u^2\sin^2\theta}{2g}$ (occurs when $v_y=0$, at $t=\frac{u\sin\theta}{g}$).
- Horizontal range: $R=\frac{u^2\sin2\theta}{g}$; maximum range occurs at $\theta=45^\circ$.

For projection from a height or onto a slope, do not use these special results; solve the horizontal and vertical equations together. If asked for speed at impact, combine the horizontal and vertical velocity components: $v=\sqrt{v_x^2+v_y^2}$. If asked for direction, use $\tan\alpha=\frac{|v_y|}{v_x}$ with a diagram.

**Worked example.** A ball is projected at 20 m s⁻¹ at 30° above horizontal from level ground. $u_x=20\cos30^\circ\approx17.32$, $u_y=20\sin30^\circ=10$. Time of flight $T=\frac{2(10)}{9.8}\approx2.04$ s; range $R=u_xT\approx35.3$ m; maximum height $H=\frac{10^2}{2(9.8)}\approx5.10$ m.

## 4. Exam tips and common mistakes

- Resolve the initial velocity into horizontal and vertical components first.
- Take care with signs: if upwards is positive, acceleration is $-g$.
- Horizontal velocity stays constant in the model; vertical velocity changes.
- State the modelling assumptions and any limitations (for example air resistance).
- If the projectile lands at a different height, solve the vertical displacement equation rather than using the level-ground range formula.
