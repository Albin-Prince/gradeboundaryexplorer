**Specification:** AQA GCSE Mathematics 8300 (Higher tier) · **Topic:** Transformations, Similarity and Constructions · **Spec references:** G2, G5–G8, G19, R2, R12

This topic covers transformations of shapes, congruence and similarity, scale factors for lengths, areas and volumes, ruler-and-compass constructions, and loci. You need to describe transformations fully and use accurate geometric language.

## 1. Key terms and formulas

- **Transformation:** a change in the position, size or orientation of a shape.
- **Translation:** a slide; described by a column vector $\begin{pmatrix}x\\y\end{pmatrix}$.
- **Reflection:** a flip; described by the equation of a mirror line.
- **Rotation:** a turn; described by angle, direction and centre.
- **Enlargement:** a scale-factor change from a centre of enlargement.
- **Congruent:** exactly the same shape and size.
- **Similar:** same shape, with corresponding angles equal and sides in the same ratio.
- **Locus:** the set of all points that satisfy a condition.
- **Perpendicular bisector:** the line that cuts a line segment in half at $90^\circ$.

Enlargement facts:

- Scale factor $k\gt 1$: enlargement.
- $0\lt k\lt 1$: reduction.
- $k\lt 0$: enlargement with a half-turn through the centre.
- Area scale factor $=k^2$; volume scale factor $=k^3$.

## 2. Transformations

**Translation:** move every vertex of the shape by the same column vector. A vector of $\begin{pmatrix}3\\-2\end{pmatrix}$ moves the shape 3 units right and 2 units down.

**Reflection:** reflect each vertex across the mirror line. The image is congruent to the object. A point on the mirror line stays fixed.

**Rotation:** turn the object about the centre of rotation. Give the angle, direction (clockwise or anticlockwise) and centre. A rotation of $180^\circ$ is the same in either direction.

**Enlargement:** multiply every distance from the centre of enlargement by the scale factor. Fractional scale factors are assessed at both tiers. **Higher only:** a negative scale factor puts the image on the opposite side of the centre of enlargement and turns it upside down.

**Combinations of transformations (G8):** when a shape is transformed twice, the final position and orientation may be described by a single transformation or a sequence. For example, two reflections in parallel lines give a translation; two reflections in intersecting lines give a rotation. The area and angles of the shape are invariant under translations, reflections and rotations; enlargement changes lengths and area but not angles.

![Coordinate grid showing a shape translated, reflected and enlarged, with each transformation labelled](images/aqa/maths-higher/aqa-h-transformations.png)

## 3. Congruence and similarity

Use the triangle congruence tests SSS, SAS, ASA and RHS to prove two triangles are congruent. If two triangles are similar, their corresponding angles are equal and their corresponding sides are in the same ratio.

For similar shapes with length scale factor $k$:

$$\frac{\text{image length}}{\text{original length}}=k \qquad \frac{\text{image area}}{\text{original area}}=k^2 \qquad \frac{\text{image volume}}{\text{original volume}}=k^3$$

For example, if two similar rectangles have lengths in the ratio $3:5$, their areas are in the ratio $9:25$. If their areas are in the ratio $16:49$, the length ratio is $\sqrt{16}:\sqrt{49}=4:7$.

![Two similar right-angled triangles with corresponding sides labelled and a scale factor of 2](images/aqa/maths-higher/aqa-h-similar-shapes.png)

## 4. Constructions

You need a ruler, compasses and sharp pencil. Leave all construction arcs visible.

- **Perpendicular bisector of a line segment:** open compasses more than half the length, draw arcs from both ends above and below, then join the two intersections.
- **Perpendicular from a point on a line:** draw arcs either side of the point on the line, then draw arcs above from those two points and join the top intersection to the original point.
- **Angle bisector:** draw an arc across both arms of the angle from the vertex, then draw arcs from the two crossing points and join their intersection to the vertex.
- **Constructing a $60^\circ$ angle:** draw a ray, draw an arc centred at the vertex to cross the ray, then draw another arc with the same radius from that crossing point. The intersection with the first arc gives the $60^\circ$ direction.
- **Loci:** a locus is the set of points satisfying a rule. The locus of points a fixed distance from a point is a circle; from a line is a pair of parallel lines; equidistant from two points is their perpendicular bisector; equidistant from two lines is the angle bisector. Distance from a point to a line is the perpendicular distance.

