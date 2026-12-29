**Specification:** AQA A-Level Further Mathematics 7367 — Compulsory content, E6.

## Specification point

Specification content: The two standard inverse-trigonometric integrals and substitutions. The specification links this point to: Calculus with inverse trigonometric functions.

## Key facts and method

Know
$$\frac d{dx}\arcsin x=\frac1{\sqrt{1-x^2}},\qquad \frac d{dx}\arccos x=-\frac1{\sqrt{1-x^2}},\qquad \frac d{dx}\arctan x=\frac1{1+x^2}.$$
Corresponding standard integrals are
$$\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C,\qquad \int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C.$$

Use $x=a\sin\theta$ for $\sqrt{a^2-x^2}$, $x=a\tan\theta$ for $a^2+x^2$, and $x=a\sec\theta$ for $\sqrt{x^2-a^2}$. Change the limits and include $dx=a\cos\theta\,d\theta$ (or corresponding). Simplify using $1-\sin^2\theta=\cos^2\theta$ and $1+\tan^2\theta=\sec^2\theta$, then integrate in $\theta$ and substitute back or evaluate limits.

## Worked example

Find $\int_0^1\frac{dx}{\sqrt{4-x^2}}$. This is $\left[\arcsin\frac x2\right]_0^1=\arcsin\frac12-0=\frac\pi6$. For $\int\frac{x}{x^2+4}\,dx$, substitute $u=x^2+4$: $\frac12\ln(x^2+4)+C$.

## Exam tip and common mistake

**Exam tip:** Match the constant $a$ in standard integrals: $\int\frac{dx}{9+x^2}=\frac13\arctan\frac x3+C$.

**Common mistake:** For definite integrals with substitutions, change the limits or substitute back before evaluating.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
