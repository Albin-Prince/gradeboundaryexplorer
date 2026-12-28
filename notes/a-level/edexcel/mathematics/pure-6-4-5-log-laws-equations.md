**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 6 Exponentials and logarithms (6.4–6.5)

## 1. Laws of logarithms

For $a>0$, $a\ne1$ and $x,y>0$:

$$\log_a(xy)=\log_a x+\log_a y,\qquad \log_a\left(\frac{x}{y}\right)=\log_a x-\log_a y,\qquad \log_a(x^k)=k\log_a x.$$

Also $\log_a\frac1x=-\log_a x$ and $\log_a\sqrt x=\frac12\log_a x$. The change-of-base formula is

$$\log_a x=\frac{\log_b x}{\log_b a},$$

so for example $\log_3 7=\frac{\ln7}{\ln3}$.

## 2. Solving exponential equations

To solve an equation such as $3^{2x-1}=5$, take logarithms of both sides:

$$(2x-1)\ln3=\ln5\Rightarrow 2x-1=\frac{\ln5}{\ln3}\Rightarrow x=\frac12\left(1+\frac{\ln5}{\ln3}\right)\approx1.232.$$

When both sides have powers of the same base, equate the exponents. For equations that are quadratic in $a^x$, substitute $u=a^x$ (with $u>0$), solve, and reject any negative root.

## 3. Solving logarithmic equations

Combine logarithms using the laws, then rewrite in exponential form. For example, solve $\log_2(x+3)+\log_2(x-1)=3$:

$$\log_2((x+3)(x-1))=3\Rightarrow (x+3)(x-1)=8.$$

This gives $x^2+2x-11=0$, so $x=-1\pm2\sqrt3$. Check both answers in the original equation: $x=-1-2\sqrt3\approx-4.46$ makes $x+3<0$, so it is rejected. The only solution is $x=-1+2\sqrt3\approx2.46$.

## 4. Worked example

Solve $2\ln x-\ln(x+2)=1$. Combine logs:

$$\ln\left(\frac{x^2}{x+2}\right)=1\Rightarrow \frac{x^2}{x+2}=e.$$

So $x^2-ex-2e=0$, giving $x=\frac{e\pm\sqrt{e^2+8e}}{2}$. Since $x>0$, keep $x=\frac{e+\sqrt{e^2+8e}}{2}\approx3.22$.

## 5. Exam tips and common mistakes

- Check that every logarithm's argument is positive before keeping a solution.
- Use $\ln$ with $e$, and change of base when bases differ.
- Apply log laws in both directions: combine logs to solve, or split logs to differentiate.
- Do not write $\log(x+y)=\log x+\log y$ or $\log(x-y)=\log x-\log y$.
- Remember $k\log x=\log(x^k)$, not $(\log x)^k$.
