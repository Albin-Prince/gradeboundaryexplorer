**Specification:** AQA GCSE Mathematics 8300 (Higher tier) · **Topic:** Vectors · **Spec references:** G8, G24, G25

A vector has both size and direction. In GCSE maths, vectors are written as column vectors or as bold letters, and they are used to describe translations and to prove geometric results. Higher tier includes using vectors in geometric arguments and proofs.

## 1. Key terms and formulas

- **Vector:** a quantity with magnitude and direction.
- **Column vector:** $\begin{pmatrix}x\\y\end{pmatrix}$ means $x$ units right and $y$ units up; negative values mean left or down.
- **Magnitude:** the length of a vector. For $\begin{pmatrix}x\\y\end{pmatrix}$, magnitude $=\sqrt{x^2+y^2}$.
- **Scalar:** a number that multiplies a vector, changing its length but not its direction (unless negative).
- **Resultant:** the vector obtained by adding two or more vectors.
- **Position vector:** a vector from the origin to a point, such as $\vec{OA}$.

Rules:

$$\vec{AB}+\vec{BC}=\vec{AC} \qquad \vec{BA}=-\vec{AB} \qquad k\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}kx\\ky\end{pmatrix}$$

$$\begin{pmatrix}a\\b\end{pmatrix}+\begin{pmatrix}c\\d\end{pmatrix}=\begin{pmatrix}a+c\\b+d\end{pmatrix} \qquad \begin{pmatrix}a\\b\end{pmatrix}-\begin{pmatrix}c\\d\end{pmatrix}=\begin{pmatrix}a-c\\b-d\end{pmatrix}$$

## 2. Column vectors and translations

A column vector describes a translation. For example, $\begin{pmatrix}5\\-3\end{pmatrix}$ means 5 units right and 3 units down.

Two vectors are equal if they have the same size and direction, even if they start at different points. The vector $\vec{AB}$ points from A to B; the vector $\vec{BA}$ is the reverse, so $\vec{BA}=-\vec{AB}$.

To find a vector between two coordinate points, subtract the coordinates of the start point from the coordinates of the end point:

$$\vec{AB}=\begin{pmatrix}x_B-x_A\\y_B-y_A\end{pmatrix}$$

For $A(2,1)$ and $B(7,-4)$:

$$\vec{AB}=\begin{pmatrix}7-2\\-4-1\end{pmatrix}=\begin{pmatrix}5\\-5\end{pmatrix}$$

## 3. Vector addition and scalar multiplication

**Adding vectors:** add the top components and the bottom components. On a diagram, place the second vector at the end of the first. The single vector from the start of the first to the end of the second is the resultant.

**Subtracting vectors:** subtracting $\vec{b}$ is the same as adding $-\vec{b}$, which points in the opposite direction.

**Scalar multiplication:** multiply each component by the scalar. A negative scalar reverses the direction. For example,

$$3\begin{pmatrix}2\\-1\end{pmatrix}=\begin{pmatrix}6\\-3\end{pmatrix} \qquad -\frac{1}{2}\begin{pmatrix}4\\6\end{pmatrix}=\begin{pmatrix}-2\\-3\end{pmatrix}$$

Two vectors are parallel if one is a scalar multiple of the other, such as $\begin{pmatrix}2\\3\end{pmatrix}$ and $\begin{pmatrix}6\\9\end{pmatrix}=3\begin{pmatrix}2\\3\end{pmatrix}$.

![Parallelogram diagram showing vectors a, b, a + b and a - b with column vectors](images/aqa/maths-higher/aqa-h-vector-operations.png)

## 4. Magnitude and direction

The magnitude of $\begin{pmatrix}3\\-4\end{pmatrix}$ is

$$\sqrt{3^2+(-4)^2}=\sqrt{9+16}=\sqrt{25}=5$$

Magnitude questions often use Pythagoras' theorem. A unit vector has magnitude 1.

## 5. Geometric arguments and proofs (Higher only)

To prove a geometric result using vectors:

1. Define position vectors from a convenient origin, such as $\vec{OA}=\mathbf{a}$ and $\vec{OB}=\mathbf{b}$.
2. Write each vector you need as a combination of $\mathbf{a}$ and $\mathbf{b}$.
3. Use vector facts: parallel vectors are scalar multiples; equal vectors show a parallelogram; a midpoint has position vector that is the average of the endpoint vectors.

Useful midpoint and ratio results:

- If $M$ is the midpoint of $AB$, then $\vec{OM}=\frac{1}{2}(\vec{OA}+\vec{OB})$.
- If $P$ divides $AB$ in the ratio $m:n$, then $\vec{OP}=\vec{OA}+\frac{m}{m+n}\vec{AB}$.

