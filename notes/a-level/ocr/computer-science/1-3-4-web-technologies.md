**Specification:** OCR A-Level Computer Science H446 — 1.3.4 Web technologies (Component 01, Computer systems).

## 1. HTML, CSS and JavaScript

Web pages combine three languages:

- **HTML** provides structure and content using elements such as headings, paragraphs, lists, links, images and forms.
- **CSS** controls presentation: colour, font, spacing, layout, responsiveness and media queries. Separating CSS from HTML reduces duplication and makes pages easier to maintain.
- **JavaScript** runs in the browser to add interactivity: validating forms, updating content without reloading, responding to events and communicating with servers.

For example, an HTML form can include `oninput` validation in JavaScript, and CSS `@media` rules can change the layout for narrower screens. Accessibility matters: use semantic headings, labels for inputs, alternative text for images and sufficient colour contrast.

## 2. Server-side and client-side processing

**Client-side** processing runs on the user's device, usually in JavaScript. It gives fast feedback without network delay and reduces server load, but the code is visible, can be modified or disabled, and depends on device performance. Therefore client-side validation is for user experience, not security.

**Server-side** processing runs on the web server using languages such as Python, PHP, Java or Node.js. It handles databases, authentication, business rules and secure validation. The server sends the resulting HTML, JSON or other data to the browser. This protects code and secrets, but requires network round trips and server capacity.

Most web applications combine both: the client displays and validates data, while the server enforces rules, authenticates users and stores data.

## 3. Search engine indexing

A crawler follows links, downloads pages and stores copies. An **indexer** analyses content, builds a data structure mapping words to the pages where they occur, and records metadata such as title, headings, links and freshness. When a user searches, the engine retrieves matching pages from the index, ranks them and returns snippets. Indexes are far faster to search than scanning the live web.

## 4. PageRank

**PageRank** ranks pages by link structure. A page is important if many important pages link to it. If page $A$ has links to pages $B$, $C$ and $D$, it shares its rank among them, so a link from an important page with few outbound links counts more. The process repeats iteratively until scores stabilise, often with a damping factor to model users following links with a probability. PageRank is only one ranking signal; relevance, content quality, user experience and freshness also matter.

## 5. Exam tips and common mistakes

- Client-side validation improves UX but must be repeated on the server.
- Do not say JavaScript creates the database; it runs in the browser.
- Describe indexing as building a lookup structure, not simply "listing websites".
- PageRank measures link-based importance, not the relevance of a page to a specific query.

## 6. Specification link

OCR A-Level Computer Science H446, 1.3.4 Web technologies and Appendix 5d.
