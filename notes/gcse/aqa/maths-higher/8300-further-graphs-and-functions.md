**Specification:** AQA GCSE Mathematics 8300 (Higher tier) · **Topic:** Further Graphs and Functions · **Spec references:** A12–A16, R15

This Higher-tier topic covers the shapes of cubic, reciprocal, exponential and trigonometric graphs; transformations of graphs; gradients of curves and areas under graphs; and the equation of a circle. You need to recognise each graph from its equation and sketch it accurately.

## 1. Key terms and formulas

- **Cubic graph:** the graph of $y=ax^3+bx^2+cx+d$; it has an S-like shape with up to two turning points.
- **Reciprocal graph:** the graph of $y=\frac{k}{x}$; it has two branches and does not touch either axis.
- **Exponential graph:** the graph of $y=k^x$ for $k\gt 0$; it passes through $(0,1)$ and grows or decays rapidly.
- **Tangent:** a straight line that touches a curve at a single point and has the same gradient as the curve there.
- **Chord:** a straight line joining two points on a curve; its gradient gives an average rate of change.
- **Circle equation:** $x^2+y^2=r^2$ is a circle of radius $r$ centred at the origin $(0,0)$.

Gradient of a curve at a point = gradient of the tangent at that point (instantaneous rate of change).

$$m_{\text{tangent}} = -\frac{1}{m_{\text{radius}}}$$

## 2. Recognising graph shapes

Learn the basic shapes and key features.

![Four panels showing the shapes of quadratic, cubic, reciprocal and exponential graphs with key features labelled](images/aqa/maths-higher/aqa-h-graph-shapes.png)

| Graph | Equation | Key features |
| --- | --- | --- |
| Quadratic | $y=ax^2+bx+c$ | Parabola; one turning point; symmetric |
| Cubic | $y=ax^3+\cdots$ | S-shape; up to two turning points; $a\gt 0$ rises from bottom left to top right |
| Reciprocal | $y=\frac{k}{x}$ | Two branches in opposite quadrants; does not cross the axes |
| Exponential | $y=k^x$ | Always positive; passes through $(0,1)$; grows steeply for $k\gt 1$ |
| Trigonometric | $y=\sin x$, $\cos x$, $\tan x$ | Wave shapes; $\sin$ and $\cos$ repeat every $360^\circ$, $\tan$ every $180^\circ$ |

**Sketching tips:** show the general shape, the coordinates of any intercepts and turning points, and any asymptotes. Label the curve clearly.

## 3. Transformations of graphs

For a graph $y=f(x)$:

- $y=f(x)+a$: translate $a$ units up (negative $a$ moves down).
- $y=f(x-a)$: translate $a$ units right (negative $a$ moves left).
- $y=-f(x)$: reflect in the $x$-axis.
- $y=f(-x)$: reflect in the $y$-axis.

Remember the counter-intuitive rule: a change **inside** the bracket affects $x$ and works in the opposite direction; a change **outside** affects $y$ and works in the expected direction.

For example, if $f(x)=x^2$, then $y=f(x-3)=(x-3)^2$ moves the graph 3 units to the right, while $y=f(x)+2=x^2+2$ moves it 2 units up. The turning point $(0,0)$ becomes $(3,0)$ and $(0,2)$ respectively.

![Two sketches showing y = f(x) and transformed graphs with a shift right and a reflection in the x-axis](images/aqa/maths-higher/aqa-h-graph-transform.png)

## 4. Gradients and areas under graphs

A **chord** between two points on a curve gives the average rate of change over that interval:

$$\text{average rate of change} = \frac{f(x_2)-f(x_1)}{x_2-x_1}$$

A **tangent** at a point gives the instantaneous rate of change.

To estimate the gradient at a point, draw a tangent by eye, choose two points on the tangent that are far apart, and use $\frac{\text{change in }y}{\text{change in }x}$.

To estimate the area under a curve, split the region into triangles, rectangles and trapezia, or use strips of equal width (trapezia rule). On a velocity–time graph, the area under the curve is the distance travelled.

## 5. Equation of a circle (Higher only)

A circle centred at the origin with radius $r$ has equation

$$x^2+y^2=r^2$$

For example, $x^2+y^2=25$ is a circle of radius 5 centred at $(0,0)$. The point $(3,4)$ lies on the circle because $3^2+4^2=9+16=25$.

The radius at $(3,4)$ has gradient

