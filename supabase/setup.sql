-- Sophie's Adventures: leaderboard and play stats.
-- Paste this whole file into Supabase: SQL Editor -> New query -> Run. Running it again is safe.

-- 1. Scores: one row each time someone saves a score at the true ending.
create table if not exists public.scores (
  id         bigint generated always as identity primary key,
  name       text        not null check (char_length(btrim(name)) between 1 and 12),
  score      integer     not null check (score between 0 and 4000),   -- treats collected; the board ranks by time, then treats
  frames     integer     not null check (frames between 3600 and 5184000), -- play time in 1/60 s: 1 minute to 24 hours
  created_at timestamptz not null default now()
);

-- 2. Play stats: no names, no personal data, just counts of what happened.
create table if not exists public.events (
  id         bigint generated always as identity primary key,
  kind       text        not null check (kind in ('play', 'finish', 'all_charms')),
  created_at timestamptz not null default now()
);

-- 3. Safety rules (Row Level Security). The game only gets what these allow:
--    anyone can read scores and add a score; anyone can add a play stat;
--    nobody can change or delete anything from the game (you can, from the Supabase dashboard).
alter table public.scores enable row level security;
alter table public.events enable row level security;

drop policy if exists "anyone can read scores" on public.scores;
create policy "anyone can read scores" on public.scores for select to anon using (true);

drop policy if exists "anyone can add a score" on public.scores;
create policy "anyone can add a score" on public.scores for insert to anon with check (true);

drop policy if exists "anyone can add a play stat" on public.events;
create policy "anyone can add a play stat" on public.events for insert to anon with check (true);

-- The game may only read and add; it can never update or delete.
revoke all on public.scores, public.events from anon;
grant select, insert on public.scores to anon;
grant insert on public.events to anon;

-- 4. Handy for you: a summary of the play stats. Open it in the Table Editor, or run
--    select * from public.stats;
create or replace view public.stats as
  select kind, count(*) as total, max(created_at) as latest
  from public.events group by kind;
revoke all on public.stats from anon, authenticated;
