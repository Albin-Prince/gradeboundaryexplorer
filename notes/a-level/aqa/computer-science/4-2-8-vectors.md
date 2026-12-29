**Specification:** AQA A-Level Computer Science 7517 — 4.2.8 Vectors.

## 1. Key facts

A **vector** is an ordered, one-dimensional collection of numeric values, often written as a column or row such as **u** = [u₁, u₂, ..., uₙ]. The number of elements is the **dimension** or length of the vector. Vectors can represent positions, directions, velocities, forces, colour values or lists of features.

In programming, a vector is a dynamic array that can grow or shrink. In mathematics, vector operations follow specific rules.

## 2. Operations

- **Addition and subtraction:** add or subtract corresponding elements; vectors must have the same dimension.
- **Scalar multiplication:** multiply every element by a single number k.
- **Magnitude:** |**u**| = √(u₁² + u₂² + ... + uₙ²).
- **Dot (scalar) product:** **u** · **v** = u₁v₁ + u₂v₂ + ... + uₙvₙ. The result is a scalar, not a vector.
- **Angle between vectors:** cos θ = (**u** · **v**) / (|**u**| |**v**|). The dot product is 0 when the vectors are perpendicular.

## 3. Worked example

Let **u** = [2, 3] and **v** = [4, -1]. Then **u** + **v** = [6, 2], 3**u** = [6, 9], |**u**| = √(4 + 9) = √13, and **u** · **v** = 2×4 + 3×(-1) = 5. The angle satisfies cos θ = 5 / (√13 × √17) ≈ 0.336, so θ ≈ 70.3°. Note that multiplying each component by 3 scales the magnitude by 3 but leaves the direction unchanged.

## 4. Applications

Vectors are used in computer graphics (vertex positions, normals, lighting), games and physics simulations (velocity, acceleration, collision response), machine learning (feature vectors) and search (ranking documents). Computing the dot product of two feature vectors is also used to measure similarity when vectors are normalised.

## 5. Exam tips and common mistakes

Show the formula before substituting numbers, and keep the dot product result as a scalar. Do not add vectors of different dimensions. Remember that vector subtraction reverses direction: **u** − **v** points from **v** to **u**. A common mistake is treating component-wise multiplication as the dot product.

## 6. Specification link

AQA 7517, 4.2.8 Vectors (4.2.8.1): vector representation, addition, subtraction, scalar multiplication, magnitude, dot product and applications.
