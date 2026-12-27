**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Transformations, Similarity and Constructions · **Spec references:** 8.02, 8.06b, 9.01a–d, 9.02a–b, 9.04a–c, 10.01c

This topic covers transformations of shapes, congruence and similarity, ruler and compass constructions, and loci. Higher tier includes fractional and negative enlargements, similarity proofs and combined transformations.

## Key terms and formulas

- **Transformation:** a rule that changes a shape's position, size or orientation. The original is the **object** and the result is the **image**.
- **Isometric transformation:** preserves length and angle. Reflection, rotation and translation are isometric. Enlargement is not.
- **Column vector:** $\begin{pmatrix} a \\ b \end{pmatrix}$ describes a translation $a$ units right and $b$ units up.
- **Rotation:** turns a shape about a centre through a given angle and direction.
- **Reflection:** flips a shape in a mirror line. The image is the mirror image of the object.
- **Enlargement:** multiplies all lengths from a centre of enlargement by a scale factor $k$.
- **Congruent:** exactly the same shape and size. **Similar:** the same shape but not necessarily the same size; corresponding angles are equal and corresponding sides are in the same ratio.
- **Length, area and volume scale factors:** if the length scale factor is $k$, the area scale factor is $k^2$ and the volume scale factor is $k^3$.
- **Locus:** the set of all points that satisfy a rule or condition.

## Translations and reflections

A translation moves every point by the same column vector. To translate point $P(3,-2)$ by $\begin{pmatrix} -5 \\ 7 \end{pmatrix}$, add the components:

$$P' = (3-5,\ -2+7) = (-2,5)$$

A translation does not change a shape's size or orientation, so it is an isometric transformation.

![Translation of triangle A by the column vector (5, -2) to triangle B](images/ocr/maths-higher/ocr-h-transformations-grid.png)

To reflect a shape, draw the mirror line and measure each vertex's perpendicular distance from it. The image vertex is the same distance on the other side. Reflection reverses orientation.

**Higher only:** you should be able to identify a mirror line of the form $x=a$, $y=b$ or $y=\pm x$ from an object and its image.

## Rotations

To rotate a shape, you need three pieces of information: the **centre of rotation**, the **angle** ($90^\circ$, $180^\circ$ or $270^\circ$) and the **direction** (clockwise or anticlockwise).

A $90^\circ$ clockwise rotation about the origin maps $(x,y)$ to $(y,-x)$. A $180^\circ$ rotation maps $(x,y)$ to $(-x,-y)$. Tracing paper is a reliable way to find the image.

**Higher only:** a rotation about a centre other than the origin can be found by using tracing paper, or by translating the centre to the origin, rotating, then translating back.

## Enlargements, congruence and similarity

To enlarge a shape from a centre of enlargement by scale factor $k$, multiply the distance of each vertex from the centre by $k$.

- If $k\gt 1$, the shape gets larger.
- If $0\lt k\lt 1$, the shape gets smaller.
- **Higher only:** if $k\lt 0$, the image is on the opposite side of the centre and is rotated through $180^\circ$.

To find the centre and scale factor from an object and image, draw lines through corresponding vertices; they meet at the centre. The scale factor is $\dfrac{\text{image length}}{\text{object length}}$.

**Higher only:** similar triangles can be proved using AA (two angles equal), SSS, SAS or RHS for congruent triangles. Congruent triangles are a special case of similar triangles with scale factor 1.

![Similar 3-4-5 and 6-8-10 triangles showing length, area and volume scale factors](images/ocr/maths-higher/ocr-h-similar-shapes.png)

For two similar triangles with scale factor 2, the lengths are twice as long, the areas are $2^2=4$ times larger and the volumes of corresponding solids are $2^3=8$ times larger. More generally:

$$\text{Area scale factor} = k^2, \qquad \text{Volume scale factor} = k^3$$

## Constructions and loci

Constructions use only a ruler and a pair of compasses (a ruler may be used to draw straight lines, but not to measure lengths).

![Perpendicular bisector of AB and angle bisector of angle PQR](images/ocr/maths-higher/ocr-h-constructions.png)

