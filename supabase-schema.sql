-- Interrail Fleet schema for Supabase
-- Run this in the Supabase SQL editor.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('admin', 'mechanic', 'employee')),
  created_at timestamptz not null default now()
);

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  equipment_name text not null,
  unit_number text not null,
  make text,
  model text,
  year text,
  current_mileage bigint,
  current_hours numeric,
  next_oil_change bigint,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  vehicle_id uuid not null references public.vehicles(id) on delete cascade,
  created_by uuid references public.profiles(id),
  submitted_by_name text not null,
  type text not null check (type in ('Service', 'Repair', 'Note')),
  status text not null default 'Open' check (status in ('Open', 'In Progress', 'Closed')),
  title text not null,
  description text not null,
  mileage bigint,
  hours numeric,
  photo_url text,
  closing_notes text,
  submitted_at timestamptz not null default now(),
  closed_at timestamptz,
  archived_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.report_notes (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  author_id uuid references public.profiles(id),
  note text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.report_attachments (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  file_path text not null,
  uploaded_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', 'New User'), coalesce(new.raw_user_meta_data->>'role', 'employee'));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.vehicles enable row level security;
alter table public.reports enable row level security;
alter table public.report_notes enable row level security;
alter table public.report_attachments enable row level security;

create policy "authenticated users can view profiles"
  on public.profiles for select to authenticated using (true);

create policy "admins manage profiles"
  on public.profiles for all to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin'));

create policy "authenticated users can view vehicles"
  on public.vehicles for select to authenticated using (true);

create policy "admins and mechanics manage vehicles"
  on public.vehicles for all to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'mechanic')))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'mechanic')));

create policy "authenticated users can view active reports"
  on public.reports for select to authenticated using (
    archived_at is null or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'mechanic'))
  );

create policy "authenticated users can create reports"
  on public.reports for insert to authenticated with check (true);

create policy "admins and mechanics update reports"
  on public.reports for update to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'mechanic')))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin', 'mechanic')));

create policy "authenticated users can view notes"
  on public.report_notes for select to authenticated using (true);

create policy "authenticated users can add notes"
  on public.report_notes for insert to authenticated with check (true);

create policy "authenticated users can view attachments"
  on public.report_attachments for select to authenticated using (true);

create policy "authenticated users can add attachments"
  on public.report_attachments for insert to authenticated with check (true);

create or replace function public.close_report(
  report_uuid uuid,
  closing_note text default null,
  new_mileage bigint default null,
  new_hours numeric default null,
  new_next_oil_change bigint default null
)
returns void
language plpgsql
security definer
as $$
declare
  report_row public.reports;
begin
  select * into report_row from public.reports where id = report_uuid;

  update public.reports
    set status = 'Closed',
        closing_notes = closing_note,
        mileage = coalesce(new_mileage, mileage),
        hours = coalesce(new_hours, hours),
        closed_at = now()
  where id = report_uuid;

  update public.vehicles
    set current_mileage = case
          when new_mileage is not null and (current_mileage is null or new_mileage > current_mileage) then new_mileage
          else current_mileage
        end,
        current_hours = case
          when new_hours is not null and (current_hours is null or new_hours > current_hours) then new_hours
          else current_hours
        end,
        next_oil_change = coalesce(new_next_oil_change, next_oil_change)
  where id = report_row.vehicle_id;
end;
$$;

create or replace function public.archive_old_closed_reports()
returns void
language sql
security definer
as $$
  update public.reports
    set archived_at = now()
  where status = 'Closed'
    and closed_at is not null
    and closed_at < now() - interval '30 days'
    and archived_at is null;
$$;
