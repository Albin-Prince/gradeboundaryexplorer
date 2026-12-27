**Specification:** Edexcel GCSE Mathematics 1MA1 · **Tier:** Higher · **Topic:** Further Graphs and Functions · **Spec references:** A12 (Higher-only exponential and trigonometric graphs), A13, A14 (Higher parts), A15, A16, A20, R15

Higher tier graphs include exponential and trigonometric curves, transformations of graphs, tangents and areas under curves, the equation of a circle, and approximate solutions by iteration.

## 1. Key terms and formulas

- **Exponential graph:** $y=k^x$ for $k\gt 0$; it passes through $(0,1)$ and grows or decays rapidly.
- **Trigonometric graphs:** $y=\sin x$, $y=\cos x$ and $y=\tan x$ with $x$ in degrees.
- **Asymptote:** a line that a curve approaches but never touches.
- **Transformation:** a translation, reflection or stretch of a graph.
- **Tangent:** a straight line that touches a curve at one point and has the same gradient there.
- **Chord:** a straight line joining two points on a curve.
- **Iteration:** repeated use of a formula $x_{n+1}=g(x_n)$ to get closer to a solution.

Graph transformations for $y=f(x)$:

- $y=f(x)+a$: translation by vector $\binom{0}{a}$.
- $y=f(x-a)$: translation by vector $\binom{a}{0}$ (moves right when $a\gt 0$).
- $y=-f(x)$: reflection in the x-axis.
- $y=f(-x)$: reflection in the y-axis.
- $y=af(x)$: vertical stretch with scale factor $a$.
- $y=f(ax)$: horizontal stretch with scale factor $\frac{1}{a}$.

The circle with centre at the origin and radius $r$ has equation:

$$x^2 + y^2 = r^2$$

A tangent to a circle is perpendicular to the radius at the point of contact.

![Key graph shapes including exponential and trigonometric graphs](images/edexcel/maths-higher/edexcel-h-key-graphs.png)

## 2. Exponential and trigonometric graphs

**Higher only:** sketch $y=k^x$ for positive $k$. For $y=2^x$, the graph passes through $(0,1)$, $(1,2)$ and $(2,4)$; as $x$ becomes negative the curve approaches the x-axis but never touches it.

For $y=\sin x$ and $y=\cos x$, the graphs repeat every $360^\circ$. $\sin x$ starts at $(0,0)$ and has a maximum of 1 at $90^\circ$; $\cos x$ starts at $(0,1)$. For $y=\tan x$, the graph repeats every $180^\circ$ and has vertical asymptotes at $90^\circ$, $270^\circ$ and so on.

For all three graphs, the y-values stay between $-1$ and $1$ for sine and cosine. Remember values in degrees: $\sin 30^\circ=\frac{1}{2}$, $\sin 90^\circ=1$, $\cos 60^\circ=\frac{1}{2}$, $\tan 45^\circ=1$.

## 3. Graph transformations

**Higher only:** describe and sketch translations and reflections of a known graph.

- Inside the bracket changes the x-coordinate and works in the opposite direction: $f(x-3)$ moves the graph 3 units right.
- Outside the bracket changes the y-coordinate and works in the expected direction: $f(x)+3$ moves the graph 3 units up.
- Compare key points, not just the general shape. If $(0,0)$ is a point on $y=f(x)$, the point $(a,b)$ is on $y=f(x-a)+b$.

![Transforming y = x² to y = (x − 2)² + 1](images/edexcel/maths-higher/edexcel-h-graph-transformations.png)

## 4. Gradients, areas and rates of change

**Higher only:** estimate the gradient of a curve by drawing a tangent at a point and finding its gradient. The gradient of a distance–time graph is speed; the gradient of a velocity–time graph is acceleration. This gradient is the instantaneous rate of change.

The gradient of a chord gives an average rate of change between two points. To estimate the area under a curve, split the region into strips (for example trapeziums) and add the areas. On a velocity–time graph, the area under the curve is the distance travelled.

