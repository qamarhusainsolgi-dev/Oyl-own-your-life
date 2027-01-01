-- OYL (Own Your Life) — Initial Supabase Schema, RBAC, RLS, Eligibility Engine & Seed Data
-- Run via: npx supabase db push --yes --remote
-- Or paste into Supabase Dashboard -> SQL Editor.
--
-- IMPORTANT (Initial Super Admin Bootstrap):
-- After signing up with your own account (e.g. qamarhusainsolgi@gmail.com), promote it once
-- inside the Supabase Dashboard SQL Editor (service-role context only; never exposed to clients):
--
--   update public.profiles
--   set role = 'super_admin'
--   where id = (select id from auth.users where email = 'qamarhusainsolgi@gmail.com' limit 1);

-- ---------------------------------------------------------------------------
-- 1. Enums
-- ---------------------------------------------------------------------------
do $$ begin
  create type public.oyl_role as enum ('user', 'moderator', 'admin', 'super_admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.oyl_account_status as enum ('active', 'suspended');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.oyl_article_status as enum ('draft', 'scheduled', 'published', 'archived');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------------
-- 2. Tables
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text unique check (username is null or username ~ '^[a-zA-Z0-9_.-]{3,32}$'),
  display_name text not null default 'Operator' check (char_length(display_name) between 1 and 80),
  avatar_url text check (avatar_url is null or avatar_url ~ '^https://'),
  role public.oyl_role not null default 'user',
  account_status public.oyl_account_status not null default 'active',
  online_features_enabled boolean not null default true,
  xp integer not null default 0 check (xp >= 0),
  level integer not null default 1 check (level >= 1),
  habits_completed integer not null default 0 check (habits_completed >= 0),
  goals_completed integer not null default 0 check (goals_completed >= 0),
  activity_days integer not null default 0 check (activity_days >= 0),
  onboarding_completed boolean not null default false,
  email_verified boolean not null default false,
  eligibility_tier integer not null default 0 check (eligibility_tier between 0 and 3),
  eligibility_grandfathered_tier integer not null default 0 check (eligibility_grandfathered_tier between 0 and 3),
  eligibility_updated_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Strictly isolated user-owned cloud backup (admins CANNOT read private snapshots/journals)
create table if not exists public.user_snapshots (
  user_id uuid primary key references auth.users (id) on delete cascade,
  schema_version integer not null default 1 check (schema_version >= 1),
  snapshot jsonb not null,
  client_updated_at timestamptz not null default now(),
  sync_version integer not null default 1 check (sync_version >= 1),
  content_hash text not null check (char_length(content_hash) between 4 and 128),
  device_id text not null check (char_length(device_id) between 4 and 64),
  updated_at timestamptz not null default now(),
  constraint snapshot_size_limit check (octet_length(snapshot::text) <= 2097152)
);

-- Per-user sync metadata / duplicate prevention log
create table if not exists public.sync_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  device_id text not null check (char_length(device_id) between 4 and 64),
  sync_version integer not null default 1,
  direction text not null check (direction in ('push', 'pull', 'merge', 'restore')),
  status text not null check (status in ('ok', 'conflict', 'error')),
  conflict_strategy text,
  message text,
  created_at timestamptz not null default now()
);

create index if not exists idx_sync_events_user_created on public.sync_events (user_id, created_at desc);

-- Configurable Aetheria Eligibility Rules (singleton row id = 'default')
create table if not exists public.eligibility_rules (
  id text primary key check (id = 'default'),
  grandfather_existing_users boolean not null default true,
  policy_note text not null default 'Existing members keep their unlocked tier when requirements increase.',
  tiers jsonb not null,
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now()
);

-- Server-controlled Online Feature Flags
create table if not exists public.feature_flags (
  key text primary key check (key ~ '^[a-z0-9_]{2,48}$'),
  label text not null check (char_length(label) between 2 and 80),
  description text not null default '',
  enabled boolean not null default true,
  min_role public.oyl_role not null default 'user',
  min_eligibility_tier integer not null default 0 check (min_eligibility_tier between 0 and 3),
  maintenance_message text,
  updated_by uuid references auth.users (id) on delete set null,
  updated_at timestamptz not null default now()
);

