-- Fz AI SaaS - Supabase PostgreSQL Schema (Lengkap dengan Auth, Profil Kedai, Sejarah & Top-Up)
-- Jalankan skrip ini sekali di Supabase SQL Editor untuk projek Fz AI anda

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text unique not null,
  preferred_lang text not null default 'bm' check (preferred_lang in ('bm', 'en')),
  plan_id text not null default 'trial' check (plan_id in ('trial', 'starter', 'pro', 'brand')),
  credits_remaining integer not null default 10,
  store_profiles jsonb not null default '[{"id":"default","name":"Kedai Saya","niche":""}]'::jsonb,
  trial_ends_at timestamptz not null default (now() + interval '7 days'),
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  plan_id text not null check (plan_id in ('starter', 'pro', 'brand')),
  billing_cycle text not null check (billing_cycle in ('monthly', 'annual')),
  amount_rm numeric(10,2) not null,
  gateway text not null default 'toyyibpay',
  bill_code text,
  order_ref text,
  status text not null default 'active' check (status in ('pending', 'active', 'expired', 'cancelled')),
  current_period_end timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists public.credit_topups (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  pack_id text not null,
  tokens_added integer not null,
  amount_rm numeric(10,2) not null,
  bill_code text,
  order_ref text,
  status text not null default 'paid',
  created_at timestamptz not null default now()
);

create table if not exists public.generation_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  module_id integer not null check (module_id between 1 and 18),
  module_title text not null,
  product_name text,
  ai_tone text not null,
  output_text text not null,
  credits_used integer not null default 2,
  created_at timestamptz not null default now()
);

-- Auto-create profile row whenever a new user signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)))
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Enable Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.credit_topups enable row level security;
alter table public.generation_history enable row level security;

create policy "Users view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users view own subscriptions" on public.subscriptions for select using (auth.uid() = user_id);
create policy "Users view own topups" on public.credit_topups for select using (auth.uid() = user_id);
create policy "Users view own history" on public.generation_history for select using (auth.uid() = user_id);
create policy "Users insert own history" on public.generation_history for insert with check (auth.uid() = user_id);
create policy "Users delete own history" on public.generation_history for delete using (auth.uid() = user_id);
