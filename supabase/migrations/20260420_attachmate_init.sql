create extension if not exists "pgcrypto";

create type public.application_status as enum (
  'Interested',
  'Applied',
  'Interview',
  'Offer',
  'Rejected'
);

create type public.internship_mode as enum ('Remote', 'Hybrid', 'On-site');
create type public.compensation_type as enum ('Paid', 'Unpaid');

create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  industry text not null,
  location text not null,
  size text not null,
  website text,
  description text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  school text not null,
  degree text not null,
  graduation_year integer not null,
  preferred_location text not null,
  phone text,
  has_cv boolean not null default false,
  skills text[] not null default '{}',
  interests text[] not null default '{}',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.user_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  preferred_fields text[] not null default '{}',
  preferred_location text not null default 'Harare',
  wants_paid_only boolean not null default false,
  modes text[] not null default '{Hybrid,On-site,Remote}',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.internship_listings (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  slug text not null unique,
  title text not null,
  location text not null,
  country text not null default 'Zimbabwe',
  mode public.internship_mode not null,
  compensation public.compensation_type not null,
  field text not null,
  duration text not null,
  deadline date not null,
  posted_at date not null,
  summary text not null,
  description text not null,
  requirements text[] not null default '{}',
  preferred_qualifications text[] not null default '{}',
  skills text[] not null default '{}',
  application_url text not null,
  target_graduation_years integer[] not null default '{}',
  featured boolean not null default false,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.saved_internships (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  internship_id uuid not null references public.internship_listings(id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now()),
  unique (user_id, internship_id)
);

create table if not exists public.tracked_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  internship_id uuid references public.internship_listings(id) on delete set null,
  title text not null,
  company text not null,
  location text not null,
  status public.application_status not null default 'Interested',
  notes text not null default '',
  applied_at date,
  deadline date,
  follow_up_date date,
  contact_name text,
  contact_email text,
  source text not null default 'manual',
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.cvs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null default 'My CV',
  template text not null default 'modern',
  completion_score integer not null default 0,
  content jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.cv_sections (
  id uuid primary key default gen_random_uuid(),
  cv_id uuid not null references public.cvs(id) on delete cascade,
  section_key text not null,
  content jsonb not null default '{}'::jsonb,
  sort_order integer not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.reminders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  tracked_application_id uuid references public.tracked_applications(id) on delete cascade,
  label text not null,
  reminder_date date not null,
  reminder_type text not null default 'follow-up',
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists internship_listings_field_idx on public.internship_listings(field);
create index if not exists internship_listings_location_idx on public.internship_listings(location);
create index if not exists internship_listings_deadline_idx on public.internship_listings(deadline);
create index if not exists tracked_applications_user_status_idx on public.tracked_applications(user_id, status);
create index if not exists reminders_user_date_idx on public.reminders(user_id, reminder_date);

alter table public.companies enable row level security;
alter table public.profiles enable row level security;
alter table public.user_preferences enable row level security;
alter table public.internship_listings enable row level security;
alter table public.saved_internships enable row level security;
alter table public.tracked_applications enable row level security;
alter table public.cvs enable row level security;
alter table public.cv_sections enable row level security;
alter table public.reminders enable row level security;

create policy "Companies are viewable by everyone"
on public.companies for select
using (true);

create policy "Internship listings are viewable by everyone"
on public.internship_listings for select
using (true);

create policy "Users can read own profile"
on public.profiles for select
using (auth.uid() = id);

create policy "Users can insert own profile"
on public.profiles for insert
with check (auth.uid() = id);

create policy "Users can update own profile"
on public.profiles for update
using (auth.uid() = id);

create policy "Users manage own preferences"
on public.user_preferences for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage own saved internships"
on public.saved_internships for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage own tracked applications"
on public.tracked_applications for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage own cvs"
on public.cvs for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage own reminders"
on public.reminders for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Users manage own cv sections through cv ownership"
on public.cv_sections for all
using (
  exists (
    select 1
    from public.cvs
    where public.cvs.id = public.cv_sections.cv_id
      and public.cvs.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1
    from public.cvs
    where public.cvs.id = public.cv_sections.cv_id
      and public.cvs.user_id = auth.uid()
  )
);
