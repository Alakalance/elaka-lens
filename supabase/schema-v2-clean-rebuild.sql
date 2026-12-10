-- ============================================================================
-- Elaka Lens — Supabase schema v2: CLEAN REBUILD (one paste, one Run)
-- ----------------------------------------------------------------------------
-- Use this ONLY after the user approved dropping the old empty tables
-- (approved 2026-12-10 18:17 +06). It drops the conflicting old tables first,
-- then creates all 9 tables from the v1 schema, unchanged.
--
-- WHY v2 EXISTS: v1 failed with ERROR 42703 column "category" does not exist,
-- because old tables (local_info, businesses, comments, community_requests,
-- site_settings) already existed with different columns, and extra old tables
-- (news, ads, ai_drafts, profiles) were in the way. CREATE TABLE IF NOT
-- EXISTS silently keeps the old shape, so v1 could never fix them.
--
-- WHAT IS DROPPED (all verified EMPTY on 2026-12-10, 0 records, read-only
-- check in Table Editor — nothing of value is lost):
--   news, profiles (news.author_id FK -> profiles, so news goes first),
--   ads, ai_drafts, local_info, businesses, comments, community_requests,
--   site_settings, plus news_posts / staff_users / n8n_inbox / ad_proposals
--   if any were partially created.
-- The old site_settings row (1 row: name "ElakaLens" / "এলাকালেন্স",
-- tagline "আপনার এলাকার খবর, তথ্য ও দৃষ্টি") is NOT re-inserted here on
-- purpose: the app falls back to INITIAL_SITE_DATA.settings/ads when no
-- site_settings row exists, and those defaults carry the exact same
-- name and tagline. The first admin save will create the row.
--
-- HOW TO APPLY: Supabase Dashboard -> SQL Editor -> New query -> paste this
-- whole file -> Run. Then check Table Editor: 9 tables must exist.
-- ============================================================================

-- Step 1: drop the conflicting old tables (all empty, verified 2026-12-10).
drop table if exists public.news cascade;
drop table if exists public.profiles cascade;
drop table if exists public.ads cascade;
drop table if exists public.ai_drafts cascade;
drop table if exists public.local_info cascade;
drop table if exists public.businesses cascade;
drop table if exists public.comments cascade;
drop table if exists public.community_requests cascade;
drop table if exists public.site_settings cascade;
drop table if exists public.news_posts cascade;
drop table if exists public.staff_users cascade;
drop table if exists public.n8n_inbox cascade;
drop table if exists public.ad_proposals cascade;

-- Step 2: the v1 schema, unchanged, below.
-- ----------------------------------------------------------------------------