$$m_{\text{radius}}=\frac{4-0}{3-0}=\frac{4}{3}$$

The tangent at that point is perpendicular to the radius, so its gradient is

$$m_{\text{tangent}}=-\frac{1}{4/3}=-\frac{3}{4}$$

Use $y-y_1=m(x-x_1)$ to find the tangent equation.

## Worked examples

### Worked example 1 (easy)

Sketch the graph of $y=\frac{3}{x}$ for $x \ne 0$.

The coefficient 3 is positive, so the branches lie in the first and third quadrants. When $x=1$, $y=3$; when $x=3$, $y=1$; when $x=-1$, $y=-3$. As $x$ gets very large, $y$ gets close to 0 but never reaches it. The axes are asymptotes. Draw one smooth branch in each quadrant without touching the axes.

### Worked example 2 (exam-style)

The circle has equation $x^2+y^2=25$. Find the equation of the tangent to the circle at the point $(-4,3)$.

Check the point: $(-4)^2+3^2=16+9=25$.

The radius joins $(0,0)$ to $(-4,3)$, so its gradient is

$$m_r=\frac{3-0}{-4-0}=-\frac{3}{4}$$

The tangent gradient is the negative reciprocal:

$$m_t=-\frac{1}{-3/4}=\frac{4}{3}$$

Use the point-slope form with $(-4,3)$:

$$y-3=\frac{4}{3}(x+4) \implies y=\frac{4}{3}x+\frac{16}{3}+3=\frac{4}{3}x+\frac{25}{3}$$

The tangent is $y=\frac{4}{3}x+\frac{25}{3}$.

### Worked example 3 (exam-style)

A car's velocity $v$ m/s is modelled by $v=t^2$ for $0 \le t \le 4$. Estimate the distance travelled in the first 4 seconds using four strips of width 1 and the midpoint of each strip.

Using the midpoints $t=0.5,1.5,2.5,3.5$:

$$v(0.5)=0.25,\quad v(1.5)=2.25,\quad v(2.5)=6.25,\quad v(3.5)=12.25$$

Each strip is a rectangle of width 1, so

$$\text{distance} \approx 1(0.25+2.25+6.25+12.25)=21\ \text{m}$$

This is an estimate; the exact area under $v=t^2$ from 0 to 4 is $\frac{4^3}{3}\approx 21.3\ \text{m}$.

## Exam tips

- Learn the basic graph shapes so you can sketch them quickly.
- For graph transformations, decide whether the change is inside or outside the bracket first.
- When drawing a tangent, use a ruler and make sure it touches the curve at exactly one point near the point of interest.
- On a circle, the tangent is always perpendicular to the radius at the point of contact.
- Estimate areas using shapes whose area formulas you know, and show your working.
- State units for rates of change and for areas under real graphs.

## Common mistakes

- Moving $y=f(x-3)$ 3 units left instead of right.
- Reflecting in the wrong axis: $-f(x)$ reflects in the $x$-axis, while $f(-x)$ reflects in the $y$-axis.
- Forgetting the radius of $x^2+y^2=49$ is 7, not 49 or 24.5.
- Using the radius gradient as the tangent gradient instead of the negative reciprocal.
- Trying to sketch $y=k^x$ through the origin. It passes through $(0,1)$, not $(0,0)$.
- Confusing a chord with a tangent. A chord joins two points on the curve; a tangent touches at one point.

## Higher tier notes

A12 includes cubic, reciprocal, exponential and trigonometric graphs (Higher only for exponential and trigonometric graphs). A13 (translations and reflections of functions), A15 (gradients and areas under graphs), A16 (circle equation and tangent) and R15 (average and instantaneous rates of change) are **Higher only**. Foundation students only meet linear and quadratic graphs, simple cubic and reciprocal graphs, and graphs in real contexts.

## Spec references

- **A12:** recognise, sketch and interpret linear, quadratic, cubic, reciprocal, exponential and trigonometric graphs (Higher only for exponential and trigonometric).
- **A13:** sketch translations and reflections of a given function (Higher only).
- **A14:** plot and interpret graphs of non-standard functions in real contexts, including reciprocal and exponential graphs.
- **A15:** calculate or estimate gradients of graphs and areas under graphs; interpret distance–time, velocity–time and financial graphs (Higher only).
- **A16:** equation of a circle centred at the origin and tangent at a given point (Higher only).
- **R15:** gradient at a point on a curve as instantaneous rate of change; average and instantaneous rates (Higher only).
