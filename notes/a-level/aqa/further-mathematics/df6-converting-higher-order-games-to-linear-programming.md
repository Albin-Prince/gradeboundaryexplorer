**Specification:** AQA A-Level Further Mathematics 7367 — Optional application 3 – discrete mathematics, DF6.

## Specification point

Specification content: Converting higher order games to linear programming. The specification links this point to: Mixed strategies in game theory; The Simplex algorithm; Linear programming: formulation and graphical solution.

## Key facts and method

When there is no saddle point, players randomise.

For a $2\times2$ pay-off matrix $\begin{pmatrix}a&b\\c&d\end{pmatrix}$, let the row player choose row 1 with probability $p$ and row 2 with probability $1-p$.

Equate expected pay-offs against each column:
$$pa+(1-p)c=pb+(1-p)d\implies p=\frac{d-c}{a-b-c+d}$$
when the denominator is non-zero.

The value follows by substitution.

## Worked example

For $\begin{pmatrix}4&1\\2&3\end{pmatrix}$, row minima are 1 and 2, so maximin $=2$ (row 2). Column maxima are 4 and 3, so minimax $=3$ (column 2). Since $2\ne3$ there is no saddle point. Mixed strategy: $p=\frac{3-2}{4-1-2+3}=\frac14$, so row 1 with probability $\frac14$ and row 2 with $\frac34$. Value $=p(4)+(1-p)(2)=1+1.5=2.5$, or via column 2: $p(1)+(1-p)(3)=0.25+2.25=2.5$.

## Exam tip and common mistake

**Exam tip:** Common mistakes: swapping maximin and minimax, and using the mixed-strategy formula without checking that no saddle point exists.

**Common mistake:** Check for dominance before solving a large game; remove only strictly or weakly dominated strategies that do not change the value.

## Specification link

[Official AQA 7367 specification](https://www.aqa.org.uk/subjects/mathematics/a-level/mathematics-7367/specification/subject-content) — confirm the current version and your exam series.
