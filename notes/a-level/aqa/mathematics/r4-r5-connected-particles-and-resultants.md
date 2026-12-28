**Specification:** AQA A-Level Mathematics 7357 — 3.19 R: Forces and Newton's laws, R4–R5 (Newton's third law, equilibrium, pulleys and connected particles, resultant forces and dynamics in a plane).

## 1. Newton's third law

**Newton's third law:** if body A exerts a force on body B, then body B exerts an equal and opposite force on body A. The two forces act on **different bodies**, so they never cancel each other when analysing one body. For example, a book on a table pushes down on the table; the table pushes up on the book with an equal normal reaction. Earth pulls the book down with its weight; the book pulls Earth up with an equal gravitational force.

## 2. Equilibrium and resultant forces

For a particle in equilibrium, the vector sum of all forces is zero. In two dimensions, resolve in perpendicular directions:

$$
\sum F_x=0,\qquad \sum F_y=0.
$$

When adding forces, use vector addition or resolve into components. The **resultant** of several forces is the single force with the same effect; for forces at angles, calculate components and then the magnitude:

$$
R=\sqrt{R_x^2+R_y^2},\qquad \tan\theta=\frac{R_y}{R_x}.
$$

**Worked example.** Forces of 6 N east and 8 N north act on a particle. The resultant has magnitude $\sqrt{6^2+8^2}=10$ N at angle $\tan^{-1}\frac86\approx53.1^\circ$ north of east.

## 3. Connected particles and smooth pulleys

For two particles connected by a light inextensible string over a smooth pulley:

- the string is **inextensible**, so the accelerations of both particles have the same magnitude (opposite signs if moving in opposite directions);
- the string is **light**, so tension is the same throughout;
- a **smooth** pulley has no friction, so the tension is the same on both sides.

Each particle has its own equation of motion. Add the equations to eliminate tension, or solve simultaneously. For a mass $m_1$ on a smooth horizontal table connected to a hanging mass $m_2$ over a pulley at the table edge:

$$
T=m_1a,\qquad m_2g-T=m_2a.
$$

Adding gives $m_2g=(m_1+m_2)a$, so $a=\frac{m_2g}{m_1+m_2}$ and $T=\frac{m_1m_2g}{m_1+m_2}$.

If the table is rough with friction $F=\mu R$ opposing motion, replace $T=m_1a$ with $T-\mu m_1g=m_1a$.

For a hanging Atwood machine with masses $m_1>m_2$:

$$
m_1g-T=m_1a,\qquad T-m_2g=m_2a,
$$

giving $a=\frac{m_1-m_2}{m_1+m_2}g$ and $T=\frac{2m_1m_2g}{m_1+m_2}$.

## 4. Dynamics in a plane

When a force acts at an angle to the direction of motion, resolve it into components parallel and perpendicular to motion. For a particle pulled along a horizontal surface by a force $F$ at angle $\theta$ above the horizontal:

- horizontal component $F\cos\theta$ drives motion;
- vertical component $F\sin\theta$ reduces the normal reaction: $R=mg-F\sin\theta$ (if $F\sin\theta<mg$), so friction is $\mu R$.

The acceleration is then $\frac{F\cos\theta-\mu R}{m}$. If the force lifts the object ($F\sin\theta>mg$), the normal reaction is zero and the object leaves the surface.

## 5. Exam tips and common mistakes

- Always draw separate force diagrams for each connected particle.
- Tension pulls along the string away from each particle; the string does not push.
- Do not treat action–reaction pairs as forces on the same body.
- Check whether the string is taut; if a particle would need negative tension, the string goes slack and the connection breaks.
- For a pulley on a table edge, include the normal reaction and friction on the table particle.
- State the direction and sign convention clearly.