-- Aetheria News Categories
create table if not exists public.aetheria_categories (
  slug text primary key check (slug ~ '^[a-z0-9-]{2,48}$'),
  label text not null check (char_length(label) between 2 and 60),
  description text not null default '',
  sort_order integer not null default 0,
  is_active boolean not null default true
);

-- Aetheria News Articles & Announcements
create table if not exists public.aetheria_articles (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 3 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9-]{3,160}$'),
  summary text not null check (char_length(summary) between 5 and 400),
  body text not null check (char_length(body) between 10 and 20000),
  cover_image_url text check (cover_image_url is null or cover_image_url ~ '^(https://|/assets/|/src/assets/)'),
  category_slug text not null references public.aetheria_categories (slug) on update cascade,
  attribution text not null default 'Aetheria Chronicle' check (char_length(attribution) between 2 and 80),
  min_tier integer not null default 0 check (min_tier between 0 and 3),
  is_featured boolean not null default false,
  is_pinned boolean not null default false,
  is_announcement boolean not null default false,
  status public.oyl_article_status not null default 'draft',
  published_at timestamptz,
  scheduled_for timestamptz,
  author_id uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_aetheria_articles_status_pub on public.aetheria_articles (status, published_at desc);
create index if not exists idx_aetheria_articles_tier on public.aetheria_articles (min_tier);

-- Per-user read indicators
create table if not exists public.article_reads (
  user_id uuid not null references auth.users (id) on delete cascade,
  article_id uuid not null references public.aetheria_articles (id) on delete cascade,
  read_at timestamptz not null default now(),
  primary key (user_id, article_id)
);

-- User-submitted moderation reports
create table if not exists public.moderation_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references auth.users (id) on delete set null,
  target_type text not null check (target_type in ('article', 'announcement', 'account', 'bug', 'other')),
  target_id text not null check (char_length(target_id) between 1 and 120),
  reason text not null check (char_length(reason) between 5 and 800),
  status text not null default 'pending' check (status in ('pending', 'reviewed', 'resolved', 'dismissed')),
  resolution_note text check (resolution_note is null or char_length(resolution_note) <= 500),
  reviewed_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Append-only Admin Activity Log (no UPDATE / DELETE policies)
create table if not exists public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users (id) on delete set null,
  actor_role public.oyl_role,
  action text not null check (char_length(action) between 2 and 120),
  target_type text not null check (char_length(target_type) between 2 and 80),
  target_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_admin_audit_logs_created on public.admin_audit_logs (created_at desc);

-- ---------------------------------------------------------------------------
-- 3. Security Helper Functions (SECURITY DEFINER, locked search_path)
-- ---------------------------------------------------------------------------
create or replace function public.role_rank(r public.oyl_role)
returns integer
language sql
immutable
set search_path = ''
as $$
  select case r
    when 'super_admin' then 4
    when 'admin' then 3
    when 'moderator' then 2
    else 1
  end;
$$;

create or replace function public.current_user_role()
returns public.oyl_role
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select role from public.profiles where id = auth.uid()),
    'user'::public.oyl_role
  );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.role_rank(public.current_user_role()) >= 2;
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.role_rank(public.current_user_role()) >= 3;
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.current_user_role() = 'super_admin'::public.oyl_role;
$$;

create or replace function public.current_user_eligibility_tier()
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select coalesce(
    (select greatest(eligibility_tier, eligibility_grandfathered_tier) from public.profiles where id = auth.uid()),
    0
  );
$$;

-- ---------------------------------------------------------------------------
-- 4. Triggers: Auto-create Profile & Block Privilege Escalation
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_display text;
begin
  v_display := coalesce(
    nullif(left(trim(new.raw_user_meta_data ->> 'display_name'), 80), ''),
    nullif(left(split_part(coalesce(new.email, 'Operator'), '@', 1), 40), ''),
    'Operator'
  );
  insert into public.profiles (id, display_name, role, email_verified)
  values (new.id, v_display, 'user', new.email_confirmed_at is not null)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.protect_profile_privileged_fields()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor_role public.oyl_role;
  v_is_service boolean;
