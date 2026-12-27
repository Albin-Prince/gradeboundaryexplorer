**Specification:** AQA GCSE Mathematics 8300 (Foundation tier) · **Topic:** Transformations and Constructions · **Spec references:** G2, G5, G7, G19, G24, G25 (Foundation content)

Transformations move or resize shapes on a grid. Constructions use only a ruler and compasses to make accurate lines and angles. You also need to understand similar and congruent shapes and use basic vector notation for translations.

## 1. Key terms and formulas

- **Transformation:** a change of position, size or orientation of a shape. The original shape is the **object**; the result is the **image**.
- **Translation:** a slide; every point moves the same distance in the same direction, described by a column vector $\begin{pmatrix} x \\ y \end{pmatrix}$.
- **Reflection:** a flip in a mirror line; the image is the same distance behind the mirror line.
- **Rotation:** a turn about a centre, described by angle and direction (clockwise or anticlockwise).
- **Enlargement:** a scale change about a centre by a positive scale factor, which may be an integer or a fraction.
- **Congruent:** exactly the same shape and size.
- **Similar:** same shape but not necessarily the same size; corresponding angles are equal and corresponding sides are in the same ratio.
- **Locus (plural loci):** the set of all points that satisfy a rule or condition.

For an enlargement with scale factor $k$:

- lengths scale by $k$;
- areas scale by $k^2$.

## 2. Constructions and loci

You need to know these ruler-and-compass constructions (G2):

- **Perpendicular bisector of a line segment:** place compasses at each end of the segment with the same radius (more than half the segment). Draw arcs above and below. Join the two intersection points.
- **Perpendicular to a line from a point on it, or from a point outside it:** draw arcs on both sides using the point as centre, then construct the perpendicular bisector of the segment between the two arc crossings.
- **Angle bisector:** draw an arc from the vertex to cross both arms of the angle. From those two crossing points, draw two arcs with the same radius that intersect. Join the vertex to the intersection.
- **Constructing a $60^\circ$ angle:** draw an arc from a point on a line, and with the same radius draw an arc from the crossing point. Join the intersection to the original point.

![Construction of the perpendicular bisector of AB using compass arcs](images/aqa/maths-foundation/aqa-f-constructions.png)

**Loci problems:**

- Points a fixed distance $d$ from a point form a circle of radius $d$.
- Points equidistant from two points form the perpendicular bisector of the line segment joining them.
- Points a fixed distance from a line form two parallel lines, one on each side.
- Points equidistant from two intersecting lines lie on the angle bisectors.
- Always shade the region that satisfies the condition. Use the shortest perpendicular distance to a line.

## 3. Transformations

**Describe a transformation fully** using the correct information:

- **Translation:** give the column vector. A vector $\begin{pmatrix} 3 \\ -2 \end{pmatrix}$ means $3$ units right and $2$ units down.
- **Reflection:** give the equation of the mirror line, such as $x = 0$ (the $y$-axis), $y = x$ or $y = 1$.
- **Rotation:** give the centre, the angle ($90^\circ$, $180^\circ$ or $270^\circ$) and the direction (clockwise or anticlockwise).
- **Enlargement:** give the scale factor and the coordinates of the centre of enlargement.

For an enlargement, draw rays from the centre through each vertex of the object and mark the image at the scale factor distance. Fractional scale factors make the image smaller (additional Foundation work). Negative scale factors (Higher only) place the image on the opposite side of the centre.

![Reflection in the y-axis and translation by vector (3, -3)](images/aqa/maths-foundation/aqa-f-transformations.png)

Reflection flips orientation; rotations and translations preserve orientation; enlargements preserve shape and angles but change lengths by the scale factor.

## 4. Similarity and congruence

Two shapes are **congruent** if they have exactly the same size and shape. The triangle congruence criteria are:

- **SSS:** three sides equal;
- **SAS:** two sides and the included angle equal;
- **ASA:** two angles and the included side equal;
- **RHS:** right angle, hypotenuse and one other side equal.

Two shapes are **similar** if corresponding angles are equal and corresponding sides are in the same ratio. If the length scale factor between two similar shapes is $k$, then the ratio of their areas is $k^2$. For example, two similar triangles have corresponding sides in the ratio $2 : 5$. Their areas are in the ratio $2^2 : 5^2 = 4 : 25$.

To find a missing length in similar shapes, identify corresponding sides and write a ratio or scale factor equation.

## 5. Translations and vectors

A **column vector** $\begin{pmatrix} x \\ y \end{pmatrix}$ describes a translation by $x$ units horizontally and $y$ units vertically. The top number is the horizontal movement (right positive, left negative); the bottom number is the vertical movement (up positive, down negative).

