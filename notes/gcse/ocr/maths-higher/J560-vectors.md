**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Vectors · **Spec references:** 9.03a–b

Vectors describe a movement or displacement with both size and direction. This Higher-tier topic covers column vectors, vector arithmetic, magnitude and using vectors in geometric arguments and proofs.

## Key terms and formulas

- **Vector:** a quantity with magnitude (size) and direction. It has no fixed position, so equal vectors are parallel, equal in length and point the same way.
- **Scalar:** a number that multiplies a vector, such as $3$ or $-2$.
- **Column vector:** $\begin{pmatrix} x \\ y \end{pmatrix}$ means $x$ units in the positive x-direction and $y$ units in the positive y-direction.
- **Addition and subtraction:** add or subtract the corresponding components.
- **Scalar multiplication:** multiply both components by the scalar. A negative scalar reverses the direction.
- **Magnitude:** the length of vector $\mathbf{a}=\begin{pmatrix} x \\ y \end{pmatrix}$ is $|\mathbf{a}|=\sqrt{x^2+y^2}$.
- **Parallel vectors:** one is a scalar multiple of the other: $\mathbf{b}=k\mathbf{a}$.
- **Geometric vector notation:** $\overrightarrow{AB}$ is the vector from point $A$ to point $B$. $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$ if $\overrightarrow{OA}=\mathbf{a}$ and $\overrightarrow{OB}=\mathbf{b}$.
- **Midpoint:** if $M$ is the midpoint of $AB$, then $\overrightarrow{OM}=\dfrac{1}{2}(\mathbf{a}+\mathbf{b})$.

## Column vectors and plotting

A column vector $\begin{pmatrix} 3 \\ 2 \end{pmatrix}$ is drawn as an arrow 3 units right and 2 units up. $\begin{pmatrix} -2 \\ 4 \end{pmatrix}$ is 2 units left and 4 units up.

![Vectors a = (3, 2), b = (2, 3) and their resultant a + b = (5, 5) on a grid](images/ocr/maths-higher/ocr-h-vectors.png)

To add column vectors, add the top components and add the bottom components:

$$\begin{pmatrix} 3 \\ 2 \end{pmatrix} + \begin{pmatrix} 2 \\ 3 \end{pmatrix} = \begin{pmatrix} 3+2 \\ 2+3 \end{pmatrix} = \begin{pmatrix} 5 \\ 5 \end{pmatrix}$$

The resultant $\mathbf{a}+\mathbf{b}$ is the diagonal of the parallelogram formed by $\mathbf{a}$ and $\mathbf{b}$.

To subtract vectors, subtract the components in the same order:

$$\begin{pmatrix} 3 \\ 2 \end{pmatrix} - \begin{pmatrix} 2 \\ 3 \end{pmatrix} = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$$

## Vector arithmetic and magnitude

Multiplying a vector by a scalar stretches or shrinks it, or reverses its direction if the scalar is negative:

$$2\begin{pmatrix} 3 \\ -1 \end{pmatrix} = \begin{pmatrix} 6 \\ -2 \end{pmatrix}, \qquad -\begin{pmatrix} 3 \\ -1 \end{pmatrix} = \begin{pmatrix} -3 \\ 1 \end{pmatrix}$$

The magnitude is found using Pythagoras' theorem. For $\mathbf{a}=\begin{pmatrix} 4 \\ -1 \end{pmatrix}$:

$$|\mathbf{a}| = \sqrt{4^2+(-1)^2} = \sqrt{17} \approx 4.12$$

If $\mathbf{b}=k\mathbf{a}$, then $\mathbf{b}$ is parallel to $\mathbf{a}$. If $k\gt 0$, they point in the same direction; if $k\lt 0$, they point in opposite directions. If $\mathbf{b}$ has the same magnitude as $\mathbf{a}$ and is parallel, then $k=\pm1$.

## Vectors in geometry

Use letters for vectors from a fixed origin $O$. For points $A$, $B$ and $C$ with position vectors $\mathbf{a}$, $\mathbf{b}$ and $\mathbf{c}$:

$$\overrightarrow{AB}=\mathbf{b}-\mathbf{a}, \qquad \overrightarrow{BC}=\mathbf{c}-\mathbf{b}, \qquad \overrightarrow{AC}=\mathbf{c}-\mathbf{a}$$

The midpoint $M$ of $AB$ has $\overrightarrow{OM}=\dfrac{\mathbf{a}+\mathbf{b}}{2}$.

To prove that points are collinear, show that two vectors between them are parallel (one is a scalar multiple of the other) and share a common point. To show that a point divides a segment in a given ratio, write the vector as a fraction of the whole segment. For example, if $P$ divides $AB$ in the ratio $2:3$, then:

$$\overrightarrow{OP} = \overrightarrow{OA} + \frac{2}{5}\overrightarrow{AB} = \mathbf{a} + \frac{2}{5}(\mathbf{b}-\mathbf{a}) = \frac{3}{5}\mathbf{a} + \frac{2}{5}\mathbf{b}$$

## Vector proofs

Vector proofs use the rules above and algebra. Keep the proof in terms of the given vectors, such as $\mathbf{a}$ and $\mathbf{b}$, until the last step. Show every simplification.