begin
  v_is_service := current_setting('role', true) in ('service_role', 'postgres', 'supabase_admin');
  if v_is_service or auth.uid() is null then
    new.updated_at := now();
    return new;
  end if;

  v_actor_role := public.current_user_role();

  -- Ordinary users & moderators cannot change role, account_status, online_features_enabled, or eligibility directly
  if public.role_rank(v_actor_role) < 3 then
    if new.role is distinct from old.role
       or new.account_status is distinct from old.account_status
       or new.online_features_enabled is distinct from old.online_features_enabled
       or new.eligibility_tier is distinct from old.eligibility_tier
       or new.eligibility_grandfathered_tier is distinct from old.eligibility_grandfathered_tier
       or new.email_verified is distinct from old.email_verified then
      raise exception 'Insufficient permissions to modify privileged profile fields.';
    end if;
  end if;

  -- Only super_admin may grant or revoke super_admin role
  if v_actor_role <> 'super_admin' then
    if (new.role = 'super_admin' or old.role = 'super_admin') and new.role is distinct from old.role then
      raise exception 'Only a Super Admin can modify Super Admin role assignments.';
    end if;
  end if;

  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_fields on public.profiles;
create trigger trg_protect_profile_fields
  before update on public.profiles
  for each row execute function public.protect_profile_privileged_fields();

-- ---------------------------------------------------------------------------
-- 5. Server-Side RPCs: Progress Summary, Eligibility Engine & Admin Helpers
-- ---------------------------------------------------------------------------
create or replace function public.compute_tier_for_profile(p_profile public.profiles, p_rules jsonb)
returns integer
language plpgsql
immutable
set search_path = ''
as $$
declare
  v_tier jsonb;
  v_tier_num integer;
  v_age_days integer;
  v_best integer := 0;
  v_ok boolean;
begin
  v_age_days := greatest(0, floor(extract(epoch from (now() - p_profile.created_at)) / 86400)::integer);
  for v_tier in select * from jsonb_array_elements(coalesce(p_rules, '[]'::jsonb)) loop
    v_tier_num := coalesce((v_tier ->> 'tier')::integer, 0);
    if v_tier_num between 1 and 3 then
      v_ok := true;
      if v_age_days < coalesce((v_tier ->> 'minAccountAgeDays')::integer, 0) then v_ok := false; end if;
      if p_profile.level < coalesce((v_tier ->> 'minLevel')::integer, 1) then v_ok := false; end if;
      if p_profile.xp < coalesce((v_tier ->> 'minXp')::integer, 0) then v_ok := false; end if;
      if p_profile.habits_completed < coalesce((v_tier ->> 'minHabitsCompleted')::integer, 0) then v_ok := false; end if;
      if p_profile.goals_completed < coalesce((v_tier ->> 'minGoalsCompleted')::integer, 0) then v_ok := false; end if;
      if p_profile.activity_days < coalesce((v_tier ->> 'minActivityDays')::integer, 0) then v_ok := false; end if;
      if coalesce((v_tier ->> 'requireOnboarding')::boolean, false) and not p_profile.onboarding_completed then v_ok := false; end if;
      if coalesce((v_tier ->> 'requireVerifiedEmail')::boolean, false) and not p_profile.email_verified then v_ok := false; end if;
      if v_ok and v_tier_num > v_best then
        v_best := v_tier_num;
      end if;
    end if;
  end loop;
  return v_best;
end;
$$;

