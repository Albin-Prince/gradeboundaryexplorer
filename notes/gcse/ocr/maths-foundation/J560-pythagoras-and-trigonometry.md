**Specification:** OCR GCSE Mathematics J560 (Foundation tier) · **Topic:** Pythagoras and Trigonometry · **Spec references:** 6.02d, 10.05a–c

Pythagoras’ theorem links the three sides of a right-angled triangle. Trigonometry links the sides to the angles. Both are used to find missing lengths and angles in right-angled triangles, including problems involving ladders, ramps and angles of elevation.

![Right-angled triangle labelled hypotenuse, opposite and adjacent to angle θ, with the three trigonometric ratios](images/ocr/maths-foundation/ocr-f-right-triangle-trig.png)

## 1. Key terms and formulas

- **Hypotenuse:** the longest side of a right-angled triangle; it is opposite the right angle.
- **Opposite and adjacent:** for a chosen angle, the opposite side is across from it and the adjacent side is next to it (not the hypotenuse).
- **Pythagoras’ theorem:** in a right-angled triangle, $a^2+b^2=c^2$, where $c$ is the hypotenuse.
- **Trigonometric ratios:** for a right-angled triangle,
  $$\sin\theta=\frac{\text{opposite}}{\text{hypotenuse}}, \qquad \cos\theta=\frac{\text{adjacent}}{\text{hypotenuse}}, \qquad \tan\theta=\frac{\text{opposite}}{\text{adjacent}}$$
- **Inverse trigonometric functions:** $\sin^{-1}$, $\cos^{-1}$ and $\tan^{-1}$ are used to find an angle from a ratio.
- **Angle of elevation:** the angle above the horizontal when looking up at an object. **Angle of depression:** the angle below the horizontal when looking down.

Remember **SOH CAH TOA**:

$$\text{SOH: }\sin=\frac{O}{H}, \qquad \text{CAH: }\cos=\frac{A}{H}, \qquad \text{TOA: }\tan=\frac{O}{A}$$

Exact values in the Foundation course:

| $\theta$ | $0^\circ$ | $30^\circ$ | $45^\circ$ | $60^\circ$ | $90^\circ$ |
| --- | --- | --- | --- | --- | --- |
| $\sin\theta$ | $0$ | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | $1$ |
| $\cos\theta$ | $1$ | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | $0$ |
| $\tan\theta$ | $0$ | $\frac{\sqrt{3}}{3}$ | $1$ | $\sqrt{3}$ | not required |

## 2. Pythagoras’ theorem

Use Pythagoras when you know two sides of a right-angled triangle and want the third side.

- **To find the hypotenuse:** square the two shorter sides, add, then take the square root:
  $$c=\sqrt{a^2+b^2}$$
- **To find a shorter side:** square the hypotenuse and the known shorter side, subtract, then take the square root:
  $$a=\sqrt{c^2-b^2}$$
- Always identify the hypotenuse first. It is opposite the right angle and is always the longest side.
- Check that your answer is sensible: the hypotenuse must be longer than either shorter side.
- Pythagoras can be used in 2D shapes that contain a right-angled triangle, such as rectangles and isosceles triangles split in half.

## 3. Trigonometry in right-angled triangles

Follow these steps:

1. Mark the right angle and label the chosen angle $\theta$.
2. Label the side opposite $\theta$, the side adjacent to $\theta$ and the hypotenuse.
3. Choose the ratio that connects the side you know and the side you want: SOH, CAH or TOA.
4. Substitute and rearrange.
5. Make sure your calculator is in **degree mode**.

**Finding a missing side:** if $\theta=35^\circ$ and the hypotenuse is $12\ \text{cm}$, to find the opposite side use sine:

$$\sin 35^\circ=\frac{x}{12} \implies x=12\sin 35^\circ \approx 6.88\ \text{cm}$$

**Finding a missing angle:** use the inverse function. If the opposite side is $5\ \text{cm}$ and the adjacent side is $8\ \text{cm}$:

$$\tan\theta=\frac{5}{8}=0.625 \implies \theta=\tan^{-1}(0.625)\approx 32.0^\circ$$

**Angles of elevation and depression:** draw a right-angled triangle, put the known angle at the observer or object, then use the same steps. The angle of elevation and the angle of depression between two points at the same horizontal level are equal (alternate angles).

## 4. Exact values

Some angles have exact trigonometric values that should be learned. For example:

