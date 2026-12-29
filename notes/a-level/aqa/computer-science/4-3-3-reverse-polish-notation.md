**Specification:** AQA A-Level Computer Science 7517 — 4.3.3 Reverse Polish.

## 1. Key facts

**Reverse Polish notation (RPN)**, or postfix notation, writes an operator after its operands. The infix expression 3 + 4 becomes 3 4 +. RPN removes the need for brackets because operator order is unambiguous. It is evaluated using a **stack**.

## 2. Evaluating RPN

Read tokens from left to right:

1. If the token is a number, push it onto the stack.
2. If the token is an operator, pop the top two values. The first pop is the right operand and the second pop is the left operand. Apply the operator and push the result.
3. At the end, the single value on the stack is the answer.

For example, 3 4 + 2 * is read as: push 3, push 4, pop 4 and 3, add to get 7 and push 7; push 2; pop 2 and 7, multiply to get 14.

## 3. Converting infix to postfix

Use the **shunting-yard algorithm**. Read each token:

- Operand: output it.
- Left bracket: push it.
- Right bracket: pop operators to output until a left bracket is found, then discard the bracket.
- Operator: while the stack top is an operator of higher or equal precedence (or higher precedence for right-associative operators), pop it to output; then push the current operator.

At the end, pop all remaining operators to output. For example, (3 + 4) * 2 becomes 3 4 + 2 *. Operator precedence: brackets, then * and /, then + and -. Subtraction is left-associative: 5 - 2 - 1 = (5 - 2) - 1.

## 4. Worked example and exam tips

Convert 6 + 2 * (5 - 3). Output: 6; push +; output 2; push *; push (; output 5; push -; output 3; bracket closes so pop - to output; end so pop * then +. Result: 6 2 5 3 - * +. Evaluate: 5 - 3 = 2; 2 * 2 = 4; 6 + 4 = 10. Show the stack and output after each token. Remember to reverse operand order on subtraction and division.

## 5. Common mistakes

- Popping operands in the wrong order for - and /.
- Forgetting to pop remaining operators at the end of conversion.
- Ignoring equal precedence when applying left associativity.

## 6. Specification link

AQA 7517, 4.3.3 Reverse Polish (4.3.3.1): postfix notation, stack-based evaluation and infix-to-postfix conversion.
