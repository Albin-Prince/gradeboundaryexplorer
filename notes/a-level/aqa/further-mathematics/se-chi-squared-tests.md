**Specification:** AQA A-Level Further Mathematics 7367 — 3.4.5 SE: Chi squared tests for association (SE1–SE5).

## 1. Contingency tables and expected frequencies

An $n\times m$ contingency table classifies observations by two categorical variables. Under the null hypothesis of no association (independence), the expected frequency in row $i$, column $j$ is
$$E_{ij}=\frac{(\text{row total})\times(\text{column total})}{\text{grand total}}.$$
The degrees of freedom are $(n-1)(m-1)$. State hypotheses clearly: $H_0$: the two variables are independent (no association); $H_1$: there is an association.

## 2. Test statistic and conditions

Calculate
$$\chi^2=\sum\frac{(O_i-E_i)^2}{E_i}.$$
Use the convention that all expected frequencies should be greater than 5; if not, combine rows or columns where appropriate (provided it makes sense). Compare $\chi^2$ with the critical value for the appropriate degrees of freedom and significance level, or use a $p$-value. For a $2\times2$ table, **Yates' correction** subtracts 0.5 from the absolute difference $|O-E|$ before squaring: $\sum\frac{(|O-E|-0.5)^2}{E}$; use it when applying the correction is appropriate.

## 3. Sources of association

A significant result shows evidence of association, not its cause. Identify which cells contribute most to $\chi^2$ (large $(O-E)^2/E$ values) and interpret the observed versus expected counts in context: for example, more students than expected in one category and fewer in another. Always report the conclusion in the context of the variables.

## 4. Worked example

In a $2\times2$ table with row totals 30 and 20, column totals 25 and 25, grand total 50, the top-left expected frequency is $\frac{30\times25}{50}=15$. With observed 20, contribution $\frac{(20-15)^2}{15}=\frac{25}{15}=1.667$. The degrees of freedom are $(2-1)(2-1)=1$; compare the total $\chi^2$ with the 1-degree-of-freedom critical value.

## 5. Exam tips and common mistakes

- Compute expected frequencies from row and column totals before calculating contributions.
- Use degrees of freedom $(n-1)(m-1)$, not total cells minus 1.
- Apply Yates' correction only to $2\times2$ tables and only when appropriate; do not apply it to larger tables.
- Common mistakes: testing association when the data are paired or when categories are not mutually exclusive, and concluding causation from a significant test.
