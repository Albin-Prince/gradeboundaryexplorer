# Grade Boundary Explorer

UK exam grade-boundary explorer, mock tracker, and 2027 boundary predictor for GCSE and A-Level students.

## Stack

- [TanStack Start](https://tanstack.com/start) (React 19, SSR) + Vite 7
- Tailwind CSS v4 + shadcn/Radix UI primitives
- Supabase (Auth, Postgres with RLS, Storage)
- Nitro → Cloudflare Pages
- TanStack Router (file-based), TanStack Query, Zod, Recharts

## Project structure

```
src/
  routes/          File-based TanStack Start routes (/, /explorer, /predictor, /courses, /p/$slug, /auth, /admin, ...)
  lib/*.functions.ts  Server functions (createServerFn) — courses, pages, mocks, admin, analytics
  lib/grade-utils.ts  Merged grade-boundary dataset + gradeForMark + 2027 prediction
  data/            Static grade-boundary JSON (explorer.json, board-2019.json)
  components/      UI + page components
  integrations/supabase/  Supabase clients (browser, server, service-role)
supabase/          schema.sql + migrations
scripts/           audit-grade-boundaries.mjs, prerender-routes.ts
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:5000
npm run build      # Cloudflare Pages (nitro) build
npm run preview
npm run lint
npm run format
```

### Environment variables (required)

Create a `.env`:

```
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<public anon key>
SUPABASE_URL=https://<project>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<public anon key>
SUPABASE_SERVICE_ROLE_KEY=<service role key — server only>
```

Without these, the Supabase client throws on load. The app will not run without a Supabase project.

## Data provenance

The 2026 boundary data bundled in `src/lib/grade-utils.ts` was normalised from an AI-parsed PDF (`deepseek_json_20260911_c39860.json`) and is **not verified against official exam-board publications**. Treat 2026 figures and 2027 predictions as estimates, not official boundaries. See `scripts/audit-grade-boundaries.mjs` for the validation script.

## Admin

Admin/owner roles are managed in Supabase (`user_roles`, `app_owners`). There is no self-serve admin sign-up — an account must be granted the role directly in the database.

## License

MIT — educational reference only, not affiliated with any exam board.
