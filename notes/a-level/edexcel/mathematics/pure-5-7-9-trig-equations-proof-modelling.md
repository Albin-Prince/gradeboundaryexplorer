**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 5 Trigonometry (5.7–5.9)

## 1. Solving trigonometric equations

Solve equations such as $\sin2x=\frac12$, $\cos^2x-\cos x=0$ or $\tan x=\sqrt3$ over a given interval. Steps:

1. Rearrange or factorise; for quadratic equations in $\sin x$, $\cos x$ or $\tan x$, factorise or use substitution.
2. Find all solutions inside the interval, using periodicity and symmetry. For $\sin2x$, first find solutions in the doubled interval, then divide by 2.
3. Check each solution satisfies the original equation and lies in the stated range.

For example, $\sin2x=\frac12$ for $0\le x\le360^\circ$ gives $2x=30^\circ,150^\circ,390^\circ,510^\circ$, so $x=15^\circ,75^\circ,195^\circ,255^\circ$.

## 2. Proofs with trigonometric identities

To prove an identity, transform one side into the other using known identities. For example, prove $\frac{\sin3x}{\sin x}=3-4\sin^2x$:

$$\sin3x=\sin(2x+x)=\sin2x\cos x+\cos2x\sin x=2\sin x\cos^2x+(1-2\sin^2x)\sin x.$$

Using $\cos^2x=1-\sin^2x$:

$$\sin3x=\sin x(2(1-\sin^2x)+1-2\sin^2x)=\sin x(3-4\sin^2x),$$

so dividing by $\sin x$ (for $\sin x\ne0$) gives the required identity.

## 3. Trigonometry in context

Trigonometric functions model periodic situations: tides, hours of daylight, seasonal temperature, Ferris wheels and alternating voltages. A common model is

$$y=A\sin(\omega t+\alpha)+k\quad\text{or}\quad y=A\cos(\omega t+\alpha)+k.$$

Interpret each parameter: $|A|$ is the amplitude, $k$ the vertical shift (mean value), period $T=\frac{360^\circ}{\omega}$ or $\frac{2\pi}{\omega}$, and $\alpha$ a phase shift. Use the model to predict values and comment on whether a sine curve is a reasonable fit. In mechanics and vectors, trigonometry resolves forces and velocities into components.

## 4. Worked example

A tide height in metres is modelled by $h=3+2\sin(30t)$ where $t$ is hours after midnight. The maximum height is $3+2=5$ m when $\sin(30t)=1$, and the period is $360/30=12$ hours, matching a semi-diurnal tide.

## 5. Exam tips

- Write down the transformed interval before solving an equation in $2x$ or $x+30^\circ$.
- Apply the exact value and symmetry rules systematically.
- In identity proofs, include the restriction if dividing by a trigonometric expression.
- Interpret model parameters in context and state the period with units.

## 6. Common mistakes

- Solving for $2x$ and forgetting to divide all solutions by 2.
- Assuming $\sin^{-1}(\sin x)=x$ for every $x$.
- Ignoring extra solutions from periodicity.
- Using degrees in a model with $\pi$-based frequency.
