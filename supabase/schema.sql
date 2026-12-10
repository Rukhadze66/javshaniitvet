create extension if not exists pgcrypto;

create table if not exists public.partner_applications (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  category text not null,
  city text not null,
  phone text not null,
  email text not null,
  created_at timestamptz not null default now()
);

alter table public.partner_applications enable row level security;

create policy "Anyone can submit partner applications"
  on public.partner_applications
  for insert
  to anon
  with check (true);
