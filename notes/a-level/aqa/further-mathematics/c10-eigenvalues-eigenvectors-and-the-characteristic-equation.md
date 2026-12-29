**Specification:** AQA A-Level Further Mathematics 7367 — Compulsory content, C10.

## Specification point

Specification content: Eigenvalues, eigenvectors and the characteristic equation. The specification links this point to: Eigenvalues and eigenvectors.

## Key facts and method

An eigenvector $\mathbf{v}\ne\mathbf{0}$ of a square matrix $M$ satisfies $M\mathbf{v}=\lambda\mathbf{v}$ for some scalar eigenvalue $\lambda$. Rearranging gives $(M-\lambda I)\mathbf{v}=\mathbf{0}$. A non-zero solution exists only when $\det(M-\lambda I)=0$, the characteristic equation. Eigenvectors are found by solving $(M-\lambda I)\mathbf{v}=\mathbf{0}$ for each eigenvalue.

## Worked example

For $M=\begin{pmatrix}4&1\\2&3\end{pmatrix}$, $\det(M-\lambda I)=(4-\lambda)(3-\lambda)-2=\lambda^2-7\lambda+10=(\lambda-5)(\lambda-2)$. For $\lambda=5$, $(M-5I)\mathbf{v}=0$ gives $-x+y=0$, so $\mathbf{v}=\begin{pmatrix}1\\1\end{pmatrix}$. For $\lambda=2$, $2x+y=0$, so $\mathbf{v}=\begin{pmatrix}1\\-2\end{pmatrix}$. Thus $U=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$ and $D=\begin{pmatrix}5&0\\0&2\end{pmatrix}$.

## Exam tip and common mistake

**Exam tip:** For each eigenvalue, find a non-zero eigenvector and check $M\mathbf{v}=\lambda\mathbf{v}$.

**Common mistake:** Common mistakes: using $\det(\lambda I-M)$ with a sign slip, and choosing the zero vector as an eigenvector.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
