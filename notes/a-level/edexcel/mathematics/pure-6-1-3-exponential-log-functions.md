**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 6 Exponentials and logarithms (6.1–6.3)

## 1. Exponential functions

The function $f(x)=a^x$ with $a>0$ has domain $\mathbb{R}$ and range $y>0$. Its graph passes through $(0,1)$ and has the $x$-axis as a horizontal asymptote. If $a>1$ the graph increases; if $0<a<1$ it decreases. The number $e\approx2.71828$ is the base of the natural exponential function $e^x$.

The graph of $y=e^{ax+b}+c$ is a transformation of $y=e^x$: a horizontal translation, a stretch in the $x$-direction, a vertical stretch and a vertical translation by $c$. The horizontal asymptote moves to $y=c$.

## 2. Why exponential models occur

The gradient of $e^{kx}$ is $k e^{kx}$, so the rate of change of $y=e^{kx}$ is proportional to $y$ itself. This is the defining feature of exponential growth and decay: the larger the quantity, the faster it changes. For example, a population growing without limits has a rate of increase proportional to its current size.

## 3. Logarithms

The logarithm is the inverse of the exponential:

$$y=\log_a x\iff a^y=x,\qquad a>0,\ a\ne1,\ x>0.$$

The graph of $y=\log_a x$ passes through $(1,0)$, has domain $x>0$ and a vertical asymptote at $x=0$. It is the reflection of $y=a^x$ in the line $y=x$. The natural logarithm is $\ln x=\log_e x$; the common logarithm is $\log x=\log_{10}x$.

In particular, $\log_a 1=0$, $\log_a a=1$, $\log_a a^x=x$ and $a^{\log_a x}=x$ for $x>0$.

## 4. Solving simple equations

Solve $e^{ax+b}=p$ by taking natural logarithms: $ax+b=\ln p$, so $x=(\ln p-b)/a$. Solve $\ln(ax+b)=q$ by exponentiating: $ax+b=e^q$, so $x=(e^q-b)/a$. Always check the original equation is defined.

**Worked example.** Solve $e^{2x-1}=5$. Take logs: $2x-1=\ln5$, so $x=\frac12(1+\ln5)\approx1.305$.

## 5. Exam tips and common mistakes

- Know the shape and asymptote for both $a>1$ and $0<a<1$.
- State the domain $x>0$ whenever you write a logarithm.
- A logarithm can be negative; its input must be positive.
- Do not write $\log_a(x+y)=\log_a x+\log_a y$.
- Sketch the graph before solving an inequality such as $e^x>k$.
