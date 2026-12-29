**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.1 A: Proof (A1).

## 1. Method of induction

To prove a statement $P(n)$ for all integers $n\ge n_0$: (1) prove the **base case** $P(n_0)$; (2) assume $P(k)$ is true for some $k\ge n_0$; (3) use that assumption to prove $P(k+1)$; (4) conclude by induction that $P(n)$ is true for all $n\ge n_0$. The assumption in step 2 is called the inductive hypothesis and must be used.

## 2. Sums of series

For a claim such as $\sum_{r=1}^n r^2=\frac{n(n+1)(2n+1)}{6}$, verify $n=1$. Assume the result for $n=k$ and add the next term:
$$\sum_{r=1}^{k+1} r^2=\frac{k(k+1)(2k+1)}{6}+(k+1)^2.$$
Factor out $(k+1)$ and simplify to $\frac{(k+1)(k+2)(2k+3)}{6}$, which is the required form with $n=k+1$.

## 3. Divisibility and matrices

For divisibility, write the inductive hypothesis as an explicit multiple, such as $f(k)=7M$ or $3M$. Then show $f(k+1)-f(k)$ is a multiple of the required number and add it back.

For matrices, assume $M^k=A$ and compute $M^{k+1}=M^kM=AM$; simplify using the given matrix or relation. For example, if $M=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, then $M^k=\begin{pmatrix}1&k\\0&1\end{pmatrix}$ and $M^{k+1}=M^kM=\begin{pmatrix}1&k+1\\0&1\end{pmatrix}$.

## 4. Exam tips

- Show the base case and the inductive step as separate, labelled parts.
- In divisibility proofs, state clearly what $f(k+1)-f(k)$ equals and why it is divisible.
- Keep the target form visible so your final simplification matches it.
- Mention $k\ge n_0$ in the inductive hypothesis.

## 5. Common mistakes

- Assuming the result for $n=k+1$ instead of proving it.
- Starting at $n=0$ when the statement requires $n\ge1$.
- Making algebra errors when factoring the induction step.
- Forgetting the final induction conclusion.
