-- Supabase SQL Editor: įklijuokite visą šį failą ir spauskite Run.
create table if not exists public.quiz_rooms (
  code text primary key,
  state jsonb not null default '{"players":[],"questionIndex":0,"turnIndex":0,"answered":false,"selected":null,"scores":{},"status":"lobby","history":[]}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.quiz_rooms enable row level security;
drop policy if exists "Public can read quiz rooms" on public.quiz_rooms;
drop policy if exists "Public can create quiz rooms" on public.quiz_rooms;
drop policy if exists "Public can update quiz rooms" on public.quiz_rooms;
create policy "Public can read quiz rooms" on public.quiz_rooms for select to anon, authenticated using (true);
create policy "Public can create quiz rooms" on public.quiz_rooms for insert to anon, authenticated with check (true);
create policy "Public can update quiz rooms" on public.quiz_rooms for update to anon, authenticated using (true) with check (true);
alter publication supabase_realtime add table public.quiz_rooms;
