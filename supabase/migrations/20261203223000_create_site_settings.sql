create table if not exists public.site_settings (
  id text primary key,
  enabled boolean not null default true,
  message text not null
);

alter table public.site_settings enable row level security;
