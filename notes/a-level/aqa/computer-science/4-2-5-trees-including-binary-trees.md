**Specification:** AQA A-Level Computer Science 7517 — 4.2.5 Trees (including binary trees).

## 1. Key facts

A **tree** is a connected graph with no cycles. It has a **root** node, and each node has zero or more **children**. Nodes with no children are **leaves**. Other terms are parent, sibling, subtree, depth (number of edges from the root) and height (longest path from a node to a leaf).

A **binary tree** has at most two children per node, called left and right. A **binary search tree (BST)** stores values so that every value in the left subtree is smaller than the node and every value in the right subtree is larger.

## 2. Operations and traversals

A BST search compares the target with the current node: go left if smaller, right if larger, and stop if equal. Average search time is **O(log n)** when the tree is balanced, but a degenerate tree behaves like a linked list and takes **O(n)**.

Traversals visit every node once:

- **Pre-order:** root, left, right.
- **In-order:** left, root, right — gives BST values in sorted order.
- **Post-order:** left, right, root.

## 3. Worked example

Insert 8, 3, 10, 1, 6 into a BST. 8 is the root; 3 goes left of 8; 10 goes right; 1 goes left of 3; 6 goes right of 3. In-order traversal visits 1, 3, 6, 8, 10. To search for 6, compare with 8 (go left), compare with 3 (go right) and find 6 in two comparisons. The tree height is 2 edges.

## 4. Applications and exam tips

Trees represent file systems, expression trees, decision trees, inheritance hierarchies and indexes. For exam questions, draw every node and its left/right child clearly; state the traversal order before listing nodes.

## 5. Common mistakes

- Putting a larger value in the left subtree of a BST.
- Confusing pre-order and post-order.
- Assuming a BST is always balanced: sorted insertion order creates a chain and O(n) search.

## 6. Specification link

AQA 7517, 4.2.5 Trees (4.2.5.1): tree terminology, binary trees, binary search trees, traversals and their complexity.
