**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.3 C: Matrices (C5–C8).

## 1. Determinants

For $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $\det A=ad-bc$. For a $3\times3$ matrix, expand along a row or column using signs $+,-,+$. Geometrically, $|\det A|$ is the area (in 2D) or volume (in 3D) scale factor of the transformation. A negative determinant reverses orientation (a reflection).

## 2. Inverses and singular matrices

A matrix is singular if $\det A=0$; it has no inverse. If $\det A\ne0$, $A$ is non-singular and
$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$
for $2\times2$ matrices. For $3\times3$ matrices use cofactors, the adjugate and the determinant, or row operations. Properties include $(AB)^{-1}=B^{-1}A^{-1}$ and $(A^T)^{-1}=(A^{-1})^T$.

## 3. Three simultaneous equations

Write the system as $A\mathbf{x}=\mathbf{b}$. If $\det A\ne0$, the unique solution is $\mathbf{x}=A^{-1}\mathbf{b}$. If $\det A=0$, the system has either no solution or infinitely many solutions. Geometrically, three planes may meet at a unique point, meet in a line or plane, or have no common point.

## 4. Worked example

Solve $x+2y=5$, $3x-y=1$. Here $A=\begin{pmatrix}1&2\\3&-1\end{pmatrix}$, $\det A=-1-6=-7$, so
$$A^{-1}=-\frac17\begin{pmatrix}-1&-2\\-3&1\end{pmatrix},\qquad \mathbf{x}=A^{-1}\begin{pmatrix}5\\1\end{pmatrix}=\begin{pmatrix}1\\2\end{pmatrix}.$$
Check: $1+4=5$ and $3-2=1$.

## 5. Exam tips and common mistakes

- Compute the determinant first and state whether the matrix is singular.
- Check solutions in the original equations.
- Explain geometric meaning when a system has no unique solution.
- Common mistakes: omitting the sign pattern in a $3\times3$ determinant, and writing $A^{-1}$ with the wrong order of entries.
