**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 8 Integration (8.1–8.3)

## 1. Integration as the reverse of differentiation

The Fundamental Theorem of Calculus links differentiation and integration as inverse processes. For an indefinite integral, always include the constant of integration:

$$\int x^n\,dx=\frac{x^{n+1}}{n+1}+c\quad(n\ne-1).$$

You should also integrate standard functions and related sums, differences and constant multiples:

- $\int e^{kx}\,dx=\frac1k e^{kx}+c$
- $\int \frac1x\,dx=\ln|x|+c$
- $\int \sin kx\,dx=-\frac1k\cos kx+c$
- $\int \cos kx\,dx=\frac1k\sin kx+c$
- $\int \sec^2 kx\,dx=\frac1k\tan kx+c$

Use trigonometric identities before integrating: for example $\sin^2x=\frac12(1-\cos2x)$, $\cos^2 3x=\frac12(1+\cos6x)$ and $\tan^2x=\sec^2x-1$. Given $f'(x)$ and a point on the curve, integrate and use the point to find $c$.

## 2. Definite integrals

For a continuous function on $[a,b]$:

$$\int_a^b f(x)\,dx=F(b)-F(a),$$

where $F'(x)=f(x)$. This gives the signed area between the curve, the $x$-axis and the lines $x=a$ and $x=b$. Areas below the $x$-axis count as negative, so split the integral at each root when asked for total area.

## 3. Area between curves

The area between $y=f(x)$ and $y=g(x)$ from $x=a$ to $x=b$ is

$$\int_a^b\bigl(f(x)-g(x)\bigr)\,dx$$

when $f(x)\ge g(x)$ on the interval. Find intersection points first to determine the limits. If the curves cross inside the interval, split into separate integrals and take the absolute value of each area. Curves defined parametrically can also bound an area; change the limits to the parameter values and use $dx=\frac{dx}{dt}\,dt$.

**Worked example.** Find the area between $y=6x-x^2$ and $y=2x$. Intersections: $6x-x^2=2x\Rightarrow x(4-x)=0$, so $x=0$ and $x=4$. Since $6x-x^2\ge2x$ on $[0,4]$,

$$\int_0^4(4x-x^2)\,dx=\left[2x^2-\frac{x^3}{3}\right]_0^4=32-\frac{64}{3}=\frac{32}{3}.$$

## 4. Exam tips and common mistakes

- Include $+c$ for every indefinite integral.
- Use modulus signs in $\ln|x|$ for domains including negative $x$.
- Rewrite roots and fractions as powers before integrating.
- Check which curve is above the other before subtracting.
- Do not forget to change limits when substituting in a parametric integral.
