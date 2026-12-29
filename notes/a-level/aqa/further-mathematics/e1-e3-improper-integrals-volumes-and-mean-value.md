**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.5 E: Further calculus (E1–E3).

## 1. Improper integrals

An improper integral has an infinite limit of integration or an integrand undefined at a point in the interval. Replace the problematic limit by a variable and take a limit, or split at an interior discontinuity. For example,
$$\int_1^\infty\frac1{x^2}\,dx=\lim_{b\to\infty}\left[-\frac1x\right]_1^b=1.$$
An improper integral converges when the limit is finite; otherwise it diverges. Use partial fractions or substitutions to find antiderivatives before taking limits.

## 2. Volumes of revolution

Rotating $y=f(x)$ about the $x$-axis between $x=a$ and $x=b$ gives
$$V=\pi\int_a^b y^2\,dx.$$
For a curve given parametrically $x=f(t)$, $y=g(t)$, use $V=\pi\int y^2\frac{dx}{dt}\,dt$ with the corresponding $t$-limits. Derive the formula from circular slices of thickness $dx$ and radius $y$; add or subtract volumes when regions overlap or have holes.

## 3. Mean value of a function

The mean value of $f(x)$ on $[a,b]$ is
$$\bar f=\frac1{b-a}\int_a^b f(x)\,dx.$$
It represents the height of a rectangle with the same area as the region under the curve. For trigonometric functions, the mean over a full period is zero for sine and cosine.

## 4. Worked example

Find the volume generated when $y=\sqrt x$ for $0\le x\le4$ is rotated about the $x$-axis. $V=\pi\int_0^4 x\,dx=\pi\left[\frac{x^2}2\right]_0^4=8\pi$. The mean value of $\sqrt x$ on $[0,4]$ is $\frac14\cdot\frac23[x^{3/2}]_0^4=\frac14\cdot\frac{16}3=\frac43$.

## 5. Exam tips and common mistakes

- Write improper integrals as limits before evaluating.
- Square the whole expression for $y^2$; do not square each term separately.
- Check units and whether a region lies below the axis; volumes use $y^2$, so signs disappear.
- Common mistakes: forgetting the $\pi$, and using $\int y\,dx$ for volume.
