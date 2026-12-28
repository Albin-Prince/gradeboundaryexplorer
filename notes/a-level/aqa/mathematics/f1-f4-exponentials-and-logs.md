**Specification:** AQA A-Level Mathematics 7357 — 3.7 F: Exponentials and logarithms, F1–F4.

## 1. Exponential functions

For a positive base $a$, the function $a^x$ is defined for all real $x$; its graph passes through $(0,1)$ and has the positive x-axis as a horizontal asymptote. If $a>1$ the function is increasing; if $0<a<1$ it is decreasing. The special base $e\approx2.71828$ gives the function $e^x$, whose gradient is equal to its value: $\frac{d}{dx}(e^x)=e^x$.

More generally, $\frac{d}{dx}(e^{kx})=ke^{kx}$. This property explains why exponential models describe quantities whose rate of change is proportional to their current size.

## 2. Logarithms

The logarithm $\log_a x$ is the inverse of $a^x$: $y=\log_a x$ means $a^y=x$, for $a>0$, $a\ne1$ and $x>0$. The graph of $y=\log_a x$ is the reflection of $y=a^x$ in the line $y=x$. It passes through $(1,0)$ and has the y-axis as a vertical asymptote.

The natural logarithm is $\ln x=\log_e x$. It is the inverse of $e^x$: $\ln(e^x)=x$ and $e^{\ln x}=x$ for $x>0$. The graph of $y=\ln x$ has the y-axis as a vertical asymptote and is defined only for $x>0$.

## 3. Laws of logarithms

For $x>0$, $y>0$ and any real $k$:

$$
\log_a(xy)=\log_a x+\log_a y,\qquad
\log_a\frac{x}{y}=\log_a x-\log_a y,\qquad
\log_a(x^k)=k\log_a x.
$$

Also $\log_a a=1$, $\log_a1=0$, $\log_a(1/x)=-\log_a x$ and $\log_a\sqrt x=\frac12\log_a x$. The change-of-base formula is $\log_a x=\frac{\log_b x}{\log_b a}$.

**Worked example.** Solve $3^{2x}=7$. Take logs: $2x\ln3=\ln7$, so $x=\frac{\ln7}{2\ln3}\approx0.8856$.

## 4. Simplifying and checking

Use log laws to combine or split expressions. When solving equations, check that any proposed solution makes every logarithm argument positive. Remember that $\ln(x+y)$ cannot be simplified to $\ln x+\ln y$; the addition law applies only to the log of a product.

## 5. Exam tips and common mistakes

- The output of a logarithm can be negative, but its input must be positive.
- Do not write $\log(x+y)=\log x+\log y$ or $\log x\log y=\log(xy)$.
- Use $\ln$ consistently when differentiating or integrating expressions with $e^x$.
- When taking logs of both sides, apply the log to the whole side.
- Give exact answers unless a decimal is requested.
