**Specification:** AQA A-Level Further Mathematics 7367 — Compulsory content, C11.

## Specification point

Specification content: Diagonalisation and powers of a matrix. The specification links this point to: Diagonalisation and the Cayley-Hamilton theorem.

## Key facts and method

Row and column operations that add a multiple of one row or column to another do not change the determinant; swapping two rows or columns changes its sign. If $M$ has linearly independent eigenvectors forming the columns of $U$, and $D$ is the diagonal matrix of eigenvalues in the same order, then $M=UDU^{-1}$ and $M^n=UD^nU^{-1}$.

## Worked example

For $M=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, $\det(M-\lambda I)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. For $\lambda=5$, $(M-5I)\mathbf{v}=0$ gives $-x+y=0$, so $\mathbf{v}=\begin{pmatrix}1\\1\end{pmatrix}$. For $\lambda=2$, $2x+y=0$, so $\mathbf{v}=\begin{pmatrix}1\\-2\end{pmatrix}$. Thus $U=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$ and $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$.

## Exam tip and common mistake

**Exam tip:** Solve $\det(M-\lambda I)=0$ accurately, including for $3\times3$ matrices.

**Common mistake:** Match column order of $U$ and diagonal order of $D$ in $M=UDU^{-1}$.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