To show that points are collinear, show that $\vec{AB}$ and $\vec{AC}$ are scalar multiples of each other and share a common point $A$.

![Triangle OAB with midpoints M and N marked and vector expressions in terms of a and b](images/aqa/maths-higher/aqa-h-vector-proof.png)

## Worked examples

### Worked example 1 (easy)

Given $\mathbf{a}=\begin{pmatrix}4\\-1\end{pmatrix}$ and $\mathbf{b}=\begin{pmatrix}-2\\5\end{pmatrix}$, find $2\mathbf{a}-\mathbf{b}$ and the magnitude of the result.

$$2\mathbf{a}=\begin{pmatrix}8\\-2\end{pmatrix}$$

$$2\mathbf{a}-\mathbf{b}=\begin{pmatrix}8-(-2)\\-2-5\end{pmatrix}=\begin{pmatrix}10\\-7\end{pmatrix}$$

Magnitude:

$$\sqrt{10^2+(-7)^2}=\sqrt{100+49}=\sqrt{149}\approx 12.2$$

### Worked example 2 (exam-style)

In triangle $OAB$, $\vec{OA}=\mathbf{a}$ and $\vec{OB}=\mathbf{b}$. $M$ is the midpoint of $OA$ and $N$ is the midpoint of $AB$. Find $\vec{MN}$ in terms of $\mathbf{a}$ and $\mathbf{b}$. What does the result tell you about $MN$ and $OB$?

First find the position vectors:

$$\vec{OM}=\frac{1}{2}\mathbf{a}$$

$$\vec{ON}=\frac{1}{2}(\vec{OA}+\vec{OB})=\frac{1}{2}(\mathbf{a}+\mathbf{b})$$

Then

$$\vec{MN}=\vec{ON}-\vec{OM}=\frac{1}{2}(\mathbf{a}+\mathbf{b})-\frac{1}{2}\mathbf{a}=\frac{1}{2}\mathbf{b}$$

Since $\vec{MN}=\frac{1}{2}\vec{OB}$, the vector $\vec{MN}$ is parallel to $\vec{OB}$ and half its length. This proves the midpoint theorem for the triangle.

### Worked example 3 (exam-style)

$OACB$ is a parallelogram with $\vec{OA}=\mathbf{a}$ and $\vec{OB}=\mathbf{b}$. $M$ is the midpoint of $AC$. Show that $\vec{OM}=\mathbf{a}+\frac{1}{2}\mathbf{b}$.

In a parallelogram, $\vec{BC}=\vec{OA}=\mathbf{a}$ and $\vec{AC}=\vec{OB}=\mathbf{b}$.

Since $M$ is the midpoint of $AC$:

$$\vec{AM}=\frac{1}{2}\vec{AC}=\frac{1}{2}\mathbf{b}$$

Then

$$\vec{OM}=\vec{OA}+\vec{AM}=\mathbf{a}+\frac{1}{2}\mathbf{b}$$

## Exam tips

- Write vectors with arrows above them, or clearly state $\vec{AB}$; do not confuse a vector with its magnitude.
- When adding vectors, follow the path: start to end of first, then start to end of second.
- To find a vector from A to B, subtract A's coordinates from B's coordinates, not the other way round.
- Use a diagram to check the direction of every vector.
- In proof questions, keep everything in terms of the vectors defined in the question.
- To show two lines are parallel, show their vectors are scalar multiples; to show they are equal, show the vectors are identical.

## Common mistakes

- Reversing a vector by changing the sign of only one component.
- Forgetting that $\vec{AB}=-\vec{BA}$.
- Confusing column vectors with coordinates: $\begin{pmatrix}3\\4\end{pmatrix}$ is a movement, not a point.
- Using coordinates of points directly in vector proofs without defining position vectors from the origin.
- Claiming two lines are parallel when one vector is not a scalar multiple of the other.
- Finding the magnitude by adding the components instead of using Pythagoras.

## Higher tier notes

The **Higher-only** content is **using vectors to construct geometric arguments and proofs** (G25) and **combinations of transformations using column vector notation** (G8). Vector addition, subtraction, scalar multiplication and diagrammatic and column representations (G25) are additional foundation content assessed at both tiers, and translations as 2D vectors (G24) are basic foundation content. Higher papers may test all Foundation content too.

## Spec references

- **G8:** changes and invariance achieved by combinations of rotations, reflections and translations; column vector notation (Higher only).
- **G24:** describe translations as 2D vectors.
- **G25:** addition and subtraction of vectors, multiplication by a scalar, diagrammatic and column representations; use vectors to construct geometric arguments and proofs (Higher only).
