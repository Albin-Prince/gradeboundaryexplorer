---
name: Admin save refresh pattern
description: Root cause of "flash then disappear" in admin UI, and the correct read/write client pattern for all admin server functions.
---

## Root cause
Tables `note_nodes`, `paper_groups`, `paper_subgroups`, `paper_rows`, `paper_buttons`, `course_sections` had RLS policies that blocked SELECT for user-scoped JWT tokens. Writes went through `supabaseAdmin` (service role, bypasses RLS) so they succeeded. Reads in `getSectionAdmin` used `context.supabase` (user token) so they silently returned empty arrays, causing:
- Initial load: "No units yet." even if rows exist
- After save: `setQueryData` briefly showed the new node, but `invalidateQueries` re-fetched with the user-scoped client → empty array → node vanished ("flash")

## Fix
All admin data reads in `getCourseAdmin` and `getSectionAdmin` now use `supabaseAdmin`. The admin check (`assertAdmin`) still uses `context.supabase` to verify the JWT is valid and the user has the admin role. Only after that check passes do we read data with the service-role client.

**Why:** `supabaseAdmin` bypasses RLS entirely, so the admin can always read what they've written regardless of how the table's RLS policies are configured.

**How to apply:** Any new admin server function that reads data must use `supabaseAdmin` for the data queries, and `context.supabase` only for the `assertAdmin` call.
