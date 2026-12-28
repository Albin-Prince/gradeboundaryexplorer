**Specification:** AQA A-Level Mathematics 7357 — 3.11 J: Vectors, J1–J3 (vectors in two and three dimensions, magnitude and direction, geometric and algebraic operations).

## 1. Vectors and notation

A **vector** has both magnitude and direction; a **scalar** has magnitude only. In two dimensions a vector is written as a column vector or in component form:

$$
\mathbf a=\overrightarrow{AB}=\begin{pmatrix}x\\y\end{pmatrix}=x\mathbf i+y\mathbf j,
$$

and in three dimensions $\mathbf a=x\mathbf i+y\mathbf j+z\mathbf k$. The magnitude of a two-dimensional vector is $|\mathbf a|=\sqrt{x^2+y^2}$; in three dimensions $|\mathbf a|=\sqrt{x^2+y^2+z^2}$.

A **unit vector** has magnitude 1: $\hat{\mathbf a}=\frac{\mathbf a}{|\mathbf a|}$. The direction of a two-dimensional vector can be given as an angle $\theta$ measured anticlockwise from the positive $x$-axis, with $\tan\theta=\frac{y}{x}$. In three dimensions direction is usually given by components or by direction cosines.

## 2. Vector arithmetic and geometry

Addition is component-wise: $\mathbf a+\mathbf b=(x_1+x_2)\mathbf i+(y_1+y_2)\mathbf j$. Geometrically, place vectors tip to tail. Multiplication by scalar $k$ gives $k\mathbf a=(kx_1)\mathbf i+(ky_1)\mathbf j$ and scales the length by $|k|$; if $k<0$ the direction reverses.

The vector from $A$ to $B$ is $\overrightarrow{AB}=\mathbf b-\mathbf a$, where $\mathbf a$ and $\mathbf b$ are the position vectors of $A$ and $B$. Subtraction works component-wise. Two vectors are **parallel** when one is a scalar multiple of the other, $\mathbf b=k\mathbf a$; they are **equal** only when both magnitude and direction match.

**Worked example.** If $\mathbf a=3\mathbf i-2\mathbf j$ and $\mathbf b=\mathbf i+5\mathbf j$, find $2\mathbf a-\mathbf b$ and $|2\mathbf a-\mathbf b|$.

$$
2\mathbf a-\mathbf b=(6\mathbf i-4\mathbf j)-(\mathbf i+5\mathbf j)=5\mathbf i-9\mathbf j,
$$
$$
|5\mathbf i-9\mathbf j|=\sqrt{25+81}=\sqrt{106}\approx10.30.
$$

## 3. Direction and components

For a vector of magnitude $r$ at angle $\theta$ to the positive $x$-axis, the components are $x=r\cos\theta$, $y=r\sin\theta$. Conversely, $r=\sqrt{x^2+y^2}$ and $\tan\theta=y/x$, choosing the quadrant from the signs of $x$ and $y$.

**Example.** A force of 20 N at $30^\circ$ above the positive $x$-axis has components $(20\cos30^\circ,20\sin30^\circ)=(10\sqrt3,10)\approx(17.32,10)$ N.

## 4. Exam tips and common mistakes

- Draw a diagram and label directions before adding vectors.
- Keep $i,j,k$ components separate; never add an $i$ component to a $j$ component.
- Check the quadrant when finding an angle with $\tan^{-1}$.
- For three dimensions, remember the $z$ component in the magnitude.
- Do not confuse a vector with its magnitude; a vector needs direction too.
