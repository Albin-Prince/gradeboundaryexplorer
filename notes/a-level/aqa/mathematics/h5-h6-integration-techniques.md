**Specification:** AQA A-Level Mathematics 7357 — 3.9 H: Integration, H5–H6 (integration by substitution, integration by parts and partial fractions).

## 1. Integration by substitution

Substitution reverses the chain rule. Choose $u$ so that $\frac{du}{dx}$ appears in the integrand, then replace every $x$-term and $dx$:

$$
\int f(g(x))g'(x)\,dx=\int f(u)\,du.
$$

**Worked example.** Find $\int 2x(x^2+1)^3\,dx$. Let $u=x^2+1$, so $du=2x\,dx$:

$$
\int u^3\,du=\frac{u^4}{4}+c=\frac{(x^2+1)^4}{4}+c.
$$

For a definite integral, change the limits to $u$-values and evaluate in $u$, or substitute back to $x$ before using the original limits. For example, with $u=2x+1$, $x=\frac{u-1}{2}$ and $dx=\frac12du$.

## 2. Integration by parts

Integration by parts reverses the product rule:

$$
\int u\frac{dv}{dx}\,dx=uv-\int v\frac{du}{dx}\,dx.
$$

Choose $u$ as the factor that simplifies when differentiated and $dv$ as the factor you can integrate. A useful priority is logarithm, then inverse trigonometric function, then algebraic function, then trigonometric or exponential function.

**Worked example.** Find $\int x e^{2x}\,dx$. Let $u=x$ and $\frac{dv}{dx}=e^{2x}$, so $\frac{du}{dx}=1$ and $v=\frac12e^{2x}$:

$$
\int xe^{2x}\,dx=\frac12xe^{2x}-\int\frac12e^{2x}\,dx
=\frac12xe^{2x}-\frac14e^{2x}+c.
$$

For $\int \ln x\,dx$, take $u=\ln x$ and $dv=dx$: the result is $x\ln x-x+c$. Some integrals need a second application, such as $\int x^2\cos x\,dx$.

## 3. Partial fractions and logs

If the integrand is a rational function with a linear factor in the denominator, split it into partial fractions and integrate each term using $\int\frac{1}{ax+b}\,dx=\frac1a\ln|ax+b|+c$.

**Worked example.** Find $\int\frac{5x+1}{(x-1)(x+2)}\,dx$. From partial fractions,

$$
\frac{5x+1}{(x-1)(x+2)}=\frac{2}{x-1}+\frac{3}{x+2},
$$

so the integral is $2\ln|x-1|+3\ln|x+2|+c$. Combine logarithms if the answer is simpler, but keep absolute values and the constant.

## 4. Exam tips

- For substitution, write the derivative relationship explicitly and change limits for definite integrals.
- For integration by parts, label $u$ and $v$ clearly and keep the minus sign in the formula.
- Check by differentiating your answer.
- When the numerator degree is at least the denominator degree, divide first.

## 5. Common mistakes

- Forgetting to change $dx$ to $du$ and leaving mixed variables.
- Choosing $u$ so that the new integral is harder.
- Missing the minus sign in the integration by parts formula.
- Dropping the modulus signs in logarithmic integrals.
- Forgetting $+c$ at the end.
