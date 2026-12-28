**Specification:** Pearson Edexcel A-Level Mathematics (9MA0), Issue 4 — Paper 1 and Paper 2, Topic 6 Exponentials and logarithms (6.6–6.7)

## 1. Logarithmic graphs and power laws

If $y=ax^n$ with $a>0$ and $x>0$, taking logarithms gives

$$\log y=\log a+n\log x.$$

Plot $\log y$ against $\log x$: the graph is a straight line with gradient $n$ and intercept $\log a$. Given experimental data, draw the line of best fit, read the gradient to estimate $n$, and find $a$ from the intercept (remembering to convert from $\log a$).

## 2. Exponential relationships

If $y=kb^x$ with $k>0$, taking logarithms gives

$$\log y=\log k+x\log b.$$

Plot $\log y$ against $x$: the gradient is $\log b$ and the intercept is $\log k$. This is useful when a quantity grows or decays by a constant percentage each period.

**Worked example.** Data for $y=kb^x$ give a straight line with gradient $0.4$ and intercept $0.7$ when $\log_{10}y$ is plotted against $x$. Then $\log_{10}b=0.4$, so $b=10^{0.4}\approx2.51$, and $\log_{10}k=0.7$, so $k=10^{0.7}\approx5.01$.

## 3. Exponential growth and decay models

An exponential model has the form $N=N_0e^{kt}$ (or $N=N_0a^t$). Here $N_0$ is the initial value (at $t=0$). If $k>0$ the quantity grows; if $k<0$ it decays. Common contexts include continuous compound interest, radioactive decay, drug concentration decay and population growth.

The doubling time satisfies $e^{kT}=2$, so $T=\frac{\ln2}{k}$; the half-life satisfies $T_{1/2}=\frac{\ln2}{-k}$. To find constants from data, substitute two known pairs and solve the simultaneous equations, or take logs and use a straight-line fit.

## 4. Limitations and refinements

Exponential models assume a constant proportional rate of change. Real populations eventually meet limits such as food, space or disease; radioactive decay is affected by measurement error; drug concentration can follow a multi-compartment model. State the domain and range that make sense, interpret parameters with units, comment on whether predictions for large $t$ are realistic, and suggest a refinement such as adding a limiting value or restricting the domain.

## 5. Exam tips and common mistakes

- Label log graph axes as $\log y$ and $\log x$ (or $x$).
- Check whether the logarithm is base 10 or base $e$; the intercept and gradient are in that base.
- Convert from $\log a$ or $\log k$ back to $a$ or $k$ before writing the model.
- Interpret the parameter in context and comment on assumptions.
- Do not extrapolate far beyond the data without questioning validity.
