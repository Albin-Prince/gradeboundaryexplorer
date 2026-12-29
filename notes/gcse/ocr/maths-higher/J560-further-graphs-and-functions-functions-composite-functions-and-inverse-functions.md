**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Further Graphs and Functions · **Spec references:** 6.03e, 6.05a, 7.01b–f, 7.02b, 7.03a, 7.04b–c

**Sub-topic:** Further Graphs and Functions — Functions, composite functions and inverse functions.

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

## Worked example 1 (easy)

Given $f(x)=4x-7$, find the inverse function $f^{-1}(x)$.

Write $y=4x-7$. Swap $x$ and $y$:

$$x=4y-7$$

Rearrange for $y$:

$$x+7=4y \Rightarrow y=\frac{x+7}{4}$$

So:

$$f^{-1}(x)=\frac{x+7}{4}$$

Check: $f(5)=13$ and $f^{-1}(13)=\dfrac{20}{4}=5$.

## Worked example 2 (exam-style)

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
