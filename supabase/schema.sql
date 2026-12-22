-- Run this once in your Free Supabase SQL Editor (https://supabase.com/dashboard)
-- Creates marketing lead capture + cloud problem progress sync with strict Row-Level Security (RLS).

create table if not exists public.practice_leads (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null,
  whatsapp text default '',
  role text default 'Student',
  target_track text default 'Full-Stack MERN',
  marketing_opt_in boolean default true,
  solved_count integer default 0,
  utm_source text default 'direct',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.user_problem_progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  solved_ids jsonb not null default '[]'::jsonb,
  bookmarked_ids jsonb not null default '[]'::jsonb,
  notes_by_slug jsonb not null default '{}'::jsonb,
  attempts_by_slug jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- Direct lead capture table for instant Name/Email/WhatsApp unlocks (works even without Google OAuth)
create table if not exists public.marketing_leads (
  email text primary key,
  full_name text not null,
  whatsapp text default '',
  role text default 'Student',
  target_track text default 'Full-Stack MERN',
  marketing_opt_in boolean default true,
  solved_count integer default 0,
  utm_source text default 'direct',
  updated_at timestamptz default now()
);

alter table public.practice_leads enable row level security;
alter table public.user_problem_progress enable row level security;
alter table public.marketing_leads enable row level security;

create policy "Allow public insert/upsert into marketing_leads"
  on public.marketing_leads for insert
  with check (true);

create policy "Users can view own lead profile"
  on public.practice_leads for select
  using (auth.uid() = id);

create policy "Users can insert own lead profile"
  on public.practice_leads for insert
  with check (auth.uid() = id);

create policy "Users can update own lead profile"
  on public.practice_leads for update
  using (auth.uid() = id);

create policy "Users can view own progress"
  on public.user_problem_progress for select
  using (auth.uid() = user_id);

create policy "Users can upsert own progress"
  on public.user_problem_progress for insert
  with check (auth.uid() = user_id);

create policy "Users can update own progress"
  on public.user_problem_progress for update
  using (auth.uid() = user_id);
