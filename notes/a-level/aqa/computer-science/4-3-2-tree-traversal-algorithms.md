**Specification:** AQA A-Level Computer Science 7517 — 4.3.2 Tree-traversal.

## 1. Key facts

**Tree traversal** visits every node of a tree exactly once. For a binary tree, the three depth-first traversal orders are defined by when the root is visited relative to its left and right subtrees:

- **Pre-order:** visit the root, traverse the left subtree, traverse the right subtree.
- **In-order:** traverse the left subtree, visit the root, traverse the right subtree.
- **Post-order:** traverse the left subtree, traverse the right subtree, visit the root.

## 2. Uses

- **Pre-order** copies a tree because a parent is processed before its children.
- **In-order** returns the keys of a binary search tree in ascending order.
- **Post-order** is used when deleting or evaluating a tree because children are processed before the parent; it also evaluates expression trees.

Traversal takes **O(n)** time because every node is visited once. Recursion is natural for trees, and an iterative version uses an explicit stack. Breadth-first (level-order) traversal is a different order that uses a queue and visits nodes level by level.

## 3. Worked example

Take a binary tree with root 8, left child 3, right child 10, and 3 has left child 1 and right child 6. Then:

- Pre-order: 8, 3, 1, 6, 10.
- In-order: 1, 3, 6, 8, 10.
- Post-order: 1, 6, 3, 10, 8.

In-order gives the sorted order because 8 is a binary search tree. Pre-order lets you reconstruct the tree's parent-before-child structure when combined with in-order.

## 4. Exam tips

- Write the recursive definition before tracing; it prevents ordering mistakes.
- For a subtree, complete the whole subtree before moving to the next part of the rule.
- Say which traversal gives sorted output for a BST.

## 5. Common mistakes

- Mixing pre-order and post-order by visiting the parent in the middle.
- Treating the root of each subtree differently from the main root.
- Claiming in-order sorts any binary tree; it only guarantees order for a binary search tree.

## 6. Specification link

AQA 7517, 4.3.2 Tree-traversal (4.3.2.1): pre-order, in-order and post-order traversal, traces and applications such as copying and deleting trees.
