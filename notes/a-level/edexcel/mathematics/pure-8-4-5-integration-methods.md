**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 8 Integration (8.4–8.5)

## 1. Integration as the limit of a sum

A definite integral is the limit of a sum of areas of strips as the strip width tends to zero:

$$\int_a^b f(x)\,dx=\lim_{\delta x\to0}\sum f(x)\,\delta x.$$

This definition explains why integration gives accumulated change and area. Numerical methods such as the trapezium rule (Topic 9) approximate this limit with a finite number of strips.

## 2. Integration by substitution

Substitution reverses the chain rule. Choose $u=g(x)$, find $du=g'(x)\,dx$, and replace every $x$-term. For definite integrals, change the limits to $u$-values.

Recognise integrals of the form

$$\int\frac{f'(x)}{f(x)}\,dx=\ln|f(x)|+c.$$

**Worked example.** Find $\int 2x(x^2+1)^3\,dx$. Let $u=x^2+1$, so $du=2x\,dx$. Then

$$\int u^3\,du=\frac{u^4}{4}+c=\frac{(x^2+1)^4}{4}+c.$$

For a definite integral such as $\int_0^1 x e^{x^2}\,dx$, let $u=x^2$, $du=2x\,dx$; the limits become $0$ and $1$, giving $\frac12\int_0^1 e^u\,du=\frac12(e-1)$.

## 3. Integration by parts

Integration by parts reverses the product rule:

$$\int u\frac{dv}{dx}\,dx=uv-\int v\frac{du}{dx}\,dx.$$

Choose $u$ as the factor that simplifies when differentiated; a common order of preference is logarithmic, algebraic, trigonometric, exponential. You may need to apply the rule twice, for example for $\int x^2 e^x\,dx$ or $\int e^x\sin x\,dx$. Reduction formulae are not required. The integral $\int\ln x\,dx$ is required: take $u=\ln x$, $dv=dx$ to get $x\ln x-x+c$.

**Worked example.** $\int x\cos x\,dx=x\sin x-\int\sin x\,dx=x\sin x+\cos x+c$.

## 4. Exam tips and common mistakes

- Change the limits when using substitution in a definite integral; do not substitute back and use the original limits incorrectly.
- Choose $u$ so that $\frac{du}{dx}$ is simpler than $u$.
- For definite integrals by parts, evaluate $uv$ at both limits and subtract the remaining integral.
- Remember the modulus in $\ln|f(x)|$.
- Check by differentiating your answer.
