**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 2 Algebra and functions (2.8–2.9)

## 1. Composite and inverse functions

A function maps each input in its domain to exactly one output. For a composite function $fg(x)$, apply $g$ first and then $f$: $fg(x)=f(g(x))$. The domain of $fg$ is the set of $x$ in the domain of $g$ for which $g(x)$ is in the domain of $f$.

An inverse function $f^{-1}$ exists only for a one-to-one function. To find it, write $y=f(x)$, swap $x$ and $y$, and rearrange for $y$. The domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$. The graph of $y=f^{-1}(x)$ is the reflection of $y=f(x)$ in the line $y=x$. Also $f^{-1}f(x)=ff^{-1}(x)=x$ on the appropriate domains.

## 2. Worked example

Let $f(x)=2x+3$ for $x\in\mathbb{R}$ and $g(x)=x^2$ for $x\ge0$. Then

$$fg(x)=2x^2+3\quad(x\ge0),\qquad gf(x)=(2x+3)^2\quad(x\in\mathbb{R}).$$

For $f^{-1}$: $y=2x+3\Rightarrow x=\frac{y-3}{2}$, so $f^{-1}(x)=\frac{x-3}{2}$.

For $g(x)=x^2$ restricted to $x\ge0$, $g^{-1}(x)=\sqrt{x}$ for $x\ge0$.

## 3. Graph transformations

Starting from $y=f(x)$:

| Transformation | Effect |
| --- | --- |
| $y=af(x)$ | Vertical stretch by factor $a$; if $a<0$, also reflect in the $x$-axis |
| $y=f(x)+a$ | Vertical translation by $a$ |
| $y=f(x+a)$ | Horizontal translation by $-a$ (left for $a>0$) |
| $y=f(ax)$ | Horizontal stretch by factor $1/a$ |
| $y=f(-x)$ | Reflection in the $y$-axis |

Apply transformations in the correct order and be careful with combinations such as $y=2f(3x)$: stretch horizontally by factor $1/3$, then vertically by factor 2. For $y=f(-x)+1$, reflect in the $y$-axis and translate up 1.

## 4. Exam tips

- State the domain and range explicitly using set notation or inequalities.
- For $fg$, check whether the output of $g$ is allowed as input to $f$.
- Mark key points and asymptotes when sketching a transformation.
- Remember that a reflection in $y=x$ swaps coordinates.

## 5. Common mistakes

- Writing $fg(x)=f(x)g(x)$ instead of $f(g(x))$.
- Assuming every function has an inverse; check that it is one-to-one.
- Translating the wrong way for $f(x+a)$.
- Forgetting to restrict the domain of $f^{-1}$ to the range of $f$.
