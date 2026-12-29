**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.3 C: Matrices (C1–C4).

## 1. Matrix arithmetic

Matrices can be added or subtracted when they have the same dimensions. To multiply $AB$, the number of columns of $A$ must equal the number of rows of $B$; in general $AB\ne BA$. Multiplying by a scalar multiplies every entry. The zero matrix $O$ satisfies $A+O=A$, and the identity matrix $I$ satisfies $AI=IA=A$.

## 2. Transformations in 2D and 3D

A $2\times2$ matrix acts on a position vector $\begin{pmatrix}x\\y\end{pmatrix}$. Standard matrices include:
$$\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}\text{ (anticlockwise rotation)},\quad \begin{pmatrix}1&0\\0&-1\end{pmatrix}\text{ (reflection in }x\text{-axis)}.$$
Successive transformations are represented by matrix multiplication in the order applied: applying $A$ then $B$ gives $BA$. In 3D, the specification restricts transformations to reflection in $x=0$, $y=0$ or $z=0$, or rotation about one coordinate axis.

## 3. Invariant points and lines

A point $x$ is invariant if $Mx=x$. For a line to be invariant, every point on it is mapped to a point on the same line (not necessarily fixed individually). Solve $(M-I)x=0$ for fixed points; for invariant lines, check the image of a general point on the line. A rotation about the origin has only the origin fixed unless the angle is $0$ or $2\pi$.

## 4. Worked example

For $M=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, $M$ represents a $90^\circ$ anticlockwise rotation. Fixed points satisfy $(M-I)x=0$, whose only solution is the origin. There are no invariant lines through the origin mapped to themselves pointwise; the whole plane is rotated.

## 5. Exam tips and common mistakes

- Check dimensions before multiplying.
- Multiply matrices in the reverse order of the word description for successive transformations.
- Use eigenvalues/eigenvectors (C10) for invariant lines through the origin.
- Common mistakes: assuming $AB=BA$, and treating an invariant line as pointwise fixed.
