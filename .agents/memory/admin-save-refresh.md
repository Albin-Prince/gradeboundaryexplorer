---
name: Admin save refresh pattern
description: After successful server-fn upserts in the admin UI, only calling invalidateQueries is not enough to update the tree — refetchQueries must also be called.
---

In admin.courses.tsx, after any successful upsert server function call, always do:

```js
await qc.invalidateQueries({ queryKey: ["admin-section", sectionId] });
await qc.refetchQueries({ queryKey: ["admin-section", sectionId] });
```

**Why:** invalidateQueries marks the query stale but refetch is not guaranteed to be immediate for the active component. The removeNode function already used both; addChild and addGroup were missing the refetchQueries call, causing the tree to stay stale after adding items.

**How to apply:** Any new save operation in admin.courses.tsx that updates the section tree must use both calls, not just invalidateQueries or the standalone refresh() helper (which only wraps invalidateQueries).