For example, in triangle $OAB$ with $\overrightarrow{OA}=\mathbf{a}$ and $\overrightarrow{OB}=\mathbf{b}$, let $M$ be the midpoint of $OA$ and $N$ be the midpoint of $OB$. Then:

$$\overrightarrow{OM}=\frac{1}{2}\mathbf{a}, \qquad \overrightarrow{ON}=\frac{1}{2}\mathbf{b}$$

$$\overrightarrow{MN} = \overrightarrow{ON}-\overrightarrow{OM} = \frac{1}{2}\mathbf{b}-\frac{1}{2}\mathbf{a} = \frac{1}{2}(\mathbf{b}-\mathbf{a})$$

But $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$, so $\overrightarrow{MN}=\frac{1}{2}\overrightarrow{AB}$. Therefore $MN$ is parallel to $AB$ and its length is half of $AB$.

## Worked examples

### Worked example 1 (easy)

Given $\mathbf{a}=\begin{pmatrix} 4 \\ -1 \end{pmatrix}$ and $\mathbf{b}=\begin{pmatrix} -2 \\ 3 \end{pmatrix}$, find $\mathbf{a}+\mathbf{b}$, $\mathbf{a}-2\mathbf{b}$ and $|\mathbf{a}|$.

Add the components for $\mathbf{a}+\mathbf{b}$:

$$\mathbf{a}+\mathbf{b} = \begin{pmatrix} 4+(-2) \\ -1+3 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$$

For $\mathbf{a}-2\mathbf{b}$, first multiply $\mathbf{b}$ by 2, then subtract:

$$2\mathbf{b} = \begin{pmatrix} -4 \\ 6 \end{pmatrix}, \qquad \mathbf{a}-2\mathbf{b} = \begin{pmatrix} 4-(-4) \\ -1-6 \end{pmatrix} = \begin{pmatrix} 8 \\ -7 \end{pmatrix}$$

Find the magnitude of $\mathbf{a}$:

$$|\mathbf{a}| = \sqrt{4^2+(-1)^2} = \sqrt{16+1} = \sqrt{17} \approx 4.12$$

### Worked example 2 (exam-style)

In triangle $OAB$, $\overrightarrow{OA}=\mathbf{a}$ and $\overrightarrow{OB}=\mathbf{b}$. Point $P$ lies on $AB$ such that $AP:PB=1:2$. Express $\overrightarrow{OP}$ in terms of $\mathbf{a}$ and $\mathbf{b}$.

First find $\overrightarrow{AB}$:

$$\overrightarrow{AB} = \overrightarrow{OB}-\overrightarrow{OA} = \mathbf{b}-\mathbf{a}$$

Since $AP:PB=1:2$, the point $P$ is $\dfrac{1}{1+2}=\dfrac{1}{3}$ of the way from $A$ to $B$:

$$\overrightarrow{AP} = \frac{1}{3}\overrightarrow{AB} = \frac{1}{3}(\mathbf{b}-\mathbf{a})$$

Now use the triangle law:

$$\overrightarrow{OP} = \overrightarrow{OA}+\overrightarrow{AP} = \mathbf{a} + \frac{1}{3}(\mathbf{b}-\mathbf{a})$$

Simplify:

$$\overrightarrow{OP} = \frac{2}{3}\mathbf{a} + \frac{1}{3}\mathbf{b}$$

Check: if $P$ were at $A$, the ratio would be $0:1$ and the expression would give $\mathbf{a}$; if $P$ were at $B$, it would give $\mathbf{b}$.

## Exam tips

- Write vectors clearly with arrows or bold letters, and use column vectors when asked to calculate components.
- For a vector geometry question, start by writing the position vectors or the vectors you are given in terms of $\mathbf{a}$ and $\mathbf{b}$.
- Use $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$ consistently. A sign error is the most common mistake.
- To show two vectors are parallel, find a scalar multiple. State the scalar explicitly.
- Give a conclusion in words at the end of a proof, such as "therefore $MN$ is parallel to $AB$".

## Common mistakes

- Adding vectors by adding only one pair of components.
- Reversing the order when subtracting: $\overrightarrow{AB}=\mathbf{a}-\mathbf{b}$ instead of $\mathbf{b}-\mathbf{a}$.
- Mixing up magnitude and direction. A negative scalar reverses the direction but does not make the magnitude negative.
- Thinking that two vectors are equal just because they have the same length; they must also have the same direction.
- Forgetting that the ratio $AP:PB=1:2$ means $P$ is $\dfrac{1}{3}$ of the way from $A$ to $B$, not $\dfrac{1}{2}$.
- Treating a vector as a fixed point with coordinates instead of a displacement.

## Higher tier notes

- **Higher only:** vectors and vector geometry are Higher-tier content (9.03a–b).
- You need to use vector addition, subtraction and scalar multiplication in geometric arguments and proofs (9.03a).
- You should be able to represent 2D vectors as column vectors and draw them on a square or coordinate grid (9.03b).
- Vector proofs often combine midpoints, ratios and collinearity. Practise writing each step clearly in terms of $\mathbf{a}$ and $\mathbf{b}$.

## Spec references

- 9.03a Vector arithmetic: addition, subtraction and scalar multiplication; using vectors in geometric arguments and proofs
- 9.03b Column vectors: representing and drawing 2D vectors on a square or coordinate grid
