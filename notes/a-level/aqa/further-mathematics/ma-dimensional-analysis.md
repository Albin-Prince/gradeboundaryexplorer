**Specification:** AQA A-Level Further Mathematics 7367 — 3.3.1 MA: Dimensional analysis (MA1–MA2).

## 1. Dimensions

Every physical quantity has dimensions expressed as powers of mass $[M]$, length $[L]$ and time $[T]$. For example, velocity has $[LT^{-1}]$, acceleration $[LT^{-2}]$, force $[MLT^{-2}]$ and energy $[ML^2T^{-2}]$. Angles and trigonometric functions are dimensionless. An equation must be dimensionally consistent: every term added or equated must have the same dimensions.

## 2. Finding dimensions and checking equations

Use defining equations to build up dimensions. For example, pressure $=$ force/area gives $[MLT^{-2}]/[L^2]=[ML^{-1}T^{-2}]$. To check an equation such as $s=ut+\frac12at^2$, note that $[s]=[L]$, $[ut]=[LT^{-1}][T]=[L]$ and $[at^2]=[LT^{-2}][T^2]=[L]$, so the equation is consistent. Consistency is necessary but does not prove an equation is correct; dimensionless constants cannot be checked this way.

## 3. Predicting formulae

Assume a quantity is proportional to powers of relevant variables: for example, the period $T$ of a simple pendulum may depend on length $l$, acceleration due to gravity $g$ and mass $m$. Write $T=k l^a g^b m^c$. Comparing dimensions: $[T]=[L]^a[LT^{-2}]^b[M]^c$. Hence $c=0$, $a+b=0$ and $-2b=1$, so $b=-\frac12$, $a=\frac12$ and $T=k\sqrt{l/g}$. Dimensional analysis cannot determine the dimensionless constant $k$; for a simple pendulum $k=2\pi$ for small oscillations.

## 4. Exam tips

- Write dimensions in square brackets and compare powers of $M$, $L$ and $T$ separately.
- Remember that adding terms requires identical dimensions; multiplying or dividing combines dimensions.
- When predicting a formula, list only the variables likely to matter and state that the constant is dimensionless.

## 5. Common mistakes

- Forgetting that $g$ has dimensions $[LT^{-2}]$, not $[LT^{-1}]$.
- Treating dimensionless constants such as $\frac12$ or $\pi$ as carrying dimensions.
- Including an irrelevant variable such as mass and then assuming $c=0$ without showing the comparison.