-- Shared updated_at trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- news_posts — one row per NewsPost (src/types.ts)
-- Nested fields (location, author, tags) are stored as jsonb.
-- ----------------------------------------------------------------------------
create table if not exists public.news_posts (
  id text primary key,
  slug text not null unique,
  title_bn text not null,
  title_en text,
  excerpt_bn text not null default '',
  excerpt_en text,
  body_bn text not null default '',
  body_en text,
  image text not null default '',
  image_alt_bn text,
  image_alt_en text,
  category text not null default 'স্থানীয় সংবাদ',
  tags jsonb not null default '[]'::jsonb,
  type text not null default 'news',
  location jsonb not null default '{"division": "Dhaka", "district": "Dhaka"}'::jsonb,
  author jsonb not null default '{"name_bn": "এলাকা লেন্স", "role": "reporter"}'::jsonb,
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  is_breaking boolean not null default false,
  is_featured boolean not null default false,
  is_sponsored boolean not null default false,
  is_sample boolean not null default false,
  source_name text not null default '',
  source_url text,
  views integer not null default 0,
  shares integer not null default 0,
  reading_time_min integer not null default 2,
  status text not null default 'draft'
    check (status in ('published', 'draft', 'review')),
  created_at timestamptz not null default now()
);
create index if not exists news_posts_status_idx on public.news_posts (status);
create index if not exists news_posts_category_idx on public.news_posts (category);
create index if not exists news_posts_published_at_idx on public.news_posts (published_at desc);
drop trigger if exists news_posts_set_updated_at on public.news_posts;
create trigger news_posts_set_updated_at
  before update on public.news_posts
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- local_info — one row per LocalInfoItem (notices, jobs, doctors, market, …)
-- ----------------------------------------------------------------------------
create table if not exists public.local_info (
  id text primary key,
  slug text not null unique,
  category text not null,
  title_bn text not null,
  title_en text not null default '',
  details_bn text not null default '',
  details_en text not null default '',
  location jsonb not null default '{"division": "Dhaka", "district": "Dhaka"}'::jsonb,
  contact_phone text,
  contact_email text,
  map_url text,
  timing_bn text,
  timing_en text,
  is_verified boolean not null default false,
  extra_data jsonb,
  last_updated timestamptz,
  views integer not null default 0,
  status text not null default 'draft'
    check (status in ('published', 'draft')),
  is_sample boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists local_info_category_idx on public.local_info (category);
create index if not exists local_info_status_idx on public.local_info (status);
drop trigger if exists local_info_set_updated_at on public.local_info;
create trigger local_info_set_updated_at
  before update on public.local_info
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- businesses — one row per BusinessListing
-- ----------------------------------------------------------------------------
create table if not exists public.businesses (
  id text primary key,
  name_bn text not null,
  name_en text not null default '',
  category_bn text not null default '',
  category_en text not null default '',
  phone text not null default '',
  address_bn text not null default '',
  address_en text not null default '',
  location jsonb not null default '{"division": "Dhaka", "district": "Dhaka", "upazila": ""}'::jsonb,
  map_url text not null default '',
  image_url text not null default '',
  description_bn text not null default '',
  description_en text not null default '',
  package_type text not null default 'free'
    check (package_type in ('free', 'featured', 'sponsored')),
  expiry_date text,
  payment_status text not null default 'free'
    check (payment_status in ('paid', 'pending', 'free')),
  is_homepage_featured boolean not null default false,
  is_featured_homepage boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists businesses_set_updated_at on public.businesses;
create trigger businesses_set_updated_at
  before update on public.businesses
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- comments — one row per CommentItem (moderated; only approved are public)
-- ----------------------------------------------------------------------------
create table if not exists public.comments (
  id text primary key,
  post_id text not null,
  author_name text not null,
  comment text not null,
  status text not null default 'pending'
    check (status in ('approved', 'pending', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists comments_post_id_idx on public.comments (post_id);
create index if not exists comments_status_idx on public.comments (status);
drop trigger if exists comments_set_updated_at on public.comments;
create trigger comments_set_updated_at
  before update on public.comments
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- staff_users — one row per StaffUser (admin roster, NOT the login system)
-- The password column exists only for shape compatibility. Do NOT store
-- plaintext passwords here; use Supabase Auth for real logins. The app
-- deliberately never writes passwords to this table.
-- ----------------------------------------------------------------------------
create table if not exists public.staff_users (
  id text primary key,
  name text not null,
  email text not null unique,
  password text,
  role text not null default 'Reporter',
  is_custom_role boolean not null default false,
  status text not null default 'active'
    check (status in ('active', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists staff_users_set_updated_at on public.staff_users;
create trigger staff_users_set_updated_at
  before update on public.staff_users
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- site_settings — SINGLE ROW (id = 'site') holding the whole SiteSettings
-- object plus the Adsterra/AdSense ads config, both as jsonb.
-- ----------------------------------------------------------------------------
create table if not exists public.site_settings (
  id text primary key check (id = 'site'),
  settings jsonb not null,
  ads jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- n8n_inbox — AI / automation import queue (DeepSeek / n8n JSON payloads)
-- Each row is one imported payload, kept as jsonb until an editor reviews it.
-- ----------------------------------------------------------------------------
create table if not exists public.n8n_inbox (
  id text primary key,
  payload jsonb not null,
  received_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists n8n_inbox_set_updated_at on public.n8n_inbox;
create trigger n8n_inbox_set_updated_at
  before update on public.n8n_inbox
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- ad_proposals — advertiser enquiries from the site
-- ----------------------------------------------------------------------------
create table if not exists public.ad_proposals (
  id text primary key,
  advertiser_name text not null,
  phone text not null,
  ad_type text not null,
  notes text,
  status text not null default 'pending'
    check (status in ('pending', 'contacted', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
drop trigger if exists ad_proposals_set_updated_at on public.ad_proposals;
create trigger ad_proposals_set_updated_at
  before update on public.ad_proposals
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- community_requests — blood / lost & found / rent / service requests
-- ----------------------------------------------------------------------------
create table if not exists public.community_requests (
  id text primary key,
  category text not null,
  title text not null,
  details text not null default '',
  applicant_name text not null,
  phone text not null,
  location jsonb not null default '{"division": "Dhaka", "district": "Dhaka"}'::jsonb,
  blood_group text,
  lost_found_type text,
  price_or_rent text,
  service_type text,
  promotion_budget text,
  image_url text,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists community_requests_status_idx on public.community_requests (status);
drop trigger if exists community_requests_set_updated_at on public.community_requests;
create trigger community_requests_set_updated_at
  before update on public.community_requests
  for each row execute function public.set_updated_at();

-- ============================================================================
-- Row Level Security
-- ----------------------------------------------------------------------------
-- MVP policies (PERMISSIVE — see the security warning at the top of this
-- file): anyone with the anon key can read published content and, for now,
-- write. Tighten the write policies with Supabase Auth before public launch.
-- ============================================================================
alter table public.news_posts enable row level security;
alter table public.local_info enable row level security;
alter table public.businesses enable row level security;
alter table public.comments enable row level security;
alter table public.staff_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.n8n_inbox enable row level security;
alter table public.ad_proposals enable row level security;
alter table public.community_requests enable row level security;

-- Public reads: published news / local info, all business listings,
-- approved comments, and the site settings + ads config.
create policy "public read published news" on public.news_posts
  for select using (status = 'published');
create policy "public read published local info" on public.local_info
  for select using (status = 'published');
create policy "public read businesses" on public.businesses
  for select using (true);
create policy "public read approved comments" on public.comments
  for select using (status = 'approved');
create policy "public read site settings" on public.site_settings
  for select using (true);

-- No public reads for the admin-only tables.
-- (No select policy = no access for anon on staff_users, n8n_inbox,
-- ad_proposals, community_requests.)

-- MVP admin writes (anon) — REPLACE with authenticated/admin-only policies
-- before public launch. See the security warning at the top of this file.
create policy "mvp anon write news" on public.news_posts
  for all using (true) with check (true);
create policy "mvp anon write local info" on public.local_info
  for all using (true) with check (true);
create policy "mvp anon write businesses" on public.businesses
  for all using (true) with check (true);
create policy "mvp anon write comments" on public.comments
  for all using (true) with check (true);
create policy "mvp anon write staff" on public.staff_users
  for all using (true) with check (true);
create policy "mvp anon write site settings" on public.site_settings
  for all using (true) with check (true);
create policy "mvp anon write n8n inbox" on public.n8n_inbox
  for all using (true) with check (true);
create policy "mvp anon write ad proposals" on public.ad_proposals
  for all using (true) with check (true);
create policy "mvp anon write community requests" on public.community_requests
  for all using (true) with check (true);

-- NOTE: the "for all" write policies above also grant SELECT to anon on
-- every table (a write policy covers select too). That is intentional for
-- the admin MVP — the admin panel needs to read drafts, staff and the
-- inbox — and is exactly what must be replaced with Supabase Auth
-- (authenticated + admin role) before the site goes public.
