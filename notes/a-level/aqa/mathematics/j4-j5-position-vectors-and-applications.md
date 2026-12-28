**Specification:** AQA A-Level Mathematics 7357 — 3.11 J: Vectors, J4–J5 (position vectors, distances and vector applications).

## 1. Position vectors

The **position vector** of a point $A$ is the vector $\overrightarrow{OA}$ from a fixed origin $O$ to $A$. If $A$ has coordinates $(x_1,y_1,z_1)$ and $B$ has coordinates $(x_2,y_2,z_2)$, then

$$
\overrightarrow{AB}=\overrightarrow{OB}-\overrightarrow{OA}
=(x_2-x_1)\mathbf i+(y_2-y_1)\mathbf j+(z_2-z_1)\mathbf k.
$$

The distance between $A$ and $B$ is the magnitude:

$$
|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}.
$$

**Worked example.** For $A(1,-2,3)$ and $B(4,1,5)$,

$$
\overrightarrow{AB}=3\mathbf i+3\mathbf j+2\mathbf k,\qquad
|AB|=\sqrt{9+9+4}=\sqrt{22}.
$$

The position vector of the midpoint of $AB$ is $\frac12(\overrightarrow{OA}+\overrightarrow{OB})$.

## 2. Geometric problems in pure mathematics

Vectors are ideal for proving geometric facts:

- **Parallel lines:** $\overrightarrow{AB}=k\overrightarrow{CD}$ means the lines are parallel.
- **Collinear points:** $A,B,C$ lie on a line when $\overrightarrow{AB}=k\overrightarrow{AC}$ for some scalar $k$.
- **Midpoints and ratios:** to divide $AB$ in the ratio $m:n$, use $\frac{n\overrightarrow{OA}+m\overrightarrow{OB}}{m+n}$.
- **Angles:** use the dot product if covered, or right-angled triangle trigonometry for simple configurations.

**Worked example.** Show that the midpoint of one side of a triangle and the midpoint of another side give a vector parallel to the third side and half its length. If $M$ is the midpoint of $AB$ and $N$ of $AC$, then

$$
\overrightarrow{MN}=\overrightarrow{AN}-\overrightarrow{AM}
=\tfrac12\overrightarrow{AC}-\tfrac12\overrightarrow{AB}
=\tfrac12(\overrightarrow{AC}-\overrightarrow{AB})=\tfrac12\overrightarrow{BC}.
$$

## 3. Vectors in mechanics

Forces and velocities add as vectors. In two dimensions, split into horizontal and vertical components, or use $x,y$ axes. A particle in equilibrium has resultant force zero: the vector sum of all forces is $\mathbf 0$.

For constant acceleration, the vector equations $\mathbf v=\mathbf u+\mathbf a t$ and $\mathbf s=\mathbf u t+\frac12\mathbf a t^2$ hold component by component. For a moving body, velocity is the rate of change of the position vector: $\mathbf v=\frac{d\mathbf r}{dt}$, and acceleration $\mathbf a=\frac{d\mathbf v}{dt}$.

## 4. Exam tips

- Write vectors as column vectors or in $\mathbf i,\mathbf j$ form consistently.
- For distance, subtract position vectors first, then find the magnitude.
- Use ratios carefully: a point dividing $AB$ in ratio $m:n$ is closer to $A$ if $m<n$.
- In mechanics, draw a force diagram and choose perpendicular axes to simplify resolution.

## 5. Common mistakes

- Adding position vectors when you need the vector between two points: subtract, do not add.
- Forgetting to square the $z$ component in three dimensions.
- Treating a scalar multiple as changing direction but not magnitude, or vice versa.
- Losing the direction when calculating a resultant by adding magnitudes only.
