**Specification:** OCR GCSE Mathematics J560 (Foundation tier) · **Topic:** Transformations and Constructions · **Spec references:** 8.02a–d, 9.01a–d, 9.02a–b, 9.03a–b, 9.04a–c

Transformations move or resize shapes on a grid. Constructions and loci are accurate geometrical drawings made with a ruler and compasses. This topic also covers congruence, similarity, enlargements and column vectors.

![Four transformations on coordinate grids: reflection, rotation, translation and enlargement, each fully labelled](images/ocr/maths-foundation/ocr-f-transformations.png)

## 1. Key terms and formulas

- **Transformation:** a change in position, size or orientation of a shape. The original shape is the **object** and the result is the **image**.
- **Isometry:** a transformation that preserves lengths and angles: reflection, rotation and translation.
- **Reflection:** a flip in a mirror line. The image is the same distance behind the mirror line as the object is in front.
- **Rotation:** a turn about a centre through a given angle and direction (clockwise or anti-clockwise).
- **Translation:** a slide by a column vector.
- **Enlargement:** a change of size from a centre by a scale factor.
- **Congruent:** exactly the same shape and size.
- **Similar:** the same shape but possibly a different size; corresponding angles are equal and corresponding lengths share a scale factor.
- **Locus (plural loci):** the set of all points that satisfy a rule. A **locus** is drawn with a pencil, ruler and compasses; all construction arcs must stay visible.
- **Equidistant:** the same distance from two points or two lines.

A column vector gives movement on a grid:

$$\begin{pmatrix}x\\y\end{pmatrix} \text{ means } x \text{ units right (or left if negative) and } y \text{ units up (or down if negative)}$$

For an enlargement with scale factor $k$, every image length is $k$ times the corresponding object length. If $k\gt 1$ the shape grows; if $0\lt k\lt 1$ it shrinks.

## 2. Constructions and loci

![Ruler and compass constructions for the perpendicular bisector of AB and the bisector of angle PQR, with arcs labelled](images/ocr/maths-foundation/ocr-f-constructions.png)

- **Perpendicular bisector of a line segment:** open the compasses wider than half the segment. Draw arcs from each endpoint above and below the line, then draw a straight line through the two arc intersections. Every point on this line is equidistant from the two endpoints.
- **Angle bisector:** place the compass point at the vertex and draw an arc across both arms. From the two intersection points, draw two more arcs that cross inside the angle. Draw a line from the vertex through the crossing. Every point on it is equidistant from the two arms.
- **Perpendicular from a point to a line:** draw arcs from the point to cross the line at two places, then construct the perpendicular bisector of the two points on the line.
- **Constructing a triangle:** use a ruler and compasses to copy the three side lengths (SSS), or construct the included angle and the two adjacent sides (SAS).
- **Loci:**
  - points a fixed distance $r$ from a point form a circle of radius $r$;
  - points equidistant from two points form the perpendicular bisector of the line joining them;
  - points equidistant from two lines form the angle bisectors;
  - points closer to $A$ than $B$ are on the $A$ side of the perpendicular bisector.
- Always leave your compass arcs visible. Do not rub them out; examiners check them.

## 3. Reflections and rotations

**Reflection:** describe a reflection by giving the mirror line, such as $x=2$, $y=-1$, $y=x$ or the $x$-axis. For a reflection:

- corresponding vertices are the same perpendicular distance from the mirror line, on opposite sides;
- the image is congruent to the object but is a mirror image (orientation reversed);
- points on the mirror line stay fixed.

**Rotation:** to rotate a shape about a centre, use tracing paper or turn each vertex through the given angle. Always give:

1. the type of transformation: **rotation**;
2. the **centre of rotation**;
3. the **angle** ($90^\circ$, $180^\circ$ or $270^\circ$);
4. the **direction**: clockwise or anti-clockwise.

For a $90^\circ$ clockwise rotation about the origin, a point $(x,y)$ moves to $(y,-x)$. For $180^\circ$, $(x,y)$ moves to $(-x,-y)$.

## 4. Translations and vectors

A **translation** slides every point of a shape by the same column vector. Describe it with a vector, such as $\begin{pmatrix}3\\-2\end{pmatrix}$ (3 right, 2 down).

**Vector arithmetic:**

- **Add** vectors by adding corresponding components:
  $$\begin{pmatrix}2\\-1\end{pmatrix}+\begin{pmatrix}-3\\4\end{pmatrix}=\begin{pmatrix}-1\\3\end{pmatrix}$$
- **Subtract** by subtracting corresponding components.
- **Scalar multiplication** multiplies each component by a number:
  $$3\begin{pmatrix}2\\-1\end{pmatrix}=\begin{pmatrix}6\\-3\end{pmatrix}$$
- A vector in the opposite direction has both signs reversed: $-\begin{pmatrix}2\\-1\end{pmatrix}=\begin{pmatrix}-2\\1\end{pmatrix}$.

On a grid, a column vector can be read by counting right/left first, then up/down.

## 5. Congruence, similarity and enlargements

