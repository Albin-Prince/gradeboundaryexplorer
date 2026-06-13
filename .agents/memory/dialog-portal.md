---
name: Dialog portal fix
description: The usePromptDialog hook in admin.courses.tsx must render its overlay via createPortal to document.body.
---

The custom prompt dialog uses position:fixed. If rendered inside a component whose ancestor has CSS transform, filter, will-change, or contain:paint/layout, fixed positioning becomes relative to that ancestor and the overlay is invisible or mis-positioned.

**Fix:** render the dialog via createPortal(dialogContent, document.body) with a guard: typeof document !== "undefined".

**Why:** The admin layout or any parent may use CSS transforms for animations/transitions. portal to body bypasses the entire CSS stacking context chain.

**How to apply:** Any new modal/overlay in this codebase should use createPortal(…, document.body) rather than inline fixed divs.
