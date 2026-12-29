**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.6 F: Further vectors (F5–F6).

## 1. Vector product

For $\mathbf a=(a_1,a_2,a_3)$ and $\mathbf b=(b_1,b_2,b_3)$,
$$\mathbf a\times\mathbf b=\begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\a_1&a_2&a_3\\b_1&b_2&b_3\end{vmatrix}.$$
The result is perpendicular to both $\mathbf a$ and $\mathbf b$, with magnitude $|\mathbf a||\mathbf b|\sin\theta$. It is anti-commutative: $\mathbf b\times\mathbf a=-(\mathbf a\times\mathbf b)$. The area of a triangle with adjacent sides $\mathbf a$ and $\mathbf b$ is $\frac12|\mathbf a\times\mathbf b|$. A line can be written $(\mathbf r-\mathbf a)\times\mathbf b=\mathbf 0$.

## 2. Intersections

To find the intersection of two lines, equate their vector equations, solve two component equations for the parameters, then check the third component. If the parameters are inconsistent, the lines are skew or parallel. For a line and a plane, substitute $\mathbf r=\mathbf a+t\mathbf b$ into $\mathbf r\cdot\mathbf n=d$ and solve for $t$; if $\mathbf b\cdot\mathbf n=0$, the line is parallel to the plane (or lies in it).

## 3. Perpendicular distances

- Point $P$ to plane $\mathbf r\cdot\mathbf n=d$: distance $=\frac{|\mathbf p\cdot\mathbf n-d|}{|\mathbf n|}$.
- Point $P$ to line through $A$ direction $\mathbf b$: distance $=\frac{|(\mathbf p-\mathbf a)\times\mathbf b|}{|\mathbf b|}$.
- Distance between skew lines: use the scalar projection of the vector between points on the lines onto $\mathbf n=\mathbf b_1\times\mathbf b_2$: distance $=\frac{|(\mathbf a_2-\mathbf a_1)\cdot\mathbf n|}{|\mathbf n|}$.

## 4. Worked example

Find the distance from $P(1,2,3)$ to the plane $2x-y+2z=4$. $\mathbf p\cdot\mathbf n=2-2+6=6$, $|\mathbf n|=\sqrt{4+1+4}=3$, so distance $=\frac{|6-4|}{3}=\frac23$.

## 5. Exam tips and common mistakes

- Check the order of the cross product; reversing it changes the sign.
- Use the correct normal or direction vector in distance formulae.
- When solving line intersections, always check all three components.
- Common mistakes: forgetting the absolute value in distances, and using the vector product when a scalar product is needed.
