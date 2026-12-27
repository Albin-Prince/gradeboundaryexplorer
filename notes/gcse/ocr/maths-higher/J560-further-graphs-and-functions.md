**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Further Graphs and Functions · **Spec references:** 6.03e, 6.05a, 7.01b–f, 7.02b, 7.03a, 7.04b–c

This Higher-tier topic covers the graphs you must recognise, the equation of a circle, transformations of graphs, functions, iteration and rates of change. You need to connect algebraic rules with the shapes of their graphs.

## Key terms and formulas

- **Function notation:** $f(x)$ means the output of the function $f$ for input $x$.
- **Cubic graph:** $y=x^3$ has an S-shape through the origin.
- **Reciprocal graph:** $y=\dfrac{1}{x}$ has two branches and asymptotes at $x=0$ and $y=0$.
- **Exponential graph:** $y=k^x$ for $k\gt 1$ rises faster and faster; for $0\lt k\lt 1$ it falls towards zero. It always crosses the y-axis at $(0,1)$ and stays positive.
- **Trigonometric graphs:** $y=\sin x$, $y=\cos x$ and $y=\tan x$, with angles in degrees.
- **Circle:** the graph of $x^2+y^2=r^2$ is a circle with centre $(0,0)$ and radius $r$.
- **Graph transformations:** $f(x)+a$ shifts up by $a$; $f(x+a)$ shifts left by $a$; $-f(x)$ reflects in the x-axis; $f(-x)$ reflects in the y-axis.
- **Iteration:** a repeated rule $x_{n+1}=g(x_n)$ that approaches a root of an equation.

## Recognising graph shapes

You must recognise and sketch these graphs and know their key features.

![Four graph shapes: quadratic, cubic, reciprocal and exponential](images/ocr/maths-higher/ocr-h-function-graphs.png)

| Graph | Shape | Key features |
| --- | --- | --- |
| $y=x^2$ | U-shaped parabola | Vertex $(0,0)$, line of symmetry $x=0$ |
| $y=x^3$ | S-shaped curve | Passes through $(0,0)$; rotational symmetry about the origin |
| $y=\dfrac{1}{x}$ | Two branches | Asymptotes at $x=0$ and $y=0$; never touches the axes |
| $y=k^x$ | Exponential curve | Passes through $(0,1)$; always positive; $k\gt 1$ grows, $0\lt k\lt 1$ decays |
| $y=\sin x$ | Wave | Period $360^\circ$; range $-1 \le y \le 1$; passes through $(0,0)$ |
| $y=\cos x$ | Wave | Period $360^\circ$; range $-1 \le y \le 1$; maximum at $(0,1)$ |

A quadratic graph $y=(x-p)^2+q$ has a turning point at $(p,q)$. Completing the square lets you sketch the graph without a table of values.

## The equation of a circle (Higher only)

**Higher only:** a circle with centre $(0,0)$ and radius $r$ has equation:

$$x^2+y^2=r^2$$

For example, $x^2+y^2=25$ has radius 5. A point $(x,y)$ lies on the circle if it satisfies the equation. For $(3,4)$, $3^2+4^2=9+16=25$, so $(3,4)$ lies on the circle.

![Circle x^2 + y^2 = 25 passing through (3, 4)](images/ocr/maths-higher/ocr-h-circle-equation.png)

To find the equation of a tangent at a point on the circle, use the fact that the tangent is perpendicular to the radius at that point. If the radius has gradient $m$, the tangent has gradient $-\dfrac{1}{m}$.

## Functions, composite functions and inverse functions (Higher only)

**Higher only:** $f(x)$ maps an input to a single output. Composite functions are evaluated from the inside out: $fg(x)$ means $f(g(x))$. For $f(x)=x^2$ and $g(x)=x+3$, $gf(2)=g(4)=7$, while $fg(2)=f(5)=25$.

The inverse function $f^{-1}(x)$ undoes $f$. To find it, write $y=f(x)$, swap $x$ and $y$, then rearrange for $y$. For $f(x)=4x-7$:

$$y=4x-7 \Rightarrow x=\frac{y+7}{4} \Rightarrow f^{-1}(x)=\frac{x+7}{4}$$

## Transformations of graphs (Higher only)

**Higher only:** you need to sketch translations and reflections of a given graph and know how the equation changes.

![Graph transformations of y = x^2, y = (x - 3)^2 + 2 and y = -x^2](images/ocr/maths-higher/ocr-h-graph-transformations.png)

- $y=f(x)+a$ moves the graph **up** by $a$ (down if $a$ is negative).
- $y=f(x+a)$ moves the graph **left** by $a$ (right if $a$ is negative). The sign is the opposite of what you might expect.
- $y=-f(x)$ reflects the graph in the x-axis.
- $y=f(-x)$ reflects the graph in the y-axis.