![Constructions of a perpendicular bisector and an angle bisector with compass arcs labelled](images/aqa/maths-higher/aqa-h-constructions.png)

## 5. Similarity in context

Scale drawings and maps use a scale factor. If a map has scale $1:50\,000$, then 4 cm on the map represents

$$4 \times 50\,000 = 200\,000\ \text{cm} = 2\ \text{km}$$

For similar solids, use the volume ratio to find the length ratio by taking a cube root.

## Worked examples

### Worked example 1 (easy)

Shape A is translated by $\begin{pmatrix}-4\\5\end{pmatrix}$ to shape B. Describe the translation from B back to A.

The reverse translation is $\begin{pmatrix}4\\-5\end{pmatrix}$: move 4 units right and 5 units down.

### Worked example 2 (exam-style)

A triangle has area $12\ \text{cm}^2$. It is enlarged with scale factor $-2$ about the origin. Find the area of the image and describe the position of the image relative to the centre.

The area scale factor is $(-2)^2=4$, so

$$\text{image area}=12 \times 4=48\ \text{cm}^2$$

The negative scale factor means the image is on the opposite side of the centre of enlargement, with a half-turn: each point is twice as far from the centre as the corresponding original point, in the opposite direction.

### Worked example 3 (exam-style)

Two similar bottles hold volumes of $250\ \text{ml}$ and $500\ \text{ml}$. The smaller bottle is 18 cm tall. Find the height of the larger bottle and the ratio of their surface areas.

The volume scale factor is

$$k^3=\frac{500}{250}=2 \implies k=\sqrt[3]{2}$$

Since the bottles are similar, the height of the larger bottle is

$$18 \times \sqrt[3]{2}=18 \times 1.2599\ldots=22.7\ \text{cm}\ (3\ \text{s.f.})$$

The surface-area ratio is $k^2=(\sqrt[3]{2})^2=2^{2/3}$, so the larger bottle has $2^{2/3}\approx 1.59$ times the surface area, or a surface-area ratio of $1:2^{2/3}$.

## Exam tips

- Give all three pieces of information for a rotation: angle, direction and centre.
- Give the mirror line equation for a reflection, and the column vector for a translation.
- For enlargement, draw rays from the centre through the vertices to locate the image.
- In similar-shape questions, identify whether the given ratio is length, area or volume.
- Leave compass arcs visible in constructions; marks are given for them.
- Remember that angles do not change under any of these transformations.

## Common mistakes

- Describing a rotation without a centre or without the direction of turn.
- Using the length scale factor for an area or volume.
- Forgetting that a negative scale factor reverses the image through the centre.
- Thinking a translation changes the size or orientation of a shape.
- Erasing construction arcs, which loses method marks.
- Describing the locus of points equidistant from two intersecting lines as a pair of parallel lines; it is the pair of angle bisectors.

## Higher tier notes

The **Higher-only** content is **negative scale factors** (G7), **combinations of rotations, reflections and translations** (G8) and **area and volume relationships in similar figures** (G19). Ruler-and-compass constructions and loci (G2), congruence criteria and proofs (G5–G6), and fractional enlargements are additional foundation content assessed at both tiers. Both tiers also meet translations, reflections, rotations, positive enlargements and similarity for lengths. Higher papers may test all Foundation content too.

## Spec references

- **G2:** standard ruler and compass constructions, loci problems and perpendicular distance.
- **G5–G6:** congruence criteria; using angle facts, congruence and similarity to derive results and simple proofs.
- **G7:** congruent and similar shapes by rotation, reflection, translation and enlargement, including fractional and negative scale factors (Higher only for negative scale factors).
- **G8:** changes and invariance of combinations of rotations, reflections and translations (Higher only).
- **G19:** congruence and similarity, relationships between lengths, areas and volumes in similar figures.
- **R2, R12:** scale factors, scale diagrams and maps; lengths, areas and volumes using ratio notation and scale factors.
