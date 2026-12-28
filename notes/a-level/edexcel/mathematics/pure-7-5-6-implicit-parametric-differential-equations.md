**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 7 Differentiation (7.5–7.6)

## 1. Implicit differentiation

When a curve is given implicitly by $F(x,y)=0$, differentiate every term with respect to $x$, treating $y$ as a function of $x$. By the chain rule, $\frac{d}{dx}(y^n)=ny^{n-1}\frac{dy}{dx}$. Then make $\frac{dy}{dx}$ the subject.

**Worked example.** Differentiate $x^2+y^2=25$.

$$2x+2y\frac{dy}{dx}=0\Rightarrow\frac{dy}{dx}=-\frac{x}{y}.$$

To find the tangent at $(3,4)$, the gradient is $-\frac34$, so the tangent is $y-4=-\frac34(x-3)$. The normal gradient is $\frac43$.

For more complex terms, apply the product or chain rule carefully, for example $\frac{d}{dx}(xy^2)=y^2+2xy\frac{dy}{dx}$ and $\frac{d}{dx}(\sin y)=\cos y\frac{dy}{dx}$.

## 2. Parametric differentiation

If $x=x(t)$ and $y=y(t)$, then

$$\frac{dy}{dx}=\frac{dy/dt}{dx/dt},\qquad \frac{d^2y}{dx^2}=\frac{\frac{d}{dt}\left(\frac{dy}{dx}\right)}{dx/dt}.$$

Find tangents and normals at a given parameter value by evaluating $x$, $y$ and $\frac{dy}{dx}$ at $t=t_0$, then using $y-y_0=m(x-x_0)$.

**Worked example.** For $x=t^2$, $y=t^3-3t$, $\frac{dy}{dx}=\frac{3t^2-3}{2t}$. At $t=2$, $x=4$, $y=2$ and the gradient is $\frac{12-3}{4}=\frac94$.

## 3. Constructing differential equations

A differential equation links an unknown function to its derivative. Translate the given rate statement into symbols, choose variables, state any proportionality constant, and include given initial conditions.

**Example.** The rate of decrease of the radius of a circular stain is inversely proportional to the square of its radius:

$$\frac{dr}{dt}=-\frac{k}{r^2}\quad(k>0).$$

If the radius is $r_0$ at $t=0$, this equation determines $r$ at later times once $k$ is known. In context, explain what each variable means and include units.

## 4. Exam tips and common mistakes

- Include $\frac{dy}{dx}$ whenever differentiating a term containing $y$.
- For parametric curves, substitute the parameter value into $x$, $y$ and the gradient before forming the tangent.
- Use the negative reciprocal of the tangent gradient for a normal.
- Define variables and state proportionality constants in differential-equation models.
- Check signs: "decreasing" or "decay" means a negative rate.
