**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.5 E: Further calculus (E4–E6).

## 1. Partial fractions with quadratic factors

For a denominator containing an irreducible quadratic $ax^2+c$, include a linear numerator: $\frac{Px+Q}{ax^2+c}$. For example decompose $\frac{1}{(x+1)(x^2+1)}=\frac{A}{x+1}+\frac{Bx+C}{x^2+1}$. Integrate $\frac{2x}{x^2+1}$ as $\ln(x^2+1)$ and $\frac{1}{x^2+1}$ as $\arctan x$. Always check whether the quadratic can be completed to a square.

## 2. Inverse trigonometric derivatives and integrals

Know
$$\frac d{dx}\arcsin x=\frac1{\sqrt{1-x^2}},\qquad \frac d{dx}\arccos x=-\frac1{\sqrt{1-x^2}},\qquad \frac d{dx}\arctan x=\frac1{1+x^2}.$$
Corresponding standard integrals are
$$\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C,\qquad \int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C.$$

## 3. Trigonometric substitutions

Use $x=a\sin\theta$ for $\sqrt{a^2-x^2}$, $x=a\tan\theta$ for $a^2+x^2$, and $x=a\sec\theta$ for $\sqrt{x^2-a^2}$. Change the limits and include $dx=a\cos\theta\,d\theta$ (or corresponding). Simplify using $1-\sin^2\theta=\cos^2\theta$ and $1+\tan^2\theta=\sec^2\theta$, then integrate in $\theta$ and substitute back or evaluate limits.

## 4. Worked example

Find $\int_0^1\frac{dx}{\sqrt{4-x^2}}$. This is $\left[\arcsin\frac x2\right]_0^1=\arcsin\frac12-0=\frac\pi6$. For $\int\frac{x}{x^2+4}\,dx$, substitute $u=x^2+4$: $\frac12\ln(x^2+4)+C$.

## 5. Exam tips and common mistakes

- Check degree of numerator before choosing a partial-fraction form; divide first if improper.
- Match the constant $a$ in standard integrals: $\int\frac{dx}{9+x^2}=\frac13\arctan\frac x3+C$.
- For definite integrals with substitutions, change the limits or substitute back before evaluating.
- Common mistakes: missing the factor $a$ from $dx$, and dropping the minus sign in $\arccos x$.
