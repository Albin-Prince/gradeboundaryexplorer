**Specification:** AQA A-Level Computer Science 7517 — 4.12.1 Functional programming paradigm.

## 1. Functions and types

In functional programming, a **function** is a mapping from a domain A to a co-domain B, written f: A → B. A is the set of allowed inputs and B the set of possible outputs; A and B are subsets of some data types. The output depends only on the input. A function with no side effects is **pure**; it does not modify global state or variables, which makes reasoning and testing easier.

## 2. First-class functions and application

Functions are **first-class objects**: they can appear in expressions, be assigned to variables, passed as arguments to other functions and returned as results. **Function application** means supplying inputs to a function, for example add(3, 4). A two-argument function add: integer × integer → integer actually takes one argument that is a pair (3, 4).

**Partial function application** fixes some arguments and returns a new function awaiting the rest. In curried form, add: integer → (integer → integer); applying add to 4 returns a function that adds 4 to any integer. For example, add 4 3 gives 7, and let addFour = add 4 defines a reusable function.

## 3. Composition

**Function composition** combines two functions into a new function. If f: A → B and g: B → C, then g ∘ f maps A to C by applying f first and then g: (g ∘ f)(x) = g(f(x)). For example, if f(x) = x + 2 and g(y) = y³, then g ∘ f(x) = (x + 2)³. Composition encourages building complex transformations from small, tested pure functions.

## 4. Worked example

Define double(x) = x * 2 and increment(x) = x + 1. Composing increment after double gives (increment ∘ double)(5) = increment(double(5)) = 11. Composing double after increment gives 12. Partial application of a function multiply(x, y) = x * y to 3 yields triple = multiply(3), and triple(4) = 12. Neither operation changes any variable outside the function call.

## 5. Exam tips and common mistakes

- State domain and co-domain with correct arrow direction.
- Do not confuse composition order: g ∘ f means f first.
- Partial application is not the same as calling a function with missing arguments and getting an error; it returns a new function.
- Explain purity by absence of side effects, not by using a functional language.

## 6. Specification link

AQA 7517, 4.12.1 Functional programming paradigm (4.12.1.1–4.12.1.5): function types, first-class objects, function application, partial function application and composition.
