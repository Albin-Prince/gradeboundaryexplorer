**Specification:** AQA A-Level Mathematics 7357 — 3.19 R: Forces and Newton's laws, R6 (the friction model $F\le\mu R$, coefficient of friction, limiting friction and motion on rough surfaces).

## 1. The friction model

When a body rests on a rough surface, friction acts parallel to the surface, opposing any tendency of relative motion. The AQA model is

$$
F\le \mu R,
$$

where $F$ is the friction force, $R$ is the normal reaction and $\mu$ is the **coefficient of friction** (a positive constant depending on the two surfaces). The maximum possible friction is the **limiting friction** $F_{\max}=\mu R$. Until this limit is reached, the body remains in equilibrium and $F$ adjusts to balance the pulling force. Once the applied force parallel to the surface exceeds $\mu R$, the body moves and kinetic friction is usually taken as $\mu R$ (the same coefficient in this model).

## 2. Statics on a rough surface

For a body in limiting equilibrium on the point of moving, set $F=\mu R$ and solve the equilibrium equations:

- resolve parallel to the surface: applied force or component = $F$;
- resolve perpendicular to the surface: $R$ balances weight and any vertical components.

**Worked example.** A block of mass 10 kg rests on a horizontal rough floor with $\mu=0.4$. Take $g=9.8$ m/s². The normal reaction is $R=10g=98$ N, so limiting friction is $\mu R=0.4\times98=39.2$ N. A horizontal force below 39.2 N will not move the block; at 39.2 N it is in limiting equilibrium.

If a force $P$ acts at angle $\theta$ above the horizontal, then $R=mg-P\sin\theta$ (while $P\sin\theta<mg$) and limiting equilibrium requires $P\cos\theta=\mu(mg-P\sin\theta)$. Evaluate with the given values.

## 3. Motion on a rough surface

When the body is moving or on the point of moving up a slope, friction acts down the slope (opposing motion) with magnitude $\mu R$. On a plane inclined at angle $\alpha$ to the horizontal:

- the component of weight down the slope is $mg\sin\alpha$;
- the normal reaction is $R=mg\cos\alpha$;
- limiting friction is $\mu R=\mu mg\cos\alpha$.

The block is on the point of sliding down when $mg\sin\alpha=\mu mg\cos\alpha$, so $\mu=\tan\alpha$. If it slides down, the resultant down the slope is $mg(\sin\alpha-\mu\cos\alpha)$ and acceleration is $g(\sin\alpha-\mu\cos\alpha)$. If a force pulls it up the slope, friction acts down the slope and the resultant is $P-mg\sin\alpha-\mu mg\cos\alpha$.

**Worked example.** A 5 kg block is on a rough plane inclined at $30^\circ$ with $\mu=0.2$. Then $R=5g\cos30^\circ\approx42.4$ N, limiting friction $\mu R\approx8.49$ N, and the weight component down the plane is $5g\sin30^\circ\approx24.5$ N. Since $24.5>8.49$, the block accelerates down the plane at $g(\sin30^\circ-0.2\cos30^\circ)\approx9.8(0.5-0.1732)\approx3.20$ m/s².

## 4. Connected particles with friction

If one of two connected particles moves on a rough horizontal table, friction opposes its motion and must be included in that particle's equation. For a table particle of mass $m_1$ pulled by tension $T$ with friction $\mu m_1g$:

$$
T-\mu m_1g=m_1a.
$$

Combine with the hanging particle equation $m_2g-T=m_2a$ to find $a$ and $T$. Check whether $T$ is positive and whether the tension direction is consistent; the string cannot push.

## 5. Exam tips and common mistakes

- Friction opposes motion or the tendency of motion; decide its direction from the situation before writing equations.
- Use $F=\mu R$ only at limiting equilibrium or when the body is moving; when static and not limiting, $F\le\mu R$.
- Remember $R$ may not equal $mg$ when a force acts at an angle or the surface is inclined: $R=mg\cos\alpha$ on an incline.
- State the value of $g$ used, usually $9.8$ m/s² unless the question says otherwise.
- Check that the normal reaction is positive; if it becomes zero the body loses contact with the surface.
- Include units and a clear conclusion in context.