Apply the transformation to the key points. For example, the vertex of $y=(x-3)^2+2$ is the vertex of $y=x^2$ moved 3 right and 2 up, giving $(3,2)$. The graph of $y=-x^2$ is the reflection of $y=x^2$ in the x-axis.

## Iteration, tangents and areas (Higher only)

**Higher only:** iteration finds approximate solutions to equations that are hard to solve exactly. Rearrange the equation to the form $x=g(x)$, choose a starting value $x_0$, then compute $x_1=g(x_0)$, $x_2=g(x_1)$ and so on until the values settle. For example, solve $x^2=x+2$ using $x_{n+1}=\sqrt{x_n+2}$ starting at $x_0=3$. The values approach 2, one of the roots.

To estimate the gradient of a curve at a point, draw a tangent and calculate its gradient. This gives an instantaneous rate of change. To estimate the area under a graph, split it into strips or trapeziums. On a velocity-time graph, the area is the distance travelled.

## Worked examples

### Worked example 1 (easy)

Given $f(x)=4x-7$, find the inverse function $f^{-1}(x)$.

Write $y=4x-7$. Swap $x$ and $y$:

$$x=4y-7$$

Rearrange for $y$:

$$x+7=4y \Rightarrow y=\frac{x+7}{4}$$

So:

$$f^{-1}(x)=\frac{x+7}{4}$$

Check: $f(5)=13$ and $f^{-1}(13)=\dfrac{20}{4}=5$.

### Worked example 2 (exam-style)

A circle has equation $x^2+y^2=25$. The point $P(4,-3)$ lies on the circle. Find the equation of the tangent to the circle at $P$. Give your answer in the form $ax+by=c$.

The radius joins the centre $(0,0)$ to $P(4,-3)$, so its gradient is:

$$m_{\text{radius}} = \frac{-3-0}{4-0} = -\frac{3}{4}$$

The tangent is perpendicular to the radius, so its gradient is the negative reciprocal:

$$m_{\text{tangent}} = \frac{4}{3}$$

Use $y-y_1=m(x-x_1)$ with $P(4,-3)$:

$$y+3=\frac{4}{3}(x-4)$$

Multiply by 3:

$$3y+9=4x-16 \Rightarrow 4x-3y=25$$

Check: $4(4)-3(-3)=16+9=25$. The tangent equation is $4x-3y=25$.

## Exam tips

- Learn the shapes and key points of the six graph families. A quick sketch can earn marks even if the question only asks for a description.
- For transformations, track three points: the vertex or intercept and two other easy points.
- For an inverse function, always swap $x$ and $y$ before rearranging, and check one input-output pair.
- For a tangent to a circle, find the radius gradient first, then take the negative reciprocal.
- In iteration questions, write each iteration to at least one more decimal place than the final answer asks for.

## Common mistakes

- Shifting $y=f(x+a)$ in the same direction as the sign. $f(x-3)$ moves the graph right by 3, not left.
- Drawing the circle $x^2+y^2=25$ with radius 25 instead of radius 5.
- Finding the tangent gradient as the same as the radius gradient, instead of the negative reciprocal.
- Treating $f^{-1}(x)$ as $\dfrac{1}{f(x)}$.
- Writing $fg(x)$ and $gf(x)$ as if they were always the same.
- Confusing the graphs of $y=\sin x$ and $y=\cos x$ at $x=0$: $\sin 0 = 0$ and $\cos 0 = 1$.

## Higher tier notes

- **Higher only:** cubic, reciprocal, exponential and trigonometric graphs (7.01c–e).
- **Higher only:** the equation of a circle centred at the origin and the tangent at a point on the circle (7.01f, 7.02b).
- **Higher only:** graph transformations: translations and reflections of curves (7.03a).
- **Higher only:** composite and inverse functions (6.05a).
- **Higher only:** iteration to find approximate solutions (6.03e), and estimating gradients of curves and areas under graphs (7.04b–c).

## Spec references

- 6.03e Approximate solutions by iteration (Higher only)
- 6.05a Functions, composite functions and inverse functions (Higher only)
- 7.01b Graphs of equations and functions using a table of values
- 7.01c Polynomial and reciprocal functions, turning points and roots
- 7.01d Exponential functions; 7.01e Trigonometric functions (Higher only)
- 7.01f Equations of circles centred at the origin (Higher only)
- 7.02b Parallel and perpendicular lines, including tangents to circles (Higher only)
- 7.03a Translations and reflections of graphs (Higher only)
- 7.04b Gradients and rates of change; 7.04c Areas under graphs (Higher only)
