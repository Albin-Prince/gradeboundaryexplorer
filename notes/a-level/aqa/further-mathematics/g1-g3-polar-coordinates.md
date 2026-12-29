**Specification:** AQA A-Level Further Mathematics 7367 — 3.2.7 G: Polar coordinates (G1–G3).

## 1. Polar coordinates and conversion

A point with polar coordinates $(r,\theta)$ has $x=r\cos\theta$, $y=r\sin\theta$, where $r\ge0$ typically and $\theta$ is measured in radians anticlockwise from the positive $x$-axis. Conversely, $r^2=x^2+y^2$ and $\tan\theta=y/x$, with the quadrant chosen from $(x,y)$. The same point has infinitely many polar representations $(r,\theta+2k\pi)$ and $(-r,\theta+(2k+1)\pi)$.

## 2. Sketching polar curves

For $r=f(\theta)$, make a table of key values, identify maximum and minimum $r$, and note symmetries: $r(\theta)=r(-\theta)$ gives symmetry about the initial line, and $r(\pi-\theta)=r(\theta)$ gives symmetry about the line $\theta=\pi/2$. Know standard curves: $r=a$ (circle centre pole), $r=2a\cos\theta$ (circle through the pole, centre on the initial line), $r=a(1+\cos\theta)$ (cardioid) and $r=a\sin n\theta$ (rose curves).

## 3. Area enclosed by a polar curve

For $r=f(\theta)$ between $\theta=\alpha$ and $\theta=\beta$,
$$A=\frac12\int_\alpha^\beta r^2\,d\theta.$$
Use exact limits where the curve meets the pole or repeats. For a region bounded by a polar curve and a ray, integrate over the appropriate angle interval; for a region inside two curves, subtract the inner area from the outer area. Use trigonometric identities to integrate $\cos^2\theta$ and $\sin^2\theta$.

## 4. Worked example

Find the area enclosed by the cardioid $r=a(1+\cos\theta)$. By symmetry about the initial line, integrate from $0$ to $\pi$ and double:
$$A=2\cdot\frac12\int_0^\pi a^2(1+\cos\theta)^2\,d\theta=a^2\int_0^\pi\left(1+2\cos\theta+\frac{1+\cos2\theta}{2}\right)d\theta=\frac32\pi a^2.$$

## 5. Exam tips and common mistakes

- Use radians and set the calculator to radians.
- Determine the correct interval where the curve is traced once.
- For symmetry, double only the correct half and check the limits.
- Common mistakes: forgetting the $\frac12$ in the area formula, using $\int r\,d\theta$ instead of $\int r^2\,d\theta$, and squaring $(1+\cos\theta)$ incorrectly.
