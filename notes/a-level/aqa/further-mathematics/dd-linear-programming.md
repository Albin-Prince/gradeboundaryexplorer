**Specification:** AQA A-Level Further Mathematics 7367 — 3.5.4 DD: Linear programming (DD1–DD4).

## 1. Formulating linear programs

Identify decision variables, the objective (maximise or minimise) and constraints. Write constraints as linear inequalities, including non-negativity where appropriate. For example, a factory makes $x$ chairs and $y$ tables, maximising profit $P=30x+40y$ subject to labour and material limits. Define units and state whether variables must be integers; the basic linear programming model relaxes integrality unless stated.

## 2. Graphical method

With two variables, plot each constraint as a boundary line and shade the feasible region. The objective function $P=ax+by$ has level lines $ax+by=k$; the optimum occurs at a vertex of the feasible region (or along an edge if the objective is parallel to that edge). Evaluate the objective at each vertex and choose the maximum or minimum. Use test points to determine which side of each line is feasible.

## 3. Simplex algorithm

Convert constraints to equations using slack variables, for example $2x+y+s_1=10$ with $s_1\ge0$. Write the objective as $P-ax-by=0$ and place the system in a tableau. Choose an entering variable from the objective row (for maximisation, the most negative coefficient), use the minimum ratio test to choose the leaving variable, pivot on the intersection, and repeat until no negative entries remain in the objective row. For minimisation, adapt the sign convention or convert to a maximisation. Interpret the final tableau: basic variables are positive, non-basic variables are zero, and the objective value appears in the value column.

## 4. Worked example

Maximise $P=3x+2y$ subject to $x+y\le4$, $x\le2$, $x,y\ge0$. The feasible vertices are $(0,0)$, $(2,0)$, $(2,2)$, $(0,4)$. Objective values: $0,6,10,8$. The maximum is $10$ at $(x,y)=(2,2)$.

## 5. Exam tips and common mistakes

- Check all constraints and non-negativity before shading; label vertices clearly.
- In the Simplex method, choose the pivot row by the smallest positive ratio; show the tableau at each iteration.
- Interpret the final solution in the original context, including units and any required rounding with care.
- Common mistakes: pivoting on a negative entry in the pivot column, and forgetting to rewrite the objective row after each pivot.
