**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.3 C: Matrices (C9–C11).

## 1. Eigenvalues and eigenvectors

An eigenvector $\mathbf{v}\ne\mathbf{0}$ of a square matrix $M$ satisfies $M\mathbf{v}=\lambda\mathbf{v}$ for some scalar eigenvalue $\lambda$. Rearranging gives $(M-\lambda I)\mathbf{v}=\mathbf{0}$. A non-zero solution exists only when $\det(M-\lambda I)=0$, the characteristic equation. Eigenvectors are found by solving $(M-\lambda I)\mathbf{v}=\mathbf{0}$ for each eigenvalue.

## 2. Determinants and diagonalisation

Row and column operations that add a multiple of one row or column to another do not change the determinant; swapping two rows or columns changes its sign. If $M$ has linearly independent eigenvectors forming the columns of $U$, and $D$ is the diagonal matrix of eigenvalues in the same order, then $M=UDU^{-1}$ and $M^n=UD^nU^{-1}$.

## 3. Worked example

For $M=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, $\det(M-\lambda I)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. For $\lambda=5$, $(M-5I)\mathbf{v}=0$ gives $-x+y=0$, so $\mathbf{v}=\begin{pmatrix}1\\1\end{pmatrix}$. For $\lambda=2$, $2x+y=0$, so $\mathbf{v}=\begin{pmatrix}1\\-2\end{pmatrix}$. Thus $U=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$ and $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$.

## 4. Geometric meaning

Eigenvectors give directions that are stretched (or reversed) by the transformation without rotation. An eigenvalue $\lambda$ scales lengths along that direction by $|\lambda|$; a negative eigenvalue reverses direction. A repeated eigenvalue may or may not give two independent eigenvectors.

## 5. Exam tips and common mistakes

- Solve $\det(M-\lambda I)=0$ accurately, including for $3\times3$ matrices.
- For each eigenvalue, find a non-zero eigenvector and check $M\mathbf{v}=\lambda\mathbf{v}$.
- Match column order of $U$ and diagonal order of $D$ in $M=UDU^{-1}$.
- Common mistakes: using $\det(\lambda I-M)$ with a sign slip, and choosing the zero vector as an eigenvector.
