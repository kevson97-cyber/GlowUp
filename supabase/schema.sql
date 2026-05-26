-- GlowUp Database Schema
-- Run this in your Supabase SQL editor after creating a project

-- Users (extends Supabase auth.users)
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  birthdate date,
  skin_type text check (skin_type in ('oily', 'dry', 'combination', 'normal', 'sensitive')),
  is_premium boolean default false,
  created_at timestamptz default now()
);

-- Row Level Security
alter table public.users enable row level security;
create policy "Users can view own profile" on public.users for select using (auth.uid() = id);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.users for insert with check (auth.uid() = id);

-- Skin concerns per user
create table public.user_concerns (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade not null,
  concern text not null,
  severity int check (severity between 1 and 3),
  notes text,
  created_at timestamptz default now()
);

alter table public.user_concerns enable row level security;
create policy "Users manage own concerns" on public.user_concerns for all using (auth.uid() = user_id);

-- Products table (seeded from products-seed.ts)
create table public.products (
  id text primary key,
  name text not null,
  brand text not null,
  category text not null,
  step text not null,
  skin_types text[] not null default '{}',
  concerns text[] not null default '{}',
  age_groups text[] not null default '{}',
  time_of_day text check (time_of_day in ('am', 'pm', 'both')),
  frequency text,
  amount text,
  application_tip text,
  image_url text,
  price text,
  is_premium boolean default false,
  affiliate_url text,
  created_at timestamptz default now()
);

-- Products are readable by everyone
alter table public.products enable row level security;
create policy "Products are public" on public.products for select using (true);

-- User active routines
create table public.user_routines (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade not null,
  product_id text references public.products(id) not null,
  time_of_day text check (time_of_day in ('am', 'pm')),
  position int,
  active boolean default true,
  added_at timestamptz default now()
);

alter table public.user_routines enable row level security;
create policy "Users manage own routines" on public.user_routines for all using (auth.uid() = user_id);

-- Daily completion tracking
create table public.routine_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade not null,
  product_id text references public.products(id) not null,
  completed_at timestamptz default now()
);

alter table public.routine_logs enable row level security;
create policy "Users manage own logs" on public.routine_logs for all using (auth.uid() = user_id);

-- Push notification subscriptions
create table public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade not null unique,
  subscription jsonb not null,
  am_time text default '07:00',
  pm_time text default '21:00',
  created_at timestamptz default now()
);

alter table public.push_subscriptions enable row level security;
create policy "Users manage own push subscriptions" on public.push_subscriptions for all using (auth.uid() = user_id);
