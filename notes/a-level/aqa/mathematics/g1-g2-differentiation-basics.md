**Specification:** AQA A-Level Mathematics 7357 — 3.8 G: Differentiation, G1–G2.

## 1. The derivative

The derivative $f'(x)$ is the gradient of the tangent to $y=f(x)$ at a point. It is defined as the limit of the gradient of a chord:

$$
f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}.
$$

The derivative also represents an instantaneous rate of change, such as velocity as the rate of change of displacement. The second derivative $f''(x)$ is the rate of change of the gradient. Where $f''(x)<0$ the curve is concave; where $f''(x)>0$ it is convex. A point of inflection is where the concavity changes; a stationary point of inflection also has $f'(x)=0$.

## 2. Differentiation from first principles

For $f(x)=x^n$ with small positive integer $n$, expand $(x+h)^n$ using the binomial theorem, subtract $x^n$, divide by $h$, then let $h\to0$. For example, for $x^2$:

$$
\frac{(x+h)^2-x^2}{h}=\frac{2xh+h^2}{h}=2x+h\to2x.
$$

For $\sin x$ and $\cos x$, use the small-angle limits and addition formulae to show that $\frac{d}{dx}(\sin x)=\cos x$ and $\frac{d}{dx}(\cos x)=-\sin x$.

## 3. Standard derivatives

For any rational $n$:

$$
\frac{d}{dx}(x^n)=nx^{n-1}.
$$

Constant multiples, sums and differences differentiate term by term. The standard results for trigonometric and exponential functions are:

- $\frac{d}{dx}(\sin kx)=k\cos kx$ and $\frac{d}{dx}(\cos kx)=-k\sin kx$
- $\frac{d}{dx}(\tan kx)=k\sec^2 kx$
- $\frac{d}{dx}(e^{kx})=ke^{kx}$ and $\frac{d}{dx}(a^{kx})=k(\ln a)a^{kx}$
- $\frac{d}{dx}(\ln x)=\frac1x$

**Worked example.** Differentiate $y=3x^4-2\sqrt x+5e^{2x}$. Rewrite $\sqrt x=x^{1/2}$:

$$
\frac{dy}{dx}=12x^3-2\cdot\frac12x^{-1/2}+10e^{2x}=12x^3-\frac1{\sqrt x}+10e^{2x}.
$$

## 4. Exam tips and common mistakes

- Rewrite roots and fractions with negative exponents before differentiating.
- Remember the minus sign in the derivative of $\cos x$.
- For $a^{kx}$, do not forget the factor $\ln a$.
- Do not confuse $f''(x)$ with $(f'(x))^2$.
- At a point of inflection the second derivative is usually zero, but $f''(x)=0$ is not sufficient on its own; concavity must change.
