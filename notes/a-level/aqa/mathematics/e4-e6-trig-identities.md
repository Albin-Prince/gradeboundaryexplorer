**Specification:** AQA A-Level Mathematics 7357 — 3.6 E: Trigonometry, E4–E6 (reciprocal functions, identities and compound angles).

## 1. Reciprocal and inverse trigonometric functions

The reciprocal functions are

$$
\sec x=\frac1{\cos x},\qquad \csc x=\frac1{\sin x},\qquad \cot x=\frac{\cos x}{\sin x}=\frac1{\tan x}.
$$

Know their graphs, domains and ranges. For example, $\sec x$ has vertical asymptotes where $\cos x=0$ and range $(-\infty,-1]\cup[1,\infty)$. The inverse functions $\arcsin x$, $\arccos x$ and $\arctan x$ have principal ranges $[-\frac{\pi}{2},\frac{\pi}{2}]$, $[0,\pi]$ and $(-\frac{\pi}{2},\frac{\pi}{2})$ respectively. Their graphs are reflections of the restricted sine, cosine and tangent graphs in $y=x$.

## 2. Pythagorean identities

Starting from $\sin^2\theta+\cos^2\theta=1$, divide by $\cos^2\theta$ or $\sin^2\theta$ to obtain

$$
\sec^2\theta=1+\tan^2\theta,\qquad \csc^2\theta=1+\cot^2\theta.
$$

Also $\tan\theta=\dfrac{\sin\theta}{\cos\theta}$. Use these to simplify expressions and prove identities. When proving an identity, start with one side and transform it into the other, or work on both sides separately until they meet.

## 3. Compound and double angle formulae

The addition formulae are

$$
\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B,
$$
$$
\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B,
$$
$$
\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}.
$$

Setting $B=A$ gives the double angle formulae:

$$
\sin2A=2\sin A\cos A,\qquad
\cos2A=\cos^2A-\sin^2A=2\cos^2A-1=1-2\sin^2A,
$$
$$
\tan2A=\frac{2\tan A}{1-\tan^2A}.
$$

Choose the form of $\cos2A$ that matches what you need to eliminate.

## 4. The form $a\cos\theta+b\sin\theta$

Any expression $a\cos\theta+b\sin\theta$ can be written as $R\cos(\theta-\alpha)$ or $R\sin(\theta+\alpha)$, where $R=\sqrt{a^2+b^2}$. For $R\cos(\theta-\alpha)=R\cos\theta\cos\alpha+R\sin\theta\sin\alpha$, compare coefficients: $R\cos\alpha=a$ and $R\sin\alpha=b$, so $\tan\alpha=b/a$ with $\alpha$ in the correct quadrant. This form is useful for finding maximum and minimum values, since $R\cos(\theta-\alpha)$ lies between $-R$ and $R$.

**Worked example.** Write $3\cos\theta+4\sin\theta$ in the form $R\cos(\theta-\alpha)$. $R=\sqrt{9+16}=5$ and $\tan\alpha=\frac43$, so $\alpha\approx53.13^\circ$. Thus $3\cos\theta+4\sin\theta=5\cos(\theta-53.13^\circ)$, with maximum 5.

## 5. Exam tips and common mistakes

- Remember the sign pattern in $\cos(A\pm B)$: the sign is opposite to the bracket.
- Check the quadrant for $\alpha$ when using $R\cos(\theta-\alpha)$.
- Do not write $\sec x=1/\sin x$; match each reciprocal to the right function.
- When proving identities, do not assume the identity is true by working on both sides like an equation without justification.
- Check whether an exact value is simpler than a decimal.
