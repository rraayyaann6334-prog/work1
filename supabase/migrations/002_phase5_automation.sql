-- AMAR Tours & Travels - Phase 5 Automation & Communication Schema Extension
-- Extends 001_initial_schema.sql without modifying existing tables.

-- 1. Notifications (Admin Notification Centre)
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in (
    'new_enquiry',
    'flight_request',
    'visa_request',
    'umrah_enquiry',
    'package_enquiry',
    'follow_up_reminder',
    'status_update',
    'whatsapp_status',
    'system_alert'
  )),
  title text not null,
  body text,
  enquiry_id uuid references public.enquiries(id) on delete cascade,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 2. Communication Logs (Activity Timeline & Delivery Tracking)
create table if not exists public.communication_logs (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid references public.enquiries(id) on delete cascade,
  channel text not null check (channel in ('whatsapp', 'email', 'system', 'note', 'status')),
  direction text not null default 'outbound' check (direction in ('inbound', 'outbound', 'internal')),
  event_type text not null,
  recipient text,
  provider_message_id text,
  delivery_status text not null default 'pending' check (delivery_status in ('pending', 'sent', 'delivered', 'read', 'failed', 'skipped')),
  error_message text,
  payload jsonb not null default '{}'::jsonb,
  actor text not null default 'system',
  created_at timestamptz not null default now()
);

-- 3. Message Templates (WhatsApp & Email)
create table if not exists public.message_templates (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  channel text not null check (channel in ('whatsapp', 'email')),
  service_type text,
  template_key text,
  subject text,
  body text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Follow-Up Reminders
create table if not exists public.follow_up_reminders (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  remind_at timestamptz not null,
  note text,
  is_completed boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 5. Customer Communication Preferences
create table if not exists public.customer_preferences (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null unique references public.enquiries(id) on delete cascade,
  whatsapp_ack_consent boolean not null default true,
  email_ack_consent boolean not null default true,
  marketing_consent boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_notifications_unread on public.notifications(is_read, created_at desc);
create index if not exists idx_comm_logs_enquiry on public.communication_logs(enquiry_id, created_at desc);
create index if not exists idx_comm_logs_provider on public.communication_logs(provider_message_id);
create index if not exists idx_follow_ups_pending on public.follow_up_reminders(is_completed, remind_at);

-- Enable RLS
alter table public.notifications enable row level security;
alter table public.communication_logs enable row level security;
alter table public.message_templates enable row level security;
alter table public.follow_up_reminders enable row level security;
alter table public.customer_preferences enable row level security;

-- Admin-only policies
create policy "Admins manage notifications" on public.notifications
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage communication logs" on public.communication_logs
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage message templates" on public.message_templates
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage follow up reminders" on public.follow_up_reminders
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage customer preferences" on public.customer_preferences
  for all using (public.is_admin()) with check (public.is_admin());
