create table if not exists public.mela_submissions (
  id bigint generated always as identity primary key,
  registration_id text not null,
  form text not null check (form in ('register','intake','counsel','partner','feedback')),
  payload jsonb not null,
  created_at timestamptz not null default now()
);

create index if not exists mela_submissions_registration_idx
  on public.mela_submissions (registration_id, created_at desc);

alter table public.mela_submissions enable row level security;
revoke all on public.mela_submissions from anon, authenticated;
-- Writes and admin reads go through the Vercel server endpoint using its server-only service key.