- **Perpendicular bisector of a line segment:** open the compasses to more than half the length of $AB$. Draw arcs from $A$ and from $B$ on both sides of the line. Draw a line through the two intersection points of the arcs.
- **Angle bisector:** draw an arc from the vertex to cross both arms of the angle. From those two crossing points, draw two more arcs that intersect inside the angle. Draw a line from the vertex through the intersection.
- **Perpendicular from a point to a line:** draw arcs centred on the point to cross the line at two points, then construct the perpendicular bisector of the segment between those two points.

Loci problems ask for a region or set of points:

- Points a fixed distance from a point form a circle.
- Points equidistant from two points lie on the perpendicular bisector of the segment joining them.
- Points equidistant from two lines lie on the angle bisectors.
- Points a fixed distance from a line lie on two parallel lines, one on each side.
- Remember to leave the compass arcs visible. They earn method marks.

## Combined transformations

Two transformations can be combined. A reflection followed by another reflection in a parallel mirror line is a translation. Two reflections in intersecting lines give a rotation. A translation followed by a rotation gives a rotation and can be described as a single transformation. When asked to describe a transformation fully, state the type, the centre or mirror line, the angle and direction, or the vector, as appropriate.

## Worked examples

### Worked example 1 (easy)

Translate the point $P(3,-2)$ by the column vector $\begin{pmatrix} -5 \\ 7 \end{pmatrix}$.

Add the components of the vector to the coordinates of $P$:

$$x\text{-coordinate} = 3+(-5) = -2, \qquad y\text{-coordinate} = -2+7 = 5$$

The image is $P'(-2,5)$.

### Worked example 2 (exam-style)

Two solid cylinders are similar. The small cylinder has height $6\ \text{cm}$, surface area $48\ \text{cm}^2$ and volume $80\ \text{cm}^3$. The large cylinder has height $15\ \text{cm}$. Find the surface area and volume of the large cylinder.

Find the linear scale factor:

$$k = \frac{15}{6} = 2.5$$

The area scale factor is $k^2 = 2.5^2 = 6.25$:

$$\text{Surface area of large cylinder} = 48 \times 6.25 = 300\ \text{cm}^2$$

The volume scale factor is $k^3 = 2.5^3 = 15.625$:

$$\text{Volume of large cylinder} = 80 \times 15.625 = 1250\ \text{cm}^3$$

The large cylinder has surface area $300\ \text{cm}^2$ and volume $1250\ \text{cm}^3$.

## Exam tips

- When describing a transformation, give every required detail: "rotation, $90^\circ$ clockwise about $(0,0)$" or "translation by vector ...".
- Use tracing paper for rotations and reflections, then transfer the image carefully to the grid.
- For an enlargement, check whether a negative scale factor should put the image on the opposite side of the centre.
- Always leave your compass arcs on a construction. Do not erase them.
- For similar shapes, decide whether the question needs a length, area or volume scale factor before multiplying.

## Common mistakes

- Describing a translation with a vector that has the wrong signs, or giving a distance and direction instead of a column vector.
- Rotating a shape about its own vertex instead of the stated centre.
- Using the length scale factor for an area or volume. Square it for area; cube it for volume.
- Thinking that all similar shapes are congruent. Similar shapes can be different sizes.
- Forgetting to state the centre of rotation or the mirror line in a description.
- Using a ruler to measure lengths during a construction, which is not allowed.

## Higher tier notes

- **Higher only:** identify mirror lines of the form $x=a$, $y=b$ or $y=\pm x$ (9.01a).
- **Higher only:** perform and identify enlargements with fractional and negative scale factors (9.04b).
- **Higher only:** areas and volumes of similar shapes using $k^2$ and $k^3$; prove triangles are similar or congruent (9.02a–b, 9.04a–c).
- **Higher only:** perform a sequence of transformations and describe the single equivalent transformation (9.01d).
- Both tiers carry out reflections, rotations, translations and positive whole-number enlargements, and use ruler and compass constructions.

## Spec references

- 8.02 Ruler and compass constructions
- 8.06b Plans, elevations and 3D representations
- 9.01a Reflection; 9.01b Rotation; 9.01c Translation; 9.01d Combinations of transformations
- 9.02a–b Congruent triangles and simple proofs
- 9.04a Similar triangles; 9.04b Enlargement, including fractional and negative scale factors (Higher only); 9.04c Similar shapes: length, area and volume scale factors
- 10.01c Maps and scale drawings