- **Congruent shapes** are exactly the same shape and size; they can be in different orientations. Triangles are congruent if they can be matched using SSS (three sides), SAS (two sides and the included angle), ASA (two angles and a side) or RHS (right angle, hypotenuse, one side).
- **Similar triangles** have equal corresponding angles; their corresponding sides are in the same ratio.
- **Enlargement:** choose a centre of enlargement and a scale factor. Move each vertex from the centre by the scale factor. Use rays from the centre through each vertex.
- To **identify the centre and scale factor** from an object and image: join two pairs of corresponding vertices with straight lines; where the lines meet is the centre. The scale factor is (image length) $\div$ (object length).
- A fractional scale factor such as $\frac{1}{2}$ makes the image smaller. A negative scale factor (Higher tier) places the image on the other side of the centre.
- **Similar shapes:** find the scale factor from a matching pair of sides, then multiply or divide to find an unknown length. At Foundation tier you compare areas and volumes by calculating them and writing a ratio.

### Worked example 1 (easy)

**A triangle has vertices $A(1,1)$, $B(3,1)$ and $C(1,2)$. It is translated by the column vector $\begin{pmatrix}4\\-2\end{pmatrix}$. Write down the coordinates of the image triangle.**

Translation moves every point $4$ right and $2$ down.

$$A(1,1)\to A'(1+4,\,1-2)=A'(5,-1)$$

$$B(3,1)\to B'(3+4,\,1-2)=B'(7,-1)$$

$$C(1,2)\to C'(1+4,\,2-2)=C'(5,0)$$

**Answer:** $A'(5,-1)$, $B'(7,-1)$, $C'(5,0)$.

### Worked example 2 (exam-style)

**A rectangle $4\ \text{cm}$ by $3\ \text{cm}$ is enlarged by scale factor $1.5$. (a) Find the side lengths of the image. (b) Two similar triangles have matching sides $5\ \text{cm}$ and $8\ \text{cm}$. A second side on the smaller triangle is $12\ \text{cm}$. Find the matching side on the larger triangle. (c) Given $\mathbf{a}=\begin{pmatrix}2\\-1\end{pmatrix}$ and $\mathbf{b}=\begin{pmatrix}-3\\4\end{pmatrix}$, find $2\mathbf{a}-\mathbf{b}$.**

(a) Multiply each length by $1.5$:

$$4 \times 1.5=6\ \text{cm}, \qquad 3 \times 1.5=4.5\ \text{cm}$$

(b) The scale factor from the smaller triangle to the larger is

$$\frac{8}{5}=1.6$$

The matching side is $12 \times 1.6=19.2\ \text{cm}$.

(c) Work out each component:

$$2\mathbf{a}=2\begin{pmatrix}2\\-1\end{pmatrix}=\begin{pmatrix}4\\-2\end{pmatrix}$$

$$2\mathbf{a}-\mathbf{b}=\begin{pmatrix}4\\-2\end{pmatrix}-\begin{pmatrix}-3\\4\end{pmatrix}=\begin{pmatrix}4-(-3)\\-2-4\end{pmatrix}=\begin{pmatrix}7\\-6\end{pmatrix}$$

**Answer:** $6\ \text{cm}$ by $4.5\ \text{cm}$; $19.2\ \text{cm}$; $\begin{pmatrix}7\\-6\end{pmatrix}$.

## Exam tips

- When describing a transformation, give every required detail: reflection needs the mirror line; rotation needs centre, angle and direction; translation needs the column vector; enlargement needs centre and scale factor.
- Draw construction arcs lightly and leave them visible.
- Use a sharp pencil and a ruler for all straight construction lines.
- On a grid, count squares carefully and check the coordinates of the image.
- Label vertices with dashes, such as $A'$, to show the image.
- For similar shapes, find the scale factor first, then multiply or divide. Check whether the answer should be larger or smaller.
- For vector arithmetic, work one component at a time and watch negative signs.

## Common mistakes

- Describing a rotation without giving the centre or direction.
- Giving the mirror line incorrectly, such as writing “the $x$-axis” when the line is $y=2$.
- Calling an enlargement congruent; enlargements change size, so images are similar but not congruent unless the scale factor is $1$.
- Dividing when you should multiply in a similar-shapes problem. Check whether you are going from smaller to larger or larger to smaller.
- Erasing construction arcs, which are needed for the method marks.
- Mixing up the order of a column vector: $\begin{pmatrix}x\\y\end{pmatrix}$ is across first, then up or down.
- Forgetting to change signs when subtracting a negative vector component.
- Using the origin as the centre of enlargement when another centre is given.

## Tier notes

**Foundation tier:** ruler and compass constructions, loci, reflections, rotations, translations, combinations of transformations, column vectors and vector arithmetic, identifying congruent and similar triangles, enlargements with positive whole-number and fractional scale factors, and calculating unknown lengths in similar shapes.

**Higher tier adds:** negative scale factors; the relationships between length, area and volume scale factors ($k$, $k^2$, $k^3$); applying congruent triangles in proofs; vectors in geometric arguments and proofs; and more complex constructions and loci.

## Spec references

- 8.02a–d Ruler and compass constructions, perpendicular lines, loci and equidistant points
- 9.01a–d Reflection, rotation, translation and combinations of transformations
- 9.02a–b Congruent triangles: identify and apply the SSS, SAS, ASA and RHS conditions
- 9.03a–b Vector arithmetic and column vectors on a grid
- 9.04a–c Similar triangles, enlargement by a centre and scale factor, and similar shapes
