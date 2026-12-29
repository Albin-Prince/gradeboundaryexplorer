**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.9 I: Differential equations (I7–I11).

## 1. Simple harmonic motion and Hooke's law

SHM satisfies $\ddot x=-\omega^2x$, with general solution $x=A\cos\omega t+B\sin\omega t=R\cos(\omega t-\alpha)$. The amplitude is $R=\sqrt{A^2+B^2}$, period $T=2\pi/\omega$, and maximum speed $R\omega$ at the equilibrium position. For a spring with Hooke's law tension $T=kx$ (or $T=\frac{\lambda x}{l}$), Newton's second law gives a differential equation for the extension or displacement from equilibrium.

## 2. Damped motion

A damped oscillator may satisfy $\ddot x+2k\dot x+\omega^2x=0$ (or $\ddot x+b\dot x+\omega^2x=0$). The auxiliary equation has discriminant relating to damping:
- two distinct real negative roots: **heavy damping** (no oscillation);
- repeated real root: **critical damping** (fastest return without oscillation);
- complex roots: **light damping** (oscillations with decreasing amplitude $e^{\alpha t}$).

Determine the case from the sign of the discriminant, and use initial conditions to find constants.

## 3. Coupled first-order equations

A pair such as $\dot x=ax+by$, $\dot y=cx+dy$ can be solved by eliminating one variable: differentiate one equation, substitute for the other derivative, and solve the resulting second-order equation. Alternatively use matrix methods. Interpret long-term behaviour (for example predator-prey oscillations or approach to equilibrium). Hooke's law and damping force proportional to velocity are used to formulate these models.

## 4. Worked example

Solve $\ddot x+4x=0$ with $x(0)=3$, $\dot x(0)=0$. Here $\omega=2$, so $x=A\cos2t+B\sin2t$. $x(0)=A=3$; $\dot x=-6\sin2t+2B\cos2t$ and $\dot x(0)=2B=0$, so $B=0$ and $x=3\cos2t$. The period is $\pi$ and amplitude is $3$.

## 5. Exam tips and common mistakes

- Relate damping type to the discriminant of the auxiliary equation, not to the size of the damping constant alone.
- For Hooke's law, measure extension from natural length or displacement from equilibrium consistently.
- Convert units and define the positive direction before writing the equation of motion.
- Common mistakes: treating critical damping as no damping, and forgetting the decaying exponential factor in light damping.
