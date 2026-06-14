# Grade Explorer — Replit Migration Notes

## Project Overview

TanStack Start + React 19 + Supabase + Tailwind CSS app for UK exam grade boundaries, past papers, and mock tracking.

## Stack

- **Framework**: TanStack Start (v1.168.25) + React 19
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Database**: Supabase (project: `qvaeuzcnhlxqxmqf`)
- **Auth**: Supabase Auth (email/password)
- **Server**: Nitro (TanStack Start's SSR engine) with Cloudflare Pages preset
- **Build**: Vite 7.3.1

## Environment Variables

The following secrets are configured in the Replit environment (`.replit` `[userenv.shared]`):

| Variable | Scope | Notes |
|----------|-------|-------|
| `SUPABASE_URL` | shared | Supabase project URL |
| `VITE_SUPABASE_URL` | shared | Client-side Supabase URL |
| `SUPABASE_PUBLISHABLE_KEY` | shared | Supabase anon key |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | shared | Client-side anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | shared | **Secret** — server-only, bypasses RLS |
| `SUPABASE_PROJECT_ID` | shared | Supabase project ID |
| `VITE_SUPABASE_PROJECT_ID` | shared | Client-side project ID |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | shared | Google Drive service account |
| `GOOGLE_PRIVATE_KEY` | shared | **Secret** — Google Drive private key |
| `CLOUDFLARE_DEPLOY_WEBHOOK_URL` | shared | Cloudflare Pages deploy hook |

**Security**: `SUPABASE_SERVICE_ROLE_KEY` and `GOOGLE_PRIVATE_KEY` are server-only and must never be exposed to the client. The `wrangler.toml` was scrubbed of hardcoded secrets and now references the Replit environment.

## Dev Server

- Runs on `0.0.0.0:5000` (configured in `vite.config.ts`)
- Workflow: `Start application` → `npm run dev`
- Preview URL: proxied through Replit iframe

## Build & Deploy

- `npm run build` — production build (outputs to `dist/`)
- Nitro preset: `cloudflare-pages` (for Cloudflare Pages deployment)
- Pre-rendered routes: `/`, `/explorer`, `/predictor`, `/courses`

## Key Files

- `vite.config.ts` — Vite + TanStack Start + Nitro configuration
- `src/routes/__root.tsx` — Root layout (sidebar + auth cookie sync)
- `src/integrations/supabase/client.ts` — Client-side Supabase client
- `src/integrations/supabase/client.server.ts` — Server-side Supabase admin client (service role)
- `src/integrations/supabase/auth-middleware.ts` — TanStack Start middleware for auth
- `src/lib/courses.functions.ts` — Server functions for courses/sections/paper hierarchy
- `src/lib/pages.functions.ts` — Server functions for CMS pages
- `src/lib/gdrive.functions.ts` — Google Drive integration (fetch/update notes)
- `src/routes/admin.courses.tsx` — Admin UI for courses (notes editor, papers editor)
- `src/routes/admin.index.tsx` — Admin dashboard (pages, users, analytics)

## Migration Notes

1. **Deprecation fixes**: All `.inputValidator()` calls migrated to `.validator()` across server function files to silence build warnings and future-proof for TanStack Start v2.
2. **Security hardening**: Removed hardcoded secrets from `wrangler.toml`; all secrets now live in the Replit environment.
3. **No rewrite**: Supabase and Supabase Auth were kept intact per the "Do NOT rewrite" directive. The app runs on Replit with its existing architecture.
4. **Notes saving bug**: The root cause was the missing `SUPABASE_SERVICE_ROLE_KEY` environment variable. The server-side `supabaseAdmin` client requires this for all admin write operations (upsert/delete). It is now set in the Replit environment.

## User Preferences

- None recorded yet.
