**Specification:** AQA A-Level Computer Science 7517 — 4.2.2 Queues.

## 1. Key facts

A **queue** is a FIFO (first in, first out) data structure. Elements are added at the **rear** with **enqueue** and removed from the **front** with **dequeue**. Other basic operations include checking whether the queue is empty or full and reading the front item.

A queue can be implemented using an array with front and rear pointers or using a linked list. In a naive linear array, removing from the front leaves wasted space; a **circular queue** reuses the array by wrapping the rear pointer back to index 0.

A **priority queue** removes the item with the highest priority rather than the oldest item. Items with equal priority are usually handled in FIFO order.

## 2. Detail

- Enqueue and dequeue on a simple circular queue take **O(1)** time.
- A linked-list queue takes O(1) to add at the tail and remove from the head when head and tail references are kept.
- Searching a queue for an arbitrary item is O(n).
- Applications include printer job queues, keyboard buffers, process scheduling, breadth-first search and message queues.

## 3. Worked example

A circular queue has size 5 with indices 0–4. Suppose front = 3 and rear = 1, meaning the occupied slots run from 3 to 1 through 4, 0 and 1. To enqueue at rear, first do rear = (rear + 1) MOD 5. If rear was 1, it becomes 2. To dequeue, read item[front], then set front = (front + 1) MOD 5. The MOD keeps both pointers inside the array. The queue is full when the next rear position would equal front.

## 4. Exam tips

- State the MOD operation when tracing circular queue indices.
- For priority queues, say how ties are broken.
- Link FIFO order to fairness in scheduling or buffering.

## 5. Common mistakes

- Removing the newest item instead of the oldest.
- Forgetting to update both front and rear, or losing the wrap-around with MOD.
- Treating a queue as a stack and saying items leave from the rear.

## 6. Specification link

AQA 7517, 4.2.2 Queues (4.2.2.1): FIFO behaviour, enqueue and dequeue, circular and priority queues, and typical applications.
