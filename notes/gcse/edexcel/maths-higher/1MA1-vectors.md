**Specification:** Edexcel GCSE Mathematics 1MA1 · **Tier:** Higher · **Topic:** Vectors · **Spec references:** G24, G25

Vectors describe movements with both size and direction. Higher tier uses column vectors for translations, vector arithmetic and vector proofs in geometry.

## 1. Key terms and formulas

- **Vector:** a quantity with magnitude (size) and direction, drawn as an arrow.
- **Scalar:** an ordinary number that scales a vector.
- **Column vector:** $\binom{x}{y}$ means $x$ units right and $y$ units up; negative values mean left or down.
- **Resultant:** the single vector obtained by adding two or more vectors.
- **Parallel vectors:** one is a scalar multiple of the other.
- **Collinear points:** points on the same straight line.

Vector rules:

$$\binom{a}{b}+\binom{c}{d}=\binom{a+c}{b+d} \qquad \binom{a}{b}-\binom{c}{d}=\binom{a-c}{b-d} \qquad k\binom{a}{b}=\binom{ka}{kb}$$

If $\vec{OA}=\mathbf{a}$ and $\vec{OB}=\mathbf{b}$, then:

$$\vec{AB}=\mathbf{b}-\mathbf{a}$$

The midpoint $M$ of $AB$ has position vector:

$$\vec{OM}=\frac{1}{2}(\mathbf{a}+\mathbf{b})$$

Vectors are parallel if $\mathbf{u}=k\mathbf{v}$ for some scalar $k$. The magnitude of $\binom{x}{y}$ is $\sqrt{x^2+y^2}$.

![Vectors a and b with the midpoint M of AB](images/edexcel/maths-higher/edexcel-h-vectors.png)

## 2. Vector arithmetic

Use arrows to check direction: $\vec{AB}$ goes from $A$ to $B$, while $\vec{BA}=-\vec{AB}$.

- Add vectors tip to tail to find a resultant.
- Subtract vectors by adding the opposite.
- Multiply by a scalar to stretch or reverse a vector; a negative scalar reverses direction.
- Draw a diagram and write every route from one point to another as a sum of known vectors.

For example, if $\mathbf{a}=\binom{3}{-2}$ and $\mathbf{b}=\binom{-1}{5}$, then $2\mathbf{a}-\mathbf{b}=\binom{6}{-4}-\binom{-1}{5}=\binom{7}{-9}$.

## 3. Vector geometry and proofs

**Higher only:** use vectors to construct geometric arguments and proofs.

Key steps:

1. Choose two starting vectors, such as $\vec{OA}=\mathbf{a}$ and $\vec{OB}=\mathbf{b}$.
2. Write each vector in the diagram as a combination of $\mathbf{a}$ and $\mathbf{b}$ using the rules above.
3. To prove two lines are parallel, show one vector is a scalar multiple of the other.
4. To prove points are collinear, show two vectors from the same point are parallel.
5. To prove a midpoint property, show a vector is half of another.

If the vector from $A$ to $B$ is $\lambda \mathbf{v}$ and the vector from $A$ to $C$ is $\mu \mathbf{v}$, then $A$, $B$ and $C$ lie on the same straight line. If $\lambda=\mu$, the points coincide; if $\lambda$ and $\mu$ are both positive, $B$ and $C$ lie on the same ray from $A$.

## 4. Position vectors and ratios

With origin $O$, the position vector of a point is just the vector from $O$ to that point. For points $A$ and $B$, the midpoint has position vector $\frac{\mathbf{a}+\mathbf{b}}{2}$.

**Higher only:** for a point $P$ that divides $AB$ in the ratio $m:n$, the position vector is:

$$\vec{OP}=\frac{n\mathbf{a}+m\mathbf{b}}{m+n}$$

The ratio is swapped in the formula because $P$ is closer to the side with the larger share. Check the midpoint case $m=n$: the formula becomes $\frac{a+b}{2}$, as expected.

## 5. Worked examples

### Worked example 1 (easy)

$\mathbf{a}=\binom{3}{-2}$ and $\mathbf{b}=\binom{-1}{5}$. Find $2\mathbf{a}-\mathbf{b}$ and the magnitude of $\mathbf{a}$.

$$2\mathbf{a}-\mathbf{b}=2\binom{3}{-2}-\binom{-1}{5}=\binom{6}{-4}-\binom{-1}{5}=\binom{7}{-9}$$

$$|\mathbf{a}|=\sqrt{3^2+(-2)^2}=\sqrt{9+4}=\sqrt{13}$$

### Worked example 2 (exam-style)

In triangle $OAB$, $\vec{OA}=\mathbf{a}$ and $\vec{OB}=\mathbf{b}$. Point $M$ is the midpoint of $OA$ and point $N$ is the midpoint of $AB$. Prove that $MN$ is parallel to $OB$ and find its length in terms of $|\mathbf{b}|$.

Write the position vectors:

$$\vec{OM}=\frac{1}{2}\mathbf{a}$$

$$\vec{AN}=\frac{1}{2}\vec{AB}=\frac{1}{2}(\mathbf{b}-\mathbf{a})$$

$$\vec{ON}=\vec{OA}+\vec{AN}=\mathbf{a}+\frac{1}{2}(\mathbf{b}-\mathbf{a})=\frac{1}{2}(\mathbf{a}+\mathbf{b})$$

Now find $\vec{MN}$:

$$\vec{MN}=\vec{ON}-\vec{OM}=\frac{1}{2}(\mathbf{a}+\mathbf{b})-\frac{1}{2}\mathbf{a}=\frac{1}{2}\mathbf{b}$$

Since $\vec{MN}=\frac{1}{2}\vec{OB}$, the vector $MN$ is parallel to $OB$ and its length is half of $OB$, that is $\frac{1}{2}|\mathbf{b}|$.

## 6. Exam tips

- Draw a clear diagram and mark the directions of the vectors you know.
- Write vectors with arrows or bold letters to avoid confusing a point with a vector.
- Use the route approach: go from the start point to the end point along known vectors.
- Check parallel proofs by showing one vector equals a number times the other; state the scale factor.
- For collinear points, mention that the vectors share a common point as well as being parallel.

## 7. Common mistakes

- Subtracting column vectors in the wrong order: $\vec{AB}=\mathbf{b}-\mathbf{a}$, not $\mathbf{a}-\mathbf{b}$.
- Treating vectors as ordinary numbers and ignoring direction.
- Thinking two vectors are parallel only when they are equal; scalar multiples such as $2\mathbf{v}$ or $-\frac{1}{2}\mathbf{v}$ are also parallel.
- Forgetting to give a conclusion in a vector proof, such as "therefore $MN$ is parallel to $OB$".
- Mixing up the ratio in the division formula; remember $n\mathbf{a}+m\mathbf{b}$ for ratio $m:n$.
- Adding coordinates of vectors incorrectly when negatives are involved.

## 8. Higher tier notes

**Higher only:** using vectors to construct geometric arguments and proofs (G25). Both tiers cover describing translations as column vectors (G24) and adding, subtracting and multiplying vectors by a scalar. Higher tier also includes position vectors, midpoint and ratio arguments, and proving parallel or collinear points.

## 9. Spec references

- **G24:** vectors as translations, described as column vectors.
- **G25:** adding and subtracting vectors and multiplying a vector by a scalar, in diagrams and as column vectors; Higher-only using vectors to construct geometric arguments and proofs.