create or replace function public.sync_my_progress_summary(
  p_xp integer,
  p_level integer,
  p_habits_completed integer,
  p_goals_completed integer,
  p_activity_days integer,
  p_onboarding_completed boolean
)
returns public.profiles
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_profile public.profiles;
  v_rules public.eligibility_rules;
  v_email_verified boolean;
  v_computed_tier integer;
  v_new_grandfathered integer;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  select email_confirmed_at is not null into v_email_verified
  from auth.users where id = v_uid;

  select * into v_rules from public.eligibility_rules where id = 'default';

  -- Monotonic / sanity-bounded progress update to prevent obvious client tampering
  update public.profiles
  set
    xp = greatest(xp, least(greatest(p_xp, 0), 5000000)),
    level = greatest(level, least(greatest(p_level, 1), 500)),
    habits_completed = greatest(habits_completed, least(greatest(p_habits_completed, 0), 100000)),
    goals_completed = greatest(goals_completed, least(greatest(p_goals_completed, 0), 10000)),
    activity_days = greatest(activity_days, least(greatest(p_activity_days, 0), 10000)),
    onboarding_completed = onboarding_completed or coalesce(p_onboarding_completed, false),
    email_verified = coalesce(v_email_verified, false),
    updated_at = now()
  where id = v_uid
  returning * into v_profile;

  v_computed_tier := public.compute_tier_for_profile(v_profile, v_rules.tiers);
  if coalesce(v_rules.grandfather_existing_users, true) then
    v_new_grandfathered := greatest(v_profile.eligibility_grandfathered_tier, v_profile.eligibility_tier, v_computed_tier);
  else
    v_new_grandfathered := 0;
  end if;

  update public.profiles
  set
    eligibility_tier = v_computed_tier,
    eligibility_grandfathered_tier = v_new_grandfathered,
    eligibility_updated_at = now()
  where id = v_uid
  returning * into v_profile;

  return v_profile;
end;
$$;

grant execute on function public.sync_my_progress_summary(integer, integer, integer, integer, integer, boolean) to authenticated;

