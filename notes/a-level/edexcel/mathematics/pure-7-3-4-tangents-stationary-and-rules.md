**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 7 Differentiation (7.3–7.4)

## 1. Tangents, normals and rates of change

At $x=a$ on $y=f(x)$, the tangent gradient is $m=f'(a)$, so the tangent is $y-f(a)=m(x-a)$. The normal is perpendicular to the tangent, so its gradient is $-1/m$ (when $m\ne0$). Differentiation also gives rates of change: if $V$ is the volume of a sphere, $\frac{dV}{dr}=4\pi r^2$.

## 2. Stationary points, maxima and minima

Stationary points occur where $f'(x)=0$. Use the second derivative or a sign table:

- $f''(x)<0$: local maximum.
- $f''(x)>0$: local minimum.
- $f''(x)=0$: test further; it may be a maximum, minimum or point of inflection.

A function is increasing where $f'(x)>0$ and decreasing where $f'(x)<0$. Solve $f'(x)=0$, then check the sign of the derivative on each interval. A stationary point of inflection has $f'(x)=f''(x)=0$ and $f''(x)$ changes sign (for example $y=x^3$ at the origin).

**Worked example.** For $f(x)=x^3-3x$, $f'(x)=3x^2-3=3(x-1)(x+1)$, so stationary points occur at $x=\pm1$. Since $f''(x)=6x$, $x=1$ gives a minimum $(1,-2)$ and $x=-1$ gives a maximum $(-1,2)$.

## 3. Product, quotient and chain rules

$$\frac{d}{dx}(uv)=u\frac{dv}{dx}+v\frac{du}{dx},$$

$$\frac{d}{dx}\left(\frac{u}{v}\right)=\frac{v\frac{du}{dx}-u\frac{dv}{dx}}{v^2},$$

$$\frac{d}{dx}f(g(x))=f'(g(x))g'(x).$$

You must also differentiate $\sec x$, $\csc x$ and $\cot x$: $\frac{d}{dx}(\sec x)=\sec x\tan x$, $\frac{d}{dx}(\csc x)=-\csc x\cot x$ and $\frac{d}{dx}(\cot x)=-\csc^2 x$.

For inverse functions, $\frac{dy}{dx}=1\big/\frac{dx}{dy}$. For connected rates of change, chain the rates: $\frac{dV}{dt}=\frac{dV}{dr}\frac{dr}{dt}$.

## 4. Exam tips and common mistakes

- Differentiate the inner function in the chain rule; do not omit $g'(x)$.
- In the quotient rule keep the numerator order $v\,du-u\,dv$.
- Classify stationary points; do not assume every solution of $f'(x)=0$ is a maximum or minimum.
- For a normal, use the negative reciprocal of the tangent gradient.
- Use radians for expressions involving trigonometric derivatives.
