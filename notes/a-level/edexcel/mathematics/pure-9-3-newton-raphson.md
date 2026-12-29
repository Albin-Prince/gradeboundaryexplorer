**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 9 Numerical methods (9.3)

## 1. Key facts

- The Newton-Raphson iteration is $x_{n+1}=x_n-\frac{f(x_n)}{f^{\prime}(x_n)}$, found from the tangent to the curve at $x_n$.
- Choose a starting value near the root where $f^{\prime}(x_n)$ is not zero. The method can fail if the tangent is horizontal or leads away from the root.
- Set up $f(x)$ and $f^{\prime}(x)$ explicitly before substituting, and iterate until the required accuracy.

## 2. Worked example

Solve $x^3-x-2=0$ using $x_0=1.5$. Here $f^{\prime}(x)=3x^2-1$. At $x_0=1.5$, $f(1.5)=-0.125$ and $f^{\prime}(1.5)=5.75$, so $x_1=1.5-\frac{-0.125}{5.75}\approx1.5217$. At $x_1$, $f(x_1)\approx0.0021$ and $f^{\prime}(x_1)\approx5.947$, so $x_2\approx1.5214$. The root is about 1.521 to 3 decimal places.

## 3. Exam tip

Use radians if the function involves trigonometry, and check $f^{\prime}(x_n)$ is not near zero.

## 4. Common mistake

Do not use $f(x_n)/f^{\prime}(x_n)$ with the wrong sign; the formula subtracts the fraction. A poor starting value may diverge or find another root.

## 5. Specification link

[Pearson Edexcel 9MA0 specification, Issue 4](https://qualifications.pearson.com/content/dam/pdf/A%20Level/Mathematics/2017/specification-and-sample-assesment/a-level-l3-mathematics-specification-issue4.pdf) — read the official content statement and guidance for this sub-point.
