**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.8 H: Hyperbolic functions (H6–H7).

## 1. Core identities

From the definitions, $\cosh^2x-\sinh^2x=1$. Dividing by $\cosh^2x$ gives $1-\tanh^2x=\operatorname{sech}^2x$, and dividing by $\sinh^2x$ gives $\coth^2x-1=\operatorname{cosech}^2x$. Also $\tanh x=\frac{\sinh x}{\cosh x}$ and $\coth x=\frac{\cosh x}{\sinh x}$.

## 2. Double-angle identities

Setting $y=x$ in the addition identities gives
$$\cosh2x=\cosh^2x+\sinh^2x=2\cosh^2x-1=1+2\sinh^2x,$$
$$\sinh2x=2\sinh x\cosh x,\qquad \tanh2x=\frac{2\tanh x}{1+\tanh^2x}.$$
Note the sign differences from trigonometric identities: $\cosh^2x-\sinh^2x=1$, while $\cos^2x+\sin^2x=1$; the double-angle formula for $\cosh2x$ has plus signs.

## 3. Proofs and equations

To prove an identity, express both sides in terms of $e^x$ and $e^{-x}$, or work from one side using the identities above. For example, prove $\cosh2x-\cosh^2x=\sinh^2x$: from $\cosh2x=\cosh^2x+\sinh^2x$ the result is immediate. To solve equations such as $2\cosh^2x-5\sinh x-5=0$, use $\cosh^2x=1+\sinh^2x$ to get a quadratic in $\sinh x$.

## 4. Worked example

Solve $2\sinh^2x+5\cosh x=5$. Replace $\sinh^2x=\cosh^2x-1$: $2\cosh^2x+5\cosh x-7=0=(2\cosh x+7)(\cosh x-1)$. Since $\cosh x\ge1$, $\cosh x=1$, giving $x=0$.

## 5. Exam tips and common mistakes

- Use $\cosh^2x=1+\sinh^2x$ or $\sinh^2x=\cosh^2x-1$ to reduce equations to one function.
- Check solutions against the range of $\cosh x$ and the domain of $\tanh x$ or $\coth x$.
- Do not invent trigonometric-style sign changes; verify signs using definitions.
- Common mistakes: writing $\cosh^2x+\sinh^2x=1$, and forgetting that $\cosh x\ge1$ for real $x$.
