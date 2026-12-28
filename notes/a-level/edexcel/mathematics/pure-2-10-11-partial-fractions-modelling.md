**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 2 Algebra and functions (2.10–2.11)

## 1. Partial fractions

A rational function with a numerator of lower degree than the denominator can be split into partial fractions. The denominators you need are no more complicated than squared linear terms, with at most three factors.

For distinct linear factors:

$$\frac{px^2+qx+r}{(ax+b)(cx+d)(ex+f)}=\frac{A}{ax+b}+\frac{B}{cx+d}+\frac{C}{ex+f}.$$

For a repeated linear factor:

$$\frac{px^2+qx+r}{(ax+b)(cx+d)^2}=\frac{A}{ax+b}+\frac{B}{cx+d}+\frac{C}{(cx+d)^2}.$$

If the numerator degree is not lower than the denominator, divide first. For example, $\frac{x^2+1}{x-1}=x+1+\frac{2}{x-1}$.

## 2. Worked example

Express $\frac{5x+1}{(x-1)(x+2)}$ in partial fractions:

$$\frac{5x+1}{(x-1)(x+2)}=\frac{A}{x-1}+\frac{B}{x+2}.$$

Multiplying by $(x-1)(x+2)$ gives $5x+1=A(x+2)+B(x-1)$. Set $x=1$: $6=3A$, so $A=2$. Set $x=-2$: $-9=-3B$, so $B=3$. Hence

$$\frac{5x+1}{(x-1)(x+2)}=\frac{2}{x-1}+\frac{3}{x+2}.$$

For a repeated factor, include both $\frac{B}{cx+d}$ and $\frac{C}{(cx+d)^2}$; substituting values for $x$ and comparing coefficients will determine all constants.

## 3. Applications

Partial fractions are used to integrate rational expressions (Topic 8), to differentiate expressions more easily, and to expand expressions as series. You may also need to decompose an improper rational function by polynomial division first.

## 4. Functions in modelling

Functions can model real situations:

- Trigonometric functions model tides, daylight hours and seasonal temperature.
- Exponential functions model population growth, radioactive decay and cooling.
- The reciprocal function models inverse proportion, such as pressure and volume for a fixed mass of gas at constant temperature.

Always state the domain over which the model is valid, interpret parameters in context, and comment on limitations. A model may only apply for positive inputs, or over a limited range, and may need refining when predictions stop matching reality.

## 5. Exam tips

- Use substitution for distinct linear factors when possible, and compare coefficients for repeated factors.
- Check your decomposition by recombining over a common denominator.
- In modelling questions, define variables and units, then answer in a sentence.
- Comment critically on assumptions and refinements; this earns AO3 marks.

## 6. Common mistakes

- Forgetting the extra term for a repeated factor.
- Not dividing first when the numerator degree is at least the denominator degree.
- Modelling with a function outside its valid domain, such as a negative time.
- Giving only a numerical answer to a modelling question without interpretation.