![Tangent gradient and area under a curve](images/edexcel/maths-higher/edexcel-h-rates-of-change.png)

## 5. Equation of a circle and tangent

**Higher only:** the circle $x^2+y^2=r^2$ has centre $(0,0)$ and radius $r$.

To find the tangent at a point $P$ on the circle, find the gradient of the radius from the origin to $P$, take its negative reciprocal to get the tangent gradient, then use $y-y_1=m(x-x_1)$.

## 6. Iteration

**Higher only:** solve an equation approximately by rearranging it into the form $x=g(x)$ and using:

$$x_{n+1}=g(x_n)$$

Start with an estimate $x_0$, substitute it to get $x_1$, then repeat. If the values settle towards a limit, the sequence converges to a solution. Keep previous values in your calculator or write them in a table to the accuracy asked.

For example, to solve $x^2=5$ using $x_{n+1}=\frac{1}{2}\left(x_n+\frac{5}{x_n}\right)$ with $x_0=2$: $x_1=2.25$, $x_2\approx2.2361$, $x_3\approx2.2361$, approaching $\sqrt{5}$.

## 7. Worked examples

### Worked example 1 (easy)

The graph of $y=f(x)$ is transformed to $y=f(x-2)+1$. Describe the transformation.

The graph moves 2 units to the right because of $x-2$ inside the bracket, and 1 unit up because of $+1$ outside. Every point $(x,y)$ maps to $(x+2,y+1)$.

### Worked example 2 (exam-style)

Find the equation of the tangent to the circle $x^2+y^2=25$ at the point $(3,4)$.

The radius joins $(0,0)$ to $(3,4)$, so its gradient is:

$$m_{\text{radius}} = \frac{4-0}{3-0} = \frac{4}{3}$$

The tangent is perpendicular to the radius, so its gradient is $-\frac{3}{4}$.

Use the point $(3,4)$:

$$y-4=-\frac{3}{4}(x-3)$$

$$y=-\frac{3}{4}x+\frac{9}{4}+4=-\frac{3}{4}x+\frac{25}{4}$$

Multiply by 4: $4y=-3x+25$, or $3x+4y=25$.

## 8. Exam tips

- For a tangent to a circle, always find the radius gradient first and then take the negative reciprocal.
- When sketching transformations, mark the images of key points such as intercepts and turning points.
- Make sure your calculator is in degree mode for trigonometric graphs and values.
- For a gradient estimate, draw a tangent as long as possible and pick points far apart on the tangent.
- For iteration, show at least two iterations and state the solution to the required number of decimal places.

## 9. Common mistakes

- Moving $f(x-2)$ two units left instead of right. Inside the bracket works in the opposite direction.
- Using the radius gradient as the tangent gradient; they are perpendicular.
- Writing the circle equation as $x^2+y^2=r$ instead of $x^2+y^2=r^2$.
- Reading the area under a curve as a gradient, or the gradient as an area.
- Using radians on a calculator when the question uses degrees.
- Forgetting that a tangent only touches the curve once locally; it can still cross the curve elsewhere.

## 10. Higher tier notes

**Higher only:** exponential and trigonometric graphs, graph transformations, gradients and areas under curves (including rates of change), the equation of a circle and its tangent, and iteration. Foundation tier does not include these topics.

## 11. Spec references

- **A12:** linear, quadratic, cubic and reciprocal graphs; Higher-only exponential graphs $y=k^x$ and trigonometric graphs $y=\sin x$, $y=\cos x$, $y=\tan x$.
- **A13:** Higher-only translations and reflections of graphs of functions.
- **A14:** graphs in real contexts, including Higher-only reciprocal and exponential graphs.
- **A15:** Higher-only estimating gradients and areas under non-linear graphs and interpreting them.
- **A16:** Higher-only equation of a circle centred at the origin and the tangent at a point.
- **A20:** Higher-only approximate solutions to equations by iteration.
- **R15:** Higher-only average and instantaneous rates of change from chords and tangents.
