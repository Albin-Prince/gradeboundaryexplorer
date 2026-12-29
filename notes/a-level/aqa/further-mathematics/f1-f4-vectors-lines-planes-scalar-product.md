**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.6 F: Further vectors (F1–F4).

## 1. Lines in 3D

A line through point $A$ with position vector $\mathbf a$ and direction $\mathbf b$ has equation $\mathbf r=\mathbf a+t\mathbf b$. Its Cartesian form is
$$\frac{x-a_1}{b_1}=\frac{y-a_2}{b_2}=\frac{z-a_3}{b_3},$$
where zero components are handled by separate equations. Two lines are parallel if their direction vectors are scalar multiples; they may be skew if they do not intersect.

## 2. Planes

A plane with normal vector $\mathbf n$ through point $A$ has equation $\mathbf r\cdot\mathbf n=\mathbf a\cdot\mathbf n=d$, or $n_1x+n_2y+n_3z=d$. To find a plane through three points, use two direction vectors in the plane and take their cross product to find $\mathbf n$.

## 3. Scalar product, angles and perpendicularity

The scalar product is $\mathbf a\cdot\mathbf b=a_1b_1+a_2b_2+a_3b_3=|\mathbf a||\mathbf b|\cos\theta$, where $\theta$ is the angle between the vectors. Hence $\cos\theta=\frac{\mathbf a\cdot\mathbf b}{|\mathbf a||\mathbf b|}$. Vectors are perpendicular when $\mathbf a\cdot\mathbf b=0$. Use the direction vectors for the angle between lines, the normals for the angle between planes, and the normal and line direction for the angle between a line and a plane.

## 4. Worked example

Find the angle between the planes $x+2y+2z=1$ and $2x-y+2z=3$. Normals are $\mathbf n_1=(1,2,2)$ and $\mathbf n_2=(2,-1,2)$. $\mathbf n_1\cdot\mathbf n_2=2-2+4=4$, and $|\mathbf n_1|=|\mathbf n_2|=3$, so $\cos\theta=\frac49$ and $\theta\approx63.6^\circ$. The acute angle between the planes is $63.6^\circ$.

## 5. Exam tips and common mistakes

- State the normal vector explicitly for a plane.
- For the angle between a line and a plane, use the angle between the line and the normal, then take $90^\circ-\theta$ (or use $\sin$).
- Check whether the question asks for an exact value or degrees to a stated accuracy.
- Common mistakes: using position vectors instead of direction vectors, and confusing plane normal with a direction in the plane.
