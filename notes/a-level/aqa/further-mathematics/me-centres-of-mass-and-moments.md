**Specification:** AQA A-Level Further Mathematics 7367 — 3.3.5 ME: Centres of mass and moments (ME1–ME6).

## 1. Centres of mass of particles and composites

For particles of masses $m_i$ at position vectors $\mathbf r_i$, the centre of mass is $\bar{\mathbf r}=\frac{\sum m_i\mathbf r_i}{\sum m_i}$. For a composite body made of standard shapes, take moments about axes using areas (laminas), lengths (wires) or volumes as appropriate. Subtract a hole as a negative mass. State which coordinate you are finding and use symmetry where possible.

## 2. Laminas and solids by integration

For a uniform lamina bounded by $y=f(x)$ and the $x$-axis between $x=a$ and $x=b$, the centroid is
$$\bar x=\frac{\int_a^b xy\,dx}{\int_a^b y\,dx},\qquad \bar y=\frac{\frac12\int_a^b y^2\,dx}{\int_a^b y\,dx}.$$
For a solid formed by rotating the region about the $x$-axis, the $x$-coordinate of the centre of mass is
$$\bar x=\frac{\int_a^b xy^2\,dx}{\int_a^b y^2\,dx}.$$
The volume is $\pi\int y^2dx$ and the mass is proportional to volume for a uniform solid.

## 3. Equilibrium, sliding and toppling

A rigid body is in equilibrium when the resultant force and resultant moment are zero. A couple consists of two equal and opposite parallel forces and has moment $Fd$. For sliding, compare the required friction with the limiting friction $F=\mu R$; for toppling about a pivot or edge, the line of action of the weight passes through the edge at the critical point. On an inclined plane, resolve weight into components along and perpendicular to the plane and take moments about the potential pivot.

## 4. Worked example

A uniform lamina occupies the region under $y=x$ from $x=0$ to $x=2$. Area $=\int_0^2x\,dx=2$. $\bar x=\frac{\int_0^2x^2dx}{2}=\frac{8/3}{2}=\frac43$ and $\bar y=\frac{\frac12\int_0^2x^2dx}{2}=\frac{4/3}{2}=\frac23$. The centroid lies on $y=\frac{x}{2}$ as expected for a triangle.

## 5. Exam tips and common mistakes

- Use symmetry to identify one coordinate immediately.
- For toppling, take moments about the edge or pivot; the normal reaction acts there at the point of toppling.
- Remember a couple has zero resultant force but a non-zero moment.
- Common mistakes: using $\int y^2dx$ instead of $\frac12\int y^2dx$ for $\bar y$, and forgetting to subtract a removed region.