$$\sin 30^\circ=\frac{1}{2}, \qquad \cos 60^\circ=\frac{1}{2}, \qquad \tan 45^\circ=1$$

Use these values without a calculator:

$$\sin 30^\circ+\cos 60^\circ=\frac{1}{2}+\frac{1}{2}=1$$

$$\sin 60^\circ \times \cos 30^\circ=\frac{\sqrt{3}}{2}\times\frac{\sqrt{3}}{2}=\frac{3}{4}$$

When a question asks for an exact answer, leave roots and fractions in your answer rather than giving a decimal.

### Worked example 1 (easy)

**A right-angled triangle has shorter sides $6\ \text{cm}$ and $8\ \text{cm}$. Find the hypotenuse.**

The hypotenuse $c$ is opposite the right angle, so use $a^2+b^2=c^2$:

$$6^2+8^2=c^2$$

$$36+64=100=c^2$$

$$c=\sqrt{100}=10\ \text{cm}$$

**Answer:** $10\ \text{cm}$.

### Worked example 2 (exam-style)

**A ladder is $5\ \text{m}$ long and leans against a vertical wall. The foot of the ladder is $3\ \text{m}$ from the wall. (a) How high up the wall does the ladder reach? (b) Find the angle the ladder makes with the ground.**

(a) The ladder is the hypotenuse ($c=5\ \text{m}$) and the distance along the ground is a shorter side ($b=3\ \text{m}$). Let the height be $h$:

$$h^2+3^2=5^2$$

$$h^2+9=25 \implies h^2=16 \implies h=4\ \text{m}$$

(b) Relative to the angle at the ground, the side of $3\ \text{m}$ is adjacent and the ladder of $5\ \text{m}$ is the hypotenuse. Use cosine:

$$\cos\theta=\frac{3}{5}=0.6$$

$$\theta=\cos^{-1}(0.6)\approx 53.1^\circ$$

**Answer:** $4\ \text{m}$ up the wall; about $53.1^\circ$ to the ground.

## Exam tips

- Always label the sides relative to the angle you are using; labels change when you choose the other acute angle.
- Identify the hypotenuse before choosing a formula.
- If the answer is a side, check the units; if it is an angle, check the calculator is in degrees and round as asked.
- If a question asks for an exact value, keep fractions and square roots; do not use a calculator decimal.
- Draw a clear diagram for worded problems. Mark the right angle, lengths and angles.
- When finding a shorter side, subtract the squares; do not add them.
- Check whether a length or angle is sensible: a hypotenuse is the longest side, and an acute angle is less than $90^\circ$.

## Common mistakes

- Adding the squares when finding a shorter side: use $a^2=c^2-b^2$.
- Treating a shorter side as the hypotenuse; the hypotenuse is always opposite the right angle.
- Using radian mode on a calculator.
- Using $\sin^{-1}$ when you want a side; inverse trig gives an angle.
- Mixing up opposite and adjacent sides for the chosen angle.
- Writing $\frac{\text{adjacent}}{\text{opposite}}$ for tangent; $\tan\theta=\frac{\text{opposite}}{\text{adjacent}}$.
- Rounding too early in a multi-step problem; keep full calculator values and round at the end.
- Forgetting to state units and to check the reasonableness of the answer.

## Tier notes

**Foundation tier:** Pythagoras’ theorem in 2D right-angled triangles, the trigonometric ratios $\sin$, $\cos$ and $\tan$ in 2D right-angled triangles, finding lengths and angles, angles of elevation/depression, and the exact values of $\sin$, $\cos$ and $\tan$ for $0^\circ,30^\circ,45^\circ,60^\circ$ (and $\sin 90^\circ=1$, $\cos 90^\circ=0$).

**Higher tier adds:** Pythagoras and right-angled trigonometry in more complex 2D figures and in 3D; the sine rule; the cosine rule; and the area of a triangle $\frac{1}{2}ab\sin C$.

## Spec references

- 6.02d Recall and use Pythagoras’ theorem and the trigonometric ratios $\sin\theta$, $\cos\theta$, $\tan\theta$
- 10.05a Pythagoras’ theorem in 2D right-angled triangles
- 10.05b Trigonometric ratios in 2D right-angled triangles, including angles of elevation and depression
- 10.05c Exact values of $\sin\theta$ and $\cos\theta$ for $0^\circ,30^\circ,45^\circ,60^\circ,90^\circ$ and $\tan\theta$ for $0^\circ,30^\circ,45^\circ,60^\circ$