create or replace function public.log_admin_action(
  p_action text,
  p_target_type text,
  p_target_id text,
  p_details jsonb default '{}'::jsonb
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_staff() then
    raise exception 'Staff privileges required';
  end if;
  insert into public.admin_audit_logs (actor_id, actor_role, action, target_type, target_id, details)
  values (auth.uid(), public.current_user_role(), p_action, p_target_type, p_target_id, coalesce(p_details, '{}'::jsonb));
end;
$$;

grant execute on function public.log_admin_action(text, text, text, jsonb) to authenticated;

-- Admin overview KPIs (counts only — zero private notes or journal entries exposed)
create or replace function public.get_admin_dashboard_stats()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_staff() then
    raise exception 'Staff privileges required';
  end if;

  return jsonb_build_object(
    'total_users', (select count(*) from public.profiles),
    'active_users_7d', (select count(*) from public.profiles where updated_at >= now() - interval '7 days'),
    'new_users_7d', (select count(*) from public.profiles where created_at >= now() - interval '7 days'),
    'suspended_users', (select count(*) from public.profiles where account_status = 'suspended'),
    'published_articles', (select count(*) from public.aetheria_articles where status = 'published'),
    'draft_articles', (select count(*) from public.aetheria_articles where status in ('draft', 'scheduled')),
    'pending_reports', (select count(*) from public.moderation_reports where status = 'pending'),
    'tier_0', (select count(*) from public.profiles where greatest(eligibility_tier, eligibility_grandfathered_tier) = 0),
    'tier_1', (select count(*) from public.profiles where greatest(eligibility_tier, eligibility_grandfathered_tier) = 1),
    'tier_2', (select count(*) from public.profiles where greatest(eligibility_tier, eligibility_grandfathered_tier) = 2),
    'tier_3', (select count(*) from public.profiles where greatest(eligibility_tier, eligibility_grandfathered_tier) = 3),
    'enabled_flags', (select count(*) from public.feature_flags where enabled = true),
    'total_flags', (select count(*) from public.feature_flags)
  );
end;
$$;

grant execute on function public.get_admin_dashboard_stats() to authenticated;

-- ---------------------------------------------------------------------------
-- 6. Row Level Security (RLS)
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.user_snapshots enable row level security;
alter table public.sync_events enable row level security;
alter table public.eligibility_rules enable row level security;
alter table public.feature_flags enable row level security;
alter table public.aetheria_categories enable row level security;
alter table public.aetheria_articles enable row level security;
alter table public.article_reads enable row level security;
alter table public.moderation_reports enable row level security;
alter table public.admin_audit_logs enable row level security;

-- profiles: owner reads/updates safe fields; staff reads all summaries; admins update status/role (trigger guards super_admin)
drop policy if exists profiles_select_own_or_staff on public.profiles;
create policy profiles_select_own_or_staff on public.profiles
  for select to authenticated
  using (auth.uid() = id or public.is_staff());

drop policy if exists profiles_insert_own on public.profiles;
create policy profiles_insert_own on public.profiles
  for insert to authenticated
  with check (auth.uid() = id and role = 'user' and account_status = 'active');

drop policy if exists profiles_update_own_or_admin on public.profiles;
create policy profiles_update_own_or_admin on public.profiles
  for update to authenticated
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

-- user_snapshots: STRICT OWNER-ONLY (even admins cannot view personal data / journals)
drop policy if exists snapshots_owner_all on public.user_snapshots;
create policy snapshots_owner_all on public.user_snapshots
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- sync_events: owner only
drop policy if exists sync_events_owner_select on public.sync_events;
create policy sync_events_owner_select on public.sync_events
  for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists sync_events_owner_insert on public.sync_events;
create policy sync_events_owner_insert on public.sync_events
  for insert to authenticated
  with check (auth.uid() = user_id);

-- eligibility_rules: public read; admin write
drop policy if exists eligibility_rules_read on public.eligibility_rules;
create policy eligibility_rules_read on public.eligibility_rules
  for select to anon, authenticated
  using (true);

drop policy if exists eligibility_rules_admin_update on public.eligibility_rules;
create policy eligibility_rules_admin_update on public.eligibility_rules
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- feature_flags: public read; admin write
drop policy if exists feature_flags_read on public.feature_flags;
create policy feature_flags_read on public.feature_flags
  for select to anon, authenticated
  using (true);

drop policy if exists feature_flags_admin_write on public.feature_flags;
create policy feature_flags_admin_write on public.feature_flags
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- aetheria_categories: public read; admin write
drop policy if exists aetheria_categories_read on public.aetheria_categories;
create policy aetheria_categories_read on public.aetheria_categories
  for select to anon, authenticated
  using (is_active = true or public.is_staff());

drop policy if exists aetheria_categories_admin_write on public.aetheria_categories;
create policy aetheria_categories_admin_write on public.aetheria_categories
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- aetheria_articles: NEVER expose unpublished content; enforce min_tier server-side!
drop policy if exists aetheria_articles_read_eligible on public.aetheria_articles;
create policy aetheria_articles_read_eligible on public.aetheria_articles
  for select to anon, authenticated
  using (
    public.is_staff()
    or (
      status = 'published'
      and (published_at is null or published_at <= now())
      and min_tier <= case when auth.uid() is null then 0 else public.current_user_eligibility_tier() end
    )
  );

drop policy if exists aetheria_articles_admin_write on public.aetheria_articles;
create policy aetheria_articles_admin_write on public.aetheria_articles
  for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- article_reads: owner only
drop policy if exists article_reads_owner_all on public.article_reads;
create policy article_reads_owner_all on public.article_reads
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- moderation_reports: reporter reads/creates own; staff reads & updates
drop policy if exists moderation_reports_insert_own on public.moderation_reports;
create policy moderation_reports_insert_own on public.moderation_reports
  for insert to authenticated
  with check (auth.uid() = reporter_id);

drop policy if exists moderation_reports_select on public.moderation_reports;
create policy moderation_reports_select on public.moderation_reports
  for select to authenticated
  using (auth.uid() = reporter_id or public.is_staff());

drop policy if exists moderation_reports_staff_update on public.moderation_reports;
create policy moderation_reports_staff_update on public.moderation_reports
  for update to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- admin_audit_logs: append-only, staff read only (no UPDATE/DELETE)
drop policy if exists admin_audit_logs_staff_select on public.admin_audit_logs;
create policy admin_audit_logs_staff_select on public.admin_audit_logs
  for select to authenticated
  using (public.is_admin());

-- ---------------------------------------------------------------------------
-- 7. Seed Defaults (Idempotent)
-- ---------------------------------------------------------------------------
insert into public.aetheria_categories (slug, label, description, sort_order) values
  ('world-news', 'World News', 'Major events shaping the realm of Aetheria.', 1),
  ('kingdom-news', 'Kingdom News', 'Decrees and dispatches from the five sovereign kingdoms.', 2),
  ('academy-updates', 'Academy Updates', 'Studies, disciplines, and mastery notes.', 3),
  ('guild-announcements', 'Guild Announcements', 'Challenges and initiatives for consistent members.', 4),
  ('special-events', 'Special Events', 'Seasonal milestones and limited-time chronicles.', 5),
  ('lore-discoveries', 'Lore & Discoveries', 'Recovered scrolls and deeper history.', 6),
  ('system-announcements', 'System Announcements', 'Official OYL platform notices and updates.', 7)
on conflict (slug) do nothing;

insert into public.eligibility_rules (id, grandfather_existing_users, policy_note, tiers) values (
  'default',
  true,
  'Members who already unlocked a tier keep access if thresholds rise in the future.',
  '[
    {
      "tier": 1,
      "name": "Initiate",
      "description": "Unlocks introductory Aetheria world news and system announcements.",
      "minAccountAgeDays": 0,
      "minLevel": 1,
      "minXp": 50,
      "minHabitsCompleted": 1,
      "minGoalsCompleted": 0,
      "minActivityDays": 1,
      "requireOnboarding": true,
      "requireVerifiedEmail": false
    },
    {
      "tier": 2,
      "name": "Member",
      "description": "Unlocks kingdom updates, guild announcements, and seasonal events.",
      "minAccountAgeDays": 3,
      "minLevel": 3,
      "minXp": 300,
      "minHabitsCompleted": 7,
      "minGoalsCompleted": 1,
      "minActivityDays": 3,
      "requireOnboarding": true,
      "requireVerifiedEmail": false
    },
    {
      "tier": 3,
      "name": "Established Member",
      "description": "Unlocks sealed lore discoveries and special council chronicles.",
      "minAccountAgeDays": 7,
      "minLevel": 5,
      "minXp": 1000,
      "minHabitsCompleted": 21,
      "minGoalsCompleted": 2,
      "minActivityDays": 7,
      "requireOnboarding": true,
      "requireVerifiedEmail": true
    }
  ]'::jsonb
) on conflict (id) do nothing;