You need to add, subtract and multiply vectors by a scalar:

$$\begin{pmatrix} 3 \\ 2 \end{pmatrix} + \begin{pmatrix} -1 \\ 4 \end{pmatrix} = \begin{pmatrix} 2 \\ 6 \end{pmatrix}$$

$$\begin{pmatrix} 3 \\ 2 \end{pmatrix} - \begin{pmatrix} -1 \\ 4 \end{pmatrix} = \begin{pmatrix} 4 \\ -2 \end{pmatrix}, \qquad 2\begin{pmatrix} 3 \\ -1 \end{pmatrix} = \begin{pmatrix} 6 \\ -2 \end{pmatrix}$$

Vectors can be shown as arrows and combined tip-to-tail. Reversing a vector changes the signs of both components: $\overrightarrow{BA} = -\overrightarrow{AB}$. Higher tier uses vectors for geometric proofs.

## 6. Worked examples

### Worked example 1 (easy)

Triangle $P$ has vertices $(1, 1)$, $(3, 1)$ and $(1, 2)$. Triangle $Q$ is a reflection of $P$ in the $y$-axis. Write down the coordinates of the vertices of $Q$ and describe the transformation fully.

Reflection in the $y$-axis changes the sign of each $x$-coordinate and keeps the $y$-coordinate. So the vertices of $Q$ are:

$$(-1, 1), \quad (-3, 1), \quad (-1, 2)$$

The transformation is a reflection in the line $x = 0$ (the $y$-axis).

### Worked example 2 (exam-style)

Rectangle A is $6\ \text{cm}$ by $9\ \text{cm}$. Rectangle B is similar to A and its longer side is $15\ \text{cm}$.

(a) Work out the length of the shorter side of B.
(b) The area of A is $54\ \text{cm}^2$. Work out the area of B.
(c) Points $X$ and $Y$ have coordinates $X(1, 2)$ and $Y(4, 6)$. Write down the column vector $\overrightarrow{XY}$ and work out $\overrightarrow{YX}$.

(a) The length scale factor from A to B uses corresponding longer sides:

$$k = \frac{15}{9} = \frac{5}{3}$$

Shorter side of B $= 6 \times \frac{5}{3} = 10\ \text{cm}$.

(b) The area scale factor is $k^2 = \left(\frac{5}{3}\right)^2 = \frac{25}{9}$:

$$\text{area of B} = 54 \times \frac{25}{9} = 150\ \text{cm}^2$$

(c) From $X$ to $Y$, the change is $4 - 1 = 3$ horizontally and $6 - 2 = 4$ vertically:

$$\overrightarrow{XY} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}, \qquad \overrightarrow{YX} = -\overrightarrow{XY} = \begin{pmatrix} -3 \\ -4 \end{pmatrix}$$

## 7. Exam tips

- For constructions, leave your compass arcs visible; they show your method.
- For loci, shade the correct region and use dashed boundaries if the boundary is not included.
- When describing a transformation, give every required detail: mirror line, centre, angle and direction, vector, or scale factor and centre.
- Use tracing paper for rotations if it is allowed, and label vertices $A', B', C'$ clearly.
- For similarity, write corresponding sides in the same order and find the scale factor before finding missing lengths or areas.

## 8. Common mistakes

- Giving only part of a transformation description, such as "rotation" without the centre and angle.
- Using the wrong sign in a column vector: up is positive for the second number, down is negative.
- Thinking enlargement always makes a shape bigger; a fractional scale factor makes it smaller.
- Using the length scale factor for area instead of squaring it.
- Joining construction arcs carelessly; the compass width must stay the same when drawing the two arcs.
- Forgetting that reflection changes orientation but rotation and translation do not.

## 9. Tier notes

This note covers the Foundation content of G2, G5, G7, G19, G24 and G25. Higher tier adds negative scale factors, combinations of transformations, vector proofs (G25) and relationships between lengths, areas and volumes in similar figures. Foundation students need fractional scale factors for enlargement (G7 additional Foundation) and the congruence criteria (G5).

## 10. Spec references

- G2: standard ruler and compass constructions (perpendicular bisector, perpendiculars, angle bisector, $60^\circ$ angle); loci (Foundation).
- G5: congruence criteria SSS, SAS, ASA and RHS (Foundation).
- G7: identify, describe and construct congruent and similar shapes using rotation, reflection, translation and enlargement, including fractional scale factors (Foundation).
- G19: congruence and similarity, including relationships between lengths in similar figures (Foundation); Higher adds area and volume relationships.
- G24: describe translations as 2D vectors.
- G25: addition and subtraction of vectors, multiplication by a scalar, and diagrammatic and column representations (Foundation).
