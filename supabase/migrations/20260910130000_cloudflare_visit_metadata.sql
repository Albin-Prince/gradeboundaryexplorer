-- Store non-IP visitor metadata supplied by Cloudflare Pages.
-- We intentionally do not store the visitor's IP address.
alter table public.page_visits
  add column if not exists country text,
  add column if not exists referrer text;

create index if not exists page_visits_country_idx
  on public.page_visits (country);

create index if not exists page_visits_referrer_idx
  on public.page_visits (referrer);
