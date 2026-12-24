-- AMAR Tours & Travels - Initial Supabase PostgreSQL Schema
-- Phase 4: Complete Backend + Admin Dashboard + RLS

create extension if not exists "pgcrypto";

-- 1. Admin / Staff Profiles (linked to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'staff' check (role in ('admin', 'staff')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Helper: check if current authenticated user is an admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 2. General Enquiries
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  service_type text not null,
  destination text,
  travel_date date,
  travellers integer default 1 check (travellers >= 1 and travellers <= 999),
  message text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Follow-up', 'Confirmed', 'Cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Flight Requests
create table if not exists public.flight_requests (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid references public.enquiries(id) on delete set null,
  full_name text not null,
  phone text not null,
  email text,
  trip_type text not null default 'One-Way' check (trip_type in ('One-Way', 'Round-Trip')),
  departure_city text,
  destination_city text,
  departure_date date,
  return_date date,
  passengers integer default 1 check (passengers >= 1 and passengers <= 999),
  travel_class text default 'Economy',
  notes text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Follow-up', 'Confirmed', 'Cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Visa Requests
create table if not exists public.visa_requests (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid references public.enquiries(id) on delete set null,
  full_name text not null,
  phone text not null,
  email text,
  destination_country text,
  visa_category text,
  travel_date date,
  nationality text,
  message text,
  internal_notes text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Follow-up', 'Confirmed', 'Cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Destinations
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  category text,
  description text,
  image_url text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Holiday Packages
create table if not exists public.holiday_packages (
  id uuid primary key default gen_random_uuid(),
  destination_id uuid references public.destinations(id) on delete set null,
  title text not null,
  slug text not null unique,
  category text not null check (category in ('Domestic', 'International', 'Honeymoon', 'Family', 'Group', 'Customised')),
  duration text,
  price numeric(12, 2),
  summary text,
  itinerary jsonb not null default '[]'::jsonb,
  inclusions jsonb not null default '[]'::jsonb,
  exclusions jsonb not null default '[]'::jsonb,
  image_url text,
  is_featured boolean not null default false,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 7. Umrah Packages
create table if not exists public.umrah_packages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  duration text,
  price numeric(12, 2),
  accommodation_info text,
  travel_info text,
  itinerary jsonb not null default '[]'::jsonb,
  image_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Passport Requests
create table if not exists public.passport_requests (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid references public.enquiries(id) on delete set null,
  full_name text not null,
  phone text not null,
  email text,
  application_type text,
  message text,
  internal_notes text,
  status text not null default 'New' check (status in ('New', 'Contacted', 'Follow-up', 'Confirmed', 'Cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 9. Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  quote text not null,
  rating integer check (rating is null or (rating >= 1 and rating <= 5)),
  status text not null default 'Pending' check (status in ('Pending', 'Approved', 'Rejected')),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 10. Enquiry Notes
create table if not exists public.enquiry_notes (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  note text not null,
  created_at timestamptz not null default now()
);

-- 11. Website Settings
create table if not exists public.website_settings (
  id integer primary key default 1 check (id = 1),
  business_name text not null default 'AMAR TOURS & TRAVELS',
  office_address text not null default 'Opp. HP Petrol Station, Poonoor, Unnikulam P.O, Calicut, Kerala, India.',
  email text not null default 'qamartoursprn@gmail.com',
  phones jsonb not null default '["+91 70348 13597", "+91 75588 66866", "+91 80757 17840"]'::jsonb,
  whatsapp_number text not null default '917558866866',
  promo_banner_text text,
  updated_at timestamptz not null default now()
);

insert into public.website_settings (id) values (1) on conflict (id) do nothing;

-- Indexes for fast filtering
create index if not exists idx_enquiries_status on public.enquiries(status);
create index if not exists idx_enquiries_service_type on public.enquiries(service_type);
create index if not exists idx_enquiries_created_at on public.enquiries(created_at desc);
create index if not exists idx_holiday_packages_published on public.holiday_packages(is_published);
create index if not exists idx_destinations_published on public.destinations(is_published);
create index if not exists idx_testimonials_published on public.testimonials(is_published);

-- Enable Row Level Security on all tables
alter table public.profiles enable row level security;
alter table public.enquiries enable row level security;
alter table public.flight_requests enable row level security;
alter table public.visa_requests enable row level security;
alter table public.destinations enable row level security;
alter table public.holiday_packages enable row level security;
alter table public.umrah_packages enable row level security;
alter table public.passport_requests enable row level security;
alter table public.testimonials enable row level security;
alter table public.enquiry_notes enable row level security;
alter table public.website_settings enable row level security;

-- RLS Policies
create policy "Admins manage profiles" on public.profiles
  for all using (public.is_admin() or id = auth.uid()) with check (public.is_admin());

create policy "Public can submit enquiries" on public.enquiries
  for insert with check (true);
create policy "Admins manage enquiries" on public.enquiries
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can submit flight requests" on public.flight_requests
  for insert with check (true);
create policy "Admins manage flight requests" on public.flight_requests
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can submit visa requests" on public.visa_requests
  for insert with check (true);
create policy "Admins manage visa requests" on public.visa_requests
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can submit passport requests" on public.passport_requests
  for insert with check (true);
create policy "Admins manage passport requests" on public.passport_requests
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can read published destinations" on public.destinations
  for select using (is_published = true or public.is_admin());
create policy "Admins manage destinations" on public.destinations
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can read published holiday packages" on public.holiday_packages
  for select using (is_published = true or public.is_admin());
create policy "Admins manage holiday packages" on public.holiday_packages
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can read published umrah packages" on public.umrah_packages
  for select using (is_published = true or public.is_admin());
create policy "Admins manage umrah packages" on public.umrah_packages
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can read approved testimonials" on public.testimonials
  for select using ((status = 'Approved' and is_published = true) or public.is_admin());
create policy "Admins manage testimonials" on public.testimonials
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage enquiry notes" on public.enquiry_notes
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public can read website settings" on public.website_settings
  for select using (true);
create policy "Admins manage website settings" on public.website_settings
  for all using (public.is_admin()) with check (public.is_admin());

-- Storage Bucket for media uploads (destination, holiday, umrah, banners)
insert into storage.buckets (id, name, public)
values ('amar-media', 'amar-media', true)
on conflict (id) do nothing;

create policy "Public can view amar-media" on storage.objects
  for select using (bucket_id = 'amar-media');
create policy "Admins can upload amar-media" on storage.objects
  for insert with check (bucket_id = 'amar-media' and public.is_admin());
create policy "Admins can update amar-media" on storage.objects
  for update using (bucket_id = 'amar-media' and public.is_admin());
create policy "Admins can delete amar-media" on storage.objects
  for delete using (bucket_id = 'amar-media' and public.is_admin());
