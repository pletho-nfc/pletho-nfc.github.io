-- À coller dans Supabase > SQL Editor > Run
create table pages (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null unique default auth.uid() references auth.users(id) on delete cascade,
  slug text unique not null check (slug ~ '^[a-z0-9-]{2,60}$'),
  name text not null,
  bio text default '',
  avatar_mode text default 'initials' check (avatar_mode in ('logo','photo','initials')),
  avatar_url text,
  initials text default '',
  theme jsonb not null default '{}',
  links jsonb not null default '[]',
  qr jsonb not null default '{}',
  created_at timestamptz default now()
);
alter table pages enable row level security;
create policy pages_lecture on pages for select using (true);
create policy pages_creation on pages for insert to authenticated with check (owner = auth.uid());
create policy pages_modif on pages for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());
create policy pages_suppr on pages for delete to authenticated using (owner = auth.uid());

insert into storage.buckets (id, name, public) values ('visuels', 'visuels', true) on conflict do nothing;
create policy visuels_lecture on storage.objects for select using (bucket_id = 'visuels');
create policy visuels_ecriture on storage.objects for all to authenticated
  using (bucket_id = 'visuels' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'visuels' and (storage.foldername(name))[1] = auth.uid()::text);