insert into public.feature_flags (key, label, description, enabled, min_role, min_eligibility_tier) values
  ('auth', 'Authentication', 'Allow account registration, login, and password recovery.', true, 'user', 0),
  ('cloud_sync', 'Cloud Synchronization', 'Enable optional encrypted cloud backup and cross-device sync.', true, 'user', 0),
  ('aetheria_news', 'Aetheria News Hub', 'Show the evolving Aetheria News & Announcements hub.', true, 'user', 0),
  ('announcements', 'System Announcements', 'Show pinned platform announcements in Home and Aetheria.', true, 'user', 0),
  ('ai_mentor', 'AI Mentor', 'Enable optional AI coaching suggestions (requires server API key).', true, 'user', 0),
  ('special_events', 'Special Events', 'Show seasonal Aetheria events and bonus quests.', true, 'user', 1),
  ('experimental', 'Experimental Features', 'Enable preview features for early testers and staff.', false, 'admin', 0),
  ('maintenance_mode', 'Maintenance Mode', 'Temporarily pause online services while offline OYL keeps working.', false, 'user', 0)
on conflict (key) do nothing;

insert into public.aetheria_articles (
  title, slug, summary, body, cover_image_url, category_slug, attribution, min_tier, is_featured, is_pinned, is_announcement, status, published_at
) values (
  'Welcome to Aetheria — The World Beyond Your Journey',
  'welcome-to-aetheria-chronicle',
  'The gates of Greywatch March are open. Discover how your daily real-life consistency shapes the world of Aetheria.',
  'Across the five sovereign kingdoms, the Watchfires burn brightest when travelers honor their real-world commitments.\n\nEvery habit completed, every focused study block, and every milestone reached raises your standing inside OYL. As your consistency grows, higher tiers of the Aetheria Chronicle unlock—bringing kingdom dispatches, academy discoveries, and seasonal events.\n\nNew to the journey? Start small: complete one habit today, check off a priority in your planner, and return to claim your place as an Initiate.',
  '/src/assets/images/oyl_greywatch_banner.jpg',
  'world-news',
  'Aetheria Chronicle',
  0,
  true,
  true,
  true,
  'published',
  now()
) on conflict (slug) do nothing;
