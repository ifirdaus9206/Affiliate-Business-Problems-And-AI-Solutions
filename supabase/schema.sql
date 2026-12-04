-- Fz AI SaaS - Supabase PostgreSQL Schema
-- Jalankan skrip ini di Supabase SQL Editor apabila bersedia untuk produksi

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text unique not null,
  preferred_lang text not null default 'bm' check (preferred_lang in ('bm', 'en')),
  plan_id text not null default 'trial' check (plan_id in ('trial', 'starter', 'pro', 'brand')),
  credits_remaining integer not null default 10,
  trial_ends_at timestamptz not null default (now() + interval '7 days'),
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan_id text not null check (plan_id in ('starter', 'pro', 'brand')),
  billing_cycle text not null check (billing_cycle in ('monthly', 'annual')),
  amount_rm numeric(10,2) not null,
  gateway text not null default 'toyyibpay',
  bill_code text,
  status text not null default 'active' check (status in ('pending', 'active', 'expired', 'cancelled')),
  current_period_end timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists public.generation_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  module_id integer not null check (module_id between 1 and 10),
  ai_tone text not null,
  inputs jsonb not null,
  output_text text not null,
  credits_used integer not null default 1,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.generation_history enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own language preference" on public.profiles
  for update using (auth.uid() = id);

create policy "Users can view own subscriptions" on public.subscriptions
  for select using (auth.uid() = user_id);

create policy "Users can view own AI history" on public.generation_history
  for select using (auth.uid() = user_id);
