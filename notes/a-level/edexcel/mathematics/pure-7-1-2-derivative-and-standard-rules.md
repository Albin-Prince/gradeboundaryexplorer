**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 7 Differentiation (7.1–7.2)

## 1. The derivative and its meaning

The derivative $f'(x)$ is the gradient of the tangent to $y=f(x)$ at a general point. It is defined as the limit of the gradient of a chord:

$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}.$$

The derivative is also the instantaneous rate of change of $y$ with respect to $x$: for example, velocity is the rate of change of displacement. The second derivative $f''(x)$ is the rate of change of the gradient. Where $f''(x)>0$ the curve is convex; where $f''(x)<0$ it is concave. A point of inflection is where the concavity changes, so $f''(x)$ changes sign.

You should be able to sketch the gradient function $y=f'(x)$ from the graph of $y=f(x)$, marking where the gradient is zero, positive or negative.

## 2. Differentiation from first principles

For $f(x)=x^2$, expand and simplify before letting $h\to0$:

$$\frac{(x+h)^2-x^2}{h}=\frac{2xh+h^2}{h}=2x+h\to2x.$$

For $f(x)=x^3$, $(x+h)^3-x^3=3x^2h+3xh^2+h^3$, so the limit is $3x^2$. You should also be able to derive the derivatives of $\sin x$ and $\cos x$ from first principles using the small-angle results $\sin h\approx h$ and $\cos h\approx1-\frac12h^2$.

## 3. Standard derivatives

For any rational $n$:

$$\frac{d}{dx}(x^n)=nx^{n-1}.$$

Constant multiples, sums and differences differentiate term by term. Learn:

- $\frac{d}{dx}(e^{kx})=ke^{kx}$ and $\frac{d}{dx}(a^{kx})=k(\ln a)a^{kx}$
- $\frac{d}{dx}(\sin kx)=k\cos kx$ and $\frac{d}{dx}(\cos kx)=-k\sin kx$
- $\frac{d}{dx}(\tan kx)=k\sec^2 kx$
- $\frac{d}{dx}(\ln x)=\frac1x$

**Worked example.** Differentiate $y=3x^4-2\sqrt x+5e^{2x}+\ln x$. Rewrite $\sqrt x=x^{1/2}$:

$$\frac{dy}{dx}=12x^3-\frac1{\sqrt x}+10e^{2x}+\frac1x.$$

## 4. Exam tips and common mistakes

- Rewrite roots and fractions with negative or fractional exponents before differentiating.
- Remember the minus sign in the derivative of $\cos x$.
- For $a^{kx}$, do not forget the factor $\ln a$.
- Do not confuse $f''(x)$ with $(f'(x))^2$.
- Check the sign of $f''(x)$ on both sides of a possible inflection point.
