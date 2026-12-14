create table if not exists public.votes (
  id bigint generated always as identity primary key,
  name text not null,
  name_key text generated always as (lower(trim(name))) stored unique,
  items jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.votes enable row level security;
grant select, insert on public.votes to anon;
grant usage, select on sequence public.votes_id_seq to anon;

drop policy if exists "Anyone can read votes" on public.votes;
drop policy if exists "Anyone can submit a vote" on public.votes;

create policy "Anyone can read votes"
  on public.votes for select to anon using (true);
create policy "Anyone can submit a vote"
  on public.votes for insert to anon with check (
    length(trim(name)) between 1 and 60 and jsonb_typeof(items) = 'array'
  );
