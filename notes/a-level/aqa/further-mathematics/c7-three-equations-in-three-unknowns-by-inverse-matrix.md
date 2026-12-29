**Specification:** AQA A-Level Further Mathematics 7367 — Compulsory content, C7.

## Specification point

Specification content: Three equations in three unknowns by inverse matrix. The specification links this point to: Systems of equations and invariance; Determinants and inverses.

## Key facts and method

A matrix is singular if $\det A=0$; it has no inverse. If $\det A\ne0$, $A$ is non-singular and
$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$
for $2\times2$ matrices. For $3\times3$ matrices use cofactors, the adjugate and the determinant, or row operations. Properties include $(AB)^{-1}=B^{-1}A^{-1}$ and $(A^T)^{-1}=(A^{-1})^T$.

## Worked example

Solve $x+2y=5$, $3x-y=1$. Here $A=\begin{pmatrix}1&2\\3&-1\end{pmatrix}$, $\det A=-1-6=-7$, so
$$A^{-1}=-\frac17\begin{pmatrix}-1&-2\\-3&1\end{pmatrix},\qquad \mathbf{x}=A^{-1}\begin{pmatrix}5\\1\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}.$$
Check: $1+4=5$ and $3-2=1$.

## Exam tip and common mistake

**Exam tip:** Compute the determinant first and state whether the matrix is singular.

**Common mistake:** Common mistakes: omitting the sign pattern in a $3\times3$ determinant, and writing $A^{-1}$ with the wrong order of entries.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
