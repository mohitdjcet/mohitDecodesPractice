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
  activity_dates jsonb not null default '[]'::jsonb,
  notes_by_slug jsonb not null default '{}'::jsonb,
  attempts_by_slug jsonb not null default '{}'::jsonb,
  codes_by_slug jsonb not null default '{}'::jsonb,
  bookmarked_project_ids jsonb not null default '[]'::jsonb,
  project_milestones_by_slug jsonb not null default '{}'::jsonb,
  project_proofs_by_slug jsonb not null default '{}'::jsonb,
  resumes_json jsonb not null default '[]'::jsonb,
  updated_at timestamptz default now()
);

alter table public.user_problem_progress add column if not exists activity_dates jsonb not null default '[]'::jsonb;
alter table public.user_problem_progress add column if not exists codes_by_slug jsonb not null default '{}'::jsonb;
alter table public.user_problem_progress add column if not exists bookmarked_project_ids jsonb not null default '[]'::jsonb;
alter table public.user_problem_progress add column if not exists project_milestones_by_slug jsonb not null default '{}'::jsonb;
alter table public.user_problem_progress add column if not exists project_proofs_by_slug jsonb not null default '{}'::jsonb;
alter table public.user_problem_progress add column if not exists resumes_json jsonb not null default '[]'::jsonb;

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
  unlocked_from text default 'direct',
  auth_provider text default 'email',
  updated_at timestamptz default now()
);

alter table public.marketing_leads add column if not exists unlocked_from text default 'direct';
alter table public.marketing_leads add column if not exists auth_provider text default 'email';

alter table public.practice_leads enable row level security;
alter table public.user_problem_progress enable row level security;
alter table public.marketing_leads enable row level security;

create policy "Allow public insert/upsert into marketing_leads"
  on public.marketing_leads for insert
  with check (true);

-- Secure PIN-protected RPC helpers so public anon keys cannot list leads,
-- while verified /leads admin sessions can read/delete centralized leads safely.
drop function if exists public.upsert_marketing_lead(text, text, text, text, text, boolean, integer, text);
create or replace function public.upsert_marketing_lead(
  p_email text,
  p_full_name text,
  p_whatsapp text default '',
  p_role text default 'Fresher',
  p_target_track text default 'Full-Stack MERN + Next.js + GenAI Cohort',
  p_marketing_opt_in boolean default true,
  p_solved_count integer default 0,
  p_utm_source text default 'direct',
  p_unlocked_from text default 'direct',
  p_auth_provider text default 'email'
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.marketing_leads (
    email, full_name, whatsapp, role, target_track,
    marketing_opt_in, solved_count, utm_source, unlocked_from, auth_provider, updated_at
  )
  values (
    lower(trim(p_email)), trim(p_full_name), coalesce(p_whatsapp, ''),
    coalesce(p_role, 'Fresher'), coalesce(p_target_track, 'Full-Stack MERN + Next.js + GenAI Cohort'),
    coalesce(p_marketing_opt_in, true), coalesce(p_solved_count, 0),
    coalesce(p_utm_source, 'direct'), coalesce(p_unlocked_from, 'direct'), coalesce(p_auth_provider, 'email'), now()
  )
  on conflict (email) do update set
    full_name = excluded.full_name,
    whatsapp = case when excluded.whatsapp <> '' then excluded.whatsapp else public.marketing_leads.whatsapp end,
    role = excluded.role,
    target_track = excluded.target_track,
    marketing_opt_in = excluded.marketing_opt_in,
    solved_count = greatest(public.marketing_leads.solved_count, excluded.solved_count),
    unlocked_from = case when public.marketing_leads.unlocked_from = 'direct' or public.marketing_leads.unlocked_from is null then excluded.unlocked_from else public.marketing_leads.unlocked_from end,
    auth_provider = coalesce(excluded.auth_provider, public.marketing_leads.auth_provider),
    updated_at = now();
end;
$$;

create or replace function public.get_marketing_leads(admin_pin text)
returns setof public.marketing_leads
language plpgsql
security definer
set search_path = public
as $$
begin
  if admin_pin is distinct from 'mohit2027' then
    raise exception 'Unauthorized admin PIN';
  end if;
  return query
    select * from public.marketing_leads
    order by updated_at desc nulls last;
end;
$$;

create or replace function public.delete_marketing_lead(admin_pin text, target_email text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if admin_pin is distinct from 'mohit2027' then
    raise exception 'Unauthorized admin PIN';
  end if;
  delete from public.marketing_leads where email = lower(trim(target_email));
end;
$$;

grant execute on function public.upsert_marketing_lead(text, text, text, text, text, boolean, integer, text, text, text) to anon, authenticated;
grant execute on function public.get_marketing_leads(text) to anon, authenticated;
grant execute on function public.delete_marketing_lead(text, text) to anon, authenticated;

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
