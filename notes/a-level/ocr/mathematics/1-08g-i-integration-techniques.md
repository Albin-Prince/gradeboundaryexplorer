**Specification:** OCR A Level Mathematics A H240 — 1.08g–i Further integration techniques.

## 1. Key facts

**Substitution** reverses the chain rule: choose $u=f(x)$, so $dx=\frac{du}{f'(x)}$, and change the limits for a definite integral. **Integration by parts** reverses the product rule:

$$\int u\frac{dv}{dx}\,dx=uv-\int v\frac{du}{dx}\,dx.$$

For definite integrals, $\int_a^b u\,dv=[uv]_a^b-\int_a^b v\,du$. Choose $u$ from functions that simplify when differentiated, such as $\ln x$, $x$ or $x^2$. For $e^{kx}$, $\sin kx$ and $\cos kx$ products, apply parts twice and rearrange if the integral reappears.

## 2. Worked example

Find $\int x e^{2x}\,dx$. Let $u=x$, $\frac{dv}{dx}=e^{2x}$, so $\frac{du}{dx}=1$ and $v=\frac12e^{2x}$:

$$\int x e^{2x}\,dx=\frac12xe^{2x}-\int\frac12e^{2x}\,dx=\frac12xe^{2x}-\frac14e^{2x}+c.$$

For $\int \frac{2x}{x^2+1}\,dx$, let $u=x^2+1$, $du=2x\,dx$, giving $\ln(x^2+1)+c$.

## 3. Exam tips

- Change limits when substituting in a definite integral.
- Write down $u$ and $dv/dx$ explicitly for parts.
- Check by differentiating the answer.

## 4. Common mistakes

- Forgetting to substitute $dx$ in terms of $du$.
- Forgetting to change the limits.
- Choosing $u$ so that the new integral is harder.
- Dropping the constant $c$.

## 5. Specification link

OCR H240, 1.08g–i; integration.
