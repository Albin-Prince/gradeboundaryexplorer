**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.2 B: Complex numbers (B8–B11).

## 1. De Moivre's theorem

For $\theta\in\mathbb{R}$ and $n\in\mathbb{Z}$, $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$. In exponential form this is $(e^{i\theta})^n=e^{in\theta}$. The theorem follows from the angle-addition formulae and extends to negative integer powers.

## 2. Multiple angles and series

Expand $(\cos\theta+i\sin\theta)^n$ by the binomial theorem and equate real and imaginary parts. For example, $\cos3\theta=4\cos^3\theta-3\cos\theta$ and $\sin3\theta=3\sin\theta-4\sin^3\theta$. For series such as $1+\cos\theta+\cos2\theta+\cdots+\cos n\theta$, take the real part of $1+e^{i\theta}+\cdots+e^{in\theta}$, a geometric series, and simplify.

## 3. Exponential form, roots and roots of unity

Euler's formula gives $e^{i\theta}=\cos\theta+i\sin\theta$ and $z=re^{i\theta}$. The $n$ distinct $n$th roots of $re^{i\theta}$ are
$$z_k=r^{1/n}\left(\cos\frac{\theta+2k\pi}{n}+i\sin\frac{\theta+2k\pi}{n}\right),\qquad k=0,1,\ldots,n-1.$$
They form a regular $n$-gon centred at the origin. The $n$th roots of unity are $e^{2k\pi i/n}$, with sum $0$ for $n>1$, and $\omega^n=1$ where $\omega=e^{2\pi i/n}$.

## 4. Worked example

Find the cube roots of $8e^{i\pi/2}$. Here $r=8$ and $\theta=\pi/2$, so the roots have modulus $2$ and arguments $\frac{\pi/2+2k\pi}{3}=\frac{\pi}{6},\frac{5\pi}{6},\frac{3\pi}{2}$. They form an equilateral triangle on a circle radius $2$.

## 5. Exam tips and common mistakes

- For geometric problems, place roots of unity symmetrically and use their equal moduli and equal angular spacing.
- Remember there are exactly $n$ distinct $n$th roots, with $k=0,\ldots,n-1$.
- Watch principal arguments and the sign of the argument.
- Do not assume all $n$th roots are real; use the full $2k\pi$ term.
