**Specification:** AQA A-Level Further Mathematics 7367 — 3.5.6 DF: Game theory for zero-sum games (DF1–DF6).

## 1. Pay-off matrices and play-safe strategies

A two-player zero-sum game assumes one player's gain equals the other's loss. A pay-off matrix shows the gain to the row player for each pair of strategies. The row player seeks the maximum, the column player the minimum. The **row play-safe strategy** is the row with the largest row minimum (maximin); the row player guarantees at least this value. The **column play-safe strategy** is the column with the smallest column maximum (minimax); the column player ensures the row player gains at most this value.

## 2. Saddle points and dominated strategies

If the maximin value equals the minimax value, the game has a **saddle point**, is stable, and the corresponding strategies are optimal pure strategies. A row that is always less than or equal to another row can be eliminated for the row player (dominated); a column that is always greater than or equal to another column can be eliminated for the column player. Prove stability by checking the maximin and minimax values, and state the value of the game.

## 3. Mixed strategies and linear programming

When there is no saddle point, players randomise. For a $2\times2$ pay-off matrix $\begin{pmatrix}a&b\\c&d\end{pmatrix}$, let the row player choose row 1 with probability $p$ and row 2 with probability $1-p$. Equate expected pay-offs against each column:
$$pa+(1-p)c=pb+(1-p)d\implies p=\frac{d-c}{a-b-c+d}$$
when the denominator is non-zero. The value follows by substitution. For larger games, use graphical methods (for a $2\times n$ or $m\times2$ game) or convert to a linear programming problem: the row player maximises the minimum expected pay-off, and the column player minimises the maximum expected pay-off.

## 4. Worked example

For $\begin{pmatrix}4&1\\2&3\end{pmatrix}$, row minima are 1 and 2, so maximin $=2$ (row 2). Column maxima are 4 and 3, so minimax $=3$ (column 2). Since $2\ne3$ there is no saddle point. Mixed strategy: $p=\frac{3-2}{4-1-2+3}=\frac14$, so row 1 with probability $\frac14$ and row 2 with $\frac34$. Value $=p(4)+(1-p)(2)=1+1.5=2.5$, or via column 2: $p(1)+(1-p)(3)=0.25+2.25=2.5$.

## 5. Exam tips and common mistakes

- Check for dominance before solving a large game; remove only strictly or weakly dominated strategies that do not change the value.
- State strategies as probabilities and check they sum to 1.
- For linear programming, explain the meaning of the dual variables or value if asked.
- Common mistakes: swapping maximin and minimax, and using the mixed-strategy formula without checking that no saddle point exists.
