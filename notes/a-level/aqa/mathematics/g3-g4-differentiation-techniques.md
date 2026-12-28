**Specification:** AQA A-Level Mathematics 7357 — 3.8 G: Differentiation, G3–G4.

## 1. Tangents, normals and rates of change

To find the tangent at $x=a$, evaluate $m=f'(a)$ and use $y-f(a)=m(x-a)$. The normal is perpendicular to the tangent, so its gradient is $-1/m$ (when $m\ne0$). Differentiation also gives rates of change: if $V$ is the volume of a sphere, $\frac{dV}{dr}=4\pi r^2$ is the rate at which volume changes with radius.

## 2. Stationary points and curve sketching

Stationary points occur where $f'(x)=0$. Use the second derivative or a sign table to classify them:

- $f''(x)<0$: local maximum.
- $f''(x)>0$: local minimum.
- $f''(x)=0$: test further; it may be a point of inflection or a maximum/minimum.

A function is increasing where $f'(x)>0$ and decreasing where $f'(x)<0$ (on intervals). Solve $f'(x)=0$ and check the sign on each side. Points of inflection occur where concavity changes; check $f''(x)$ changes sign.

**Worked example.** Find and classify the stationary points of $f(x)=x^3-3x$. $f'(x)=3x^2-3=3(x-1)(x+1)$, so stationary points are at $x=\pm1$. $f''(x)=6x$: $f''(1)=6>0$ gives a local minimum at $(1,-2)$; $f''(-1)=-6<0$ gives a local maximum at $(-1,2)$.

## 3. Product, quotient and chain rules

$$
\frac{d}{dx}(uv)=u\frac{dv}{dx}+v\frac{du}{dx},
$$

$$
\frac{d}{dx}\left(\frac{u}{v}\right)=\frac{v\frac{du}{dx}-u\frac{dv}{dx}}{v^2},
$$

$$
\frac{d}{dx}f(g(x))=f'(g(x))g'(x).
$$

For connected rates of change, use the chain rule with time: $\frac{dV}{dt}=\frac{dV}{dr}\frac{dr}{dt}$. For inverse functions, $\frac{dy}{dx}=1\big/\frac{dx}{dy}$.

**Worked example.** Differentiate $y=x^2\sin x$. Product rule: $y'=2x\sin x+x^2\cos x$.

## 4. Exam tips and common mistakes

- Differentiate the inner function in the chain rule; do not leave out $g'(x)$.
- In the quotient rule, keep the numerator order $v\,du-u\,dv$.
- Check whether a stationary point is a maximum, minimum or inflection.
- For a normal, use the negative reciprocal of the tangent gradient.
- Use radians for trigonometric differentiation.
