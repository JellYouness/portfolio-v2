-- Portfolio content managed from /admin. Applied to Neon project "portfolio-v2".

create table if not exists projects (
  id serial primary key,
  section text not null default 'more' check (section in ('featured', 'more')),
  position int not null default 0,
  visible boolean not null default true,
  name text not null,
  kind text not null default '',
  year text not null default '',
  image text not null default '',      -- /images/... path or /api/img/<id>
  need text not null default '',
  built text not null default '',
  stack text[] not null default '{}',
  href text,
  label text not null default '',
  note text not null default '',       -- handwritten badge on featured screenshots
  credit text,
  accent text not null default '#0284c7',
  accent_ink text not null default '#0369a1',
  accent_ink_dark text not null default '#38bdf8',
  kind_fr text not null default '',     -- French text for /fr; empty falls back to English
  need_fr text not null default '',
  built_fr text not null default '',
  note_fr text not null default ''
);

-- Added for the French site (2026-12-07):
-- alter table projects add column if not exists kind_fr text not null default '', add column if not exists need_fr text not null default '',
--   add column if not exists built_fr text not null default '', add column if not exists note_fr text not null default '';

create table if not exists skills (
  id serial primary key,
  group_name text not null,
  position int not null default 0,
  visible boolean not null default true,
  name text not null,
  icon text not null default '',       -- simple-icons slug (e.g. "react") or "lucide:Webhook"
  hex text,                            -- colour for lucide icons
  projects text[] not null default '{}',
  roles text[] not null default '{}'
);

create table if not exists content (
  key text primary key,
  data jsonb not null
);

create table if not exists images (
  id serial primary key,
  mime text not null,
  data bytea not null,
  created_at timestamptz not null default now()
);
