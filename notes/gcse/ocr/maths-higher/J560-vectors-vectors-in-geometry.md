**Specification:** OCR GCSE Mathematics J560 (Higher tier) · **Topic:** Vectors · **Spec references:** 9.03a–b

**Sub-topic:** Vectors — Vectors in geometry.

## Vectors in geometry

Use letters for vectors from a fixed origin $O$. For points $A$, $B$ and $C$ with position vectors $\mathbf{a}$, $\mathbf{b}$ and $\mathbf{c}$:

$$\overrightarrow{AB}=\mathbf{b}-\mathbf{a}, \qquad \overrightarrow{BC}=\mathbf{c}-\mathbf{b}, \qquad \overrightarrow{AC}=\mathbf{c}-\mathbf{a}$$

The midpoint $M$ of $AB$ has $\overrightarrow{OM}=\dfrac{\mathbf{a}+\mathbf{b}}{2}$.

To prove that points are collinear, show that two vectors between them are parallel (one is a scalar multiple of the other) and share a common point. To show that a point divides a segment in a given ratio, write the vector as a fraction of the whole segment. For example, if $P$ divides $AB$ in the ratio $2:3$, then:

$$\overrightarrow{OP} = \overrightarrow{OA} + \frac{2}{5}\overrightarrow{AB} = \mathbf{a} + \frac{2}{5}(\mathbf{b}-\mathbf{a}) = \frac{3}{5}\mathbf{a} + \frac{2}{5}\mathbf{b}$$

## Vector proofs

Vector proofs use the rules above and algebra. Keep the proof in terms of the given vectors, such as $\mathbf{a}$ and $\mathbf{b}$, until the last step. Show every simplification.

For example, in triangle $OAB$ with $\overrightarrow{OA}=\mathbf{a}$ and $\overrightarrow{OB}=\mathbf{b}$, let $M$ be the midpoint of $OA$ and $N$ be the midpoint of $OB$. Then:

$$\overrightarrow{OM}=\frac{1}{2}\mathbf{a}, \qquad \overrightarrow{ON}=\frac{1}{2}\mathbf{b}$$

$$\overrightarrow{MN} = \overrightarrow{ON}-\overrightarrow{OM} = \frac{1}{2}\mathbf{b}-\frac{1}{2}\mathbf{a} = \frac{1}{2}(\mathbf{b}-\mathbf{a})$$

But $\overrightarrow{AB}=\mathbf{b}-\mathbf{a}$, so $\overrightarrow{MN}=\frac{1}{2}\overrightarrow{AB}$. Therefore $MN$ is parallel to $AB$ and its length is half of $AB$.

## Worked example 1 (easy)

Given $\mathbf{a}=\begin{pmatrix} 4 \\ -1 \end{pmatrix}$ and $\mathbf{b}=\begin{pmatrix} -2 \\ 3 \end{pmatrix}$, find $\mathbf{a}+\mathbf{b}$, $\mathbf{a}-2\mathbf{b}$ and $|\mathbf{a}|$.

Add the components for $\mathbf{a}+\mathbf{b}$:

$$\mathbf{a}+\mathbf{b} = \begin{pmatrix} 4+(-2) \\ -1+3 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$$

For $\mathbf{a}-2\mathbf{b}$, first multiply $\mathbf{b}$ by 2, then subtract:

$$2\mathbf{b} = \begin{pmatrix} -4 \\ 6 \end{pmatrix}, \qquad \mathbf{a}-2\mathbf{b} = \begin{pmatrix} 4-(-4) \\ -1-6 \end{pmatrix} = \begin{pmatrix} 8 \\ -7 \end{pmatrix}$$

Find the magnitude of $\mathbf{a}$:

$$|\mathbf{a}| = \sqrt{4^2+(-1)^2} = \sqrt{16+1} = \sqrt{17} \approx 4.12$$

## Worked example 2 (exam-style)

In triangle $OAB$, $\overrightarrow{OA}=\mathbf{a}$ and $\overrightarrow{OB}=\mathbf{b}$. Point $P$ lies on $AB$ such that $AP:PB=1:2$. Express $\overrightarrow{OP}$ in terms of $\mathbf{a}$ and $\mathbf{b}$.

First find $\overrightarrow{AB}$:

$$\overrightarrow{AB} = \overrightarrow{OB}-\overrightarrow{OA} = \mathbf{b}-\mathbf{a}$$

Since $AP:PB=1:2$, the point $P$ is $\dfrac{1}{1+2}=\dfrac{1}{3}$ of the way from $A$ to $B$:

$$\overrightarrow{AP} = \frac{1}{3}\overrightarrow{AB} = \frac{1}{3}(\mathbf{b}-\mathbf{a})$$

Now use the triangle law:

$$\overrightarrow{OP} = \overrightarrow{OA}+\overrightarrow{AP} = \mathbf{a} + \frac{1}{3}(\mathbf{b}-\mathbf{a})$$

Simplify:

$$\overrightarrow{OP} = \frac{2}{3}\mathbf{a} + \frac{1}{3}\mathbf{b}$$

Check: if $P$ were at $A$, the ratio would be $0:1$ and the expression would give $\mathbf{a}$; if $P$ were at $B$, it would give $\mathbf{b}$.
