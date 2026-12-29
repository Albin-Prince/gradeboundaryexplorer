**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.8 H: Hyperbolic functions (H1–H2).

## 1. Definitions, domains and graphs

$$\sinh x=\frac{e^x-e^{-x}}2,\qquad \cosh x=\frac{e^x+e^{-x}}2,\qquad \tanh x=\frac{\sinh x}{\cosh x}.$$
$\sinh x$ has domain and range $\mathbb{R}$ and is odd. $\cosh x$ is even, has domain $\mathbb{R}$ and range $[1,\infty)$, with minimum $1$ at $x=0$. $\tanh x$ has domain $\mathbb{R}$, range $(-1,1)$ and horizontal asymptotes $y=\pm1$. The reciprocal functions are $\operatorname{sech}x=1/\cosh x$ (range $(0,1]$), $\operatorname{cosech}x=1/\sinh x$ ($x\ne0$, range $\mathbb{R}\setminus\{0\}$) and $\coth x=\cosh x/\sinh x$ ($x\ne0$, range $(-\infty,-1)\cup(1,\infty)$).

## 2. Derivatives and integrals

Know
$$\frac d{dx}\sinh x=\cosh x,\qquad \frac d{dx}\cosh x=\sinh x,\qquad \frac d{dx}\tanh x=\operatorname{sech}^2x.$$
The reciprocal derivatives follow by the chain or quotient rule: $\frac d{dx}\operatorname{sech}x=-\operatorname{sech}x\tanh x$, $\frac d{dx}\operatorname{cosech}x=-\operatorname{cosech}x\coth x$ and $\frac d{dx}\coth x=-\operatorname{cosech}^2x$. Standard integrals include $\int\sinh x\,dx=\cosh x+C$, $\int\cosh x\,dx=\sinh x+C$ and $\int\tanh x\,dx=\ln(\cosh x)+C$.

## 3. Worked example

Differentiate $y=\cosh^2(3x)$. Using the chain rule, $y'=2\cosh(3x)\cdot\sinh(3x)\cdot3=6\sinh(3x)\cosh(3x)=3\sinh(6x)$. Evaluate $\int_0^1\tanh x\,dx=\ln(\cosh1)-\ln(\cosh0)=\ln(\cosh1)$.

## 4. Exam tips

- Sketch the graphs and mark asymptotes for $\tanh$, $\operatorname{sech}$ and $\operatorname{cosech}$.
- Use $\cosh^2x-\sinh^2x=1$ to simplify before differentiating or integrating.
- Remember $\cosh x\ge1$ for real $x$, so equations such as $\cosh x=0$ have no real solution.

## 5. Common mistakes

- Writing $\frac d{dx}\cosh x=-\sinh x$; the minus sign belongs to $\cos x$, not $\cosh x$.
- Confusing the domain of $\operatorname{cosech}x$ with all real $x$.
- Forgetting the chain-rule factor in $\sinh(kx)$ or $\cosh(kx)$.
