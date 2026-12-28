**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 3, Mechanics Topic 7 Kinematics (7.4)

## 1. Calculus for motion in a straight line

If displacement is $x(t)$ (or $r(t)$), then

$$v=\frac{dx}{dt},\qquad a=\frac{dv}{dt}=\frac{d^2x}{dt^2}.$$

Conversely, integrating acceleration gives velocity and integrating velocity gives displacement, with constants determined by initial conditions:

$$v(t)=\int a(t)\,dt,\qquad x(t)=\int v(t)\,dt.$$

Use calculus when acceleration is a function of time (or position/velocity), not constant. For constant acceleration, the suvat formulae still follow from these relationships.

## 2. Interpreting motion

- Velocity is zero at turning points; the object changes direction when velocity changes sign.
- Displacement is the signed position relative to the origin; distance travelled is found by splitting motion at turning points and adding the magnitudes of the displacements on each interval.
- Speed is $|v(t)|$.
- Acceleration is zero when velocity is stationary or constant.

**Worked example.** A particle moves so that $v=3t^2-12t$ for $t\ge0$. Its acceleration is $a=6t-12$. It is instantaneously at rest when $3t(t-4)=0$, so $t=0$ or $t=4$. Given $x=0$ at $t=0$,

$$x(t)=\int(3t^2-12t)\,dt=t^3-6t^2.$$

At $t=4$, $x=64-96=-32$, so the particle is 32 m from its starting point in the negative direction.

## 3. Motion in two and three dimensions

Differentiate or integrate vector position with respect to time component by component:

$$\mathbf v=\frac{d\mathbf r}{dt},\qquad \mathbf a=\frac{d\mathbf v}{dt}=\frac{d^2\mathbf r}{dt^2}.$$

For example, if $\mathbf r=(3t)\mathbf i+(t^2-4t)\mathbf j$, then $\mathbf v=3\mathbf i+(2t-4)\mathbf j$ and $\mathbf a=2\mathbf j$. At any time, substitute $t$ into the expressions. Speed is $|\mathbf v|$.

## 4. Exam tips and common mistakes

- Include the constant of integration and use initial conditions to find it.
- Do not confuse displacement with distance; split at turning points for distance.
- Remember acceleration is the derivative of velocity, not vice versa.
- For vector motion, keep $\mathbf i$, $\mathbf j$ and $\mathbf k$ components separate.
- Check units: differentiate or integrate with time in seconds and use SI units.
