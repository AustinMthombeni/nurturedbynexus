-- NurturedbyNexus Floral Boutique — Supabase Database & Storage Schema
-- Run this in your Supabase SQL Editor (https://app.supabase.com)

-- 1. Extensions
create extension if not exists "uuid-ossp";

-- 2. Admin Users table (links authenticated Supabase Auth users to admin access)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

-- Helper function to check if the current user is an authorized admin
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.admin_users where user_id = auth.uid()
  );
$$;

-- 3. Products Table
create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text not null default '',
  price numeric(10,2) not null check (price >= 0),
  category text not null default 'Any Colour Roses',
  stem_count text,
  image_url text not null,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Gallery Table
create table if not exists public.gallery_images (
  id uuid primary key default uuid_generate_v4(),
  image_url text not null,
  caption text not null default '',
  category text not null default 'Bouquets',
  display_order integer not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default now()
);

-- 5. Website Settings Table (single-row configuration)
create table if not exists public.website_settings (
  id text primary key default 'default',
  business_name text not null default 'NurturedbyNexus',
  hero_badge text not null default 'Made with love',
  hero_heading text not null default 'Flowers That Make Every Moment Beautiful.',
  hero_description text not null default 'Thoughtfully arranged flowers for every occasion. Because some feelings are better expressed with flowers.',
  about_heading text not null default 'More Than Flowers, It''s a Feeling.',
  about_description text not null default 'Every bouquet tells a story. We believe flowers have the power to brighten someone''s day, celebrate life''s special moments and express the feelings words sometimes cannot.',
  contact_number text not null default '27753651416',
  contact_intro text not null default 'Have a custom bouquet in mind or planning a special celebration? Reach out to us directly on WhatsApp and let us craft something unforgettable.',
  footer_text text not null default 'Handcrafted luxury rose bouquets & bespoke floral gifting.',
  updated_at timestamptz not null default now()
);

-- 6. Row Level Security (RLS)
alter table public.admin_users enable row level security;
alter table public.products enable row level security;
alter table public.gallery_images enable row level security;
alter table public.website_settings enable row level security;

-- Admin Users policies
create policy "Admins can view admin_users"
  on public.admin_users for select
  using (auth.uid() = user_id);

-- Products policies
create policy "Public can view active products"
  on public.products for select
  using (is_active = true or public.is_admin());

create policy "Admins can insert products"
  on public.products for insert
  with check (public.is_admin());

create policy "Admins can update products"
  on public.products for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete products"
  on public.products for delete
  using (public.is_admin());

-- Gallery policies
create policy "Public can view visible gallery images"
  on public.gallery_images for select
  using (is_visible = true or public.is_admin());

create policy "Admins can insert gallery images"
  on public.gallery_images for insert
  with check (public.is_admin());

create policy "Admins can update gallery images"
  on public.gallery_images for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete gallery images"
  on public.gallery_images for delete
  using (public.is_admin());

-- Website Settings policies
create policy "Public can view website settings"
  on public.website_settings for select
  using (true);

create policy "Admins can update website settings"
  on public.website_settings for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can insert website settings"
  on public.website_settings for insert
  with check (public.is_admin());

-- 7. Storage Bucket for Floral Media
insert into storage.buckets (id, name, public)
values ('floral-media', 'floral-media', true)
on conflict (id) do nothing;

create policy "Public can read floral media"
  on storage.objects for select
  using (bucket_id = 'floral-media');

create policy "Admins can upload floral media"
  on storage.objects for insert
  with check (bucket_id = 'floral-media' and public.is_admin());

create policy "Admins can update floral media"
  on storage.objects for update
  using (bucket_id = 'floral-media' and public.is_admin());

create policy "Admins can delete floral media"
  on storage.objects for delete
  using (bucket_id = 'floral-media' and public.is_admin());

-- 8. Seed Initial Website Settings
insert into public.website_settings (id)
values ('default')
on conflict (id) do nothing;

-- 9. Seed Initial Products from Uploaded NurturedbyNexus Price List
insert into public.products (name, description, price, category, stem_count, image_url, is_featured, is_active)
values
  ('Any Colour Roses — 20 Stems', 'A romantic 20-stem rose bouquet in your choice of blush pink, pastel, mauve, or custom colour palette, delicately wrapped with ribbon.', 450, 'Any Colour Roses', '20 Stems', '/images/blush-ribbon-bouquet.jpg', true, true),
  ('Any Colour Roses — 40 Stems', 'A lush 40-stem rose arrangement in your preferred colour tone, finished with soft boutique wrapping for birthdays and thoughtful gifting.', 550, 'Any Colour Roses', '40 Stems', '/images/pastel-blush-bouquet.jpg', true, true),
  ('Any Colour Roses — 60 Stems', 'An abundant 60-stem bouquet of custom-coloured roses with delicate baby''s breath accents, styled for unforgettable celebrations.', 650, 'Any Colour Roses', '60 Stems', '/images/lifestyle-garden-bouquet.jpg', true, true),
  ('Any Colour Roses — 80 Stems', 'Our show-stopping 80-stem luxury rose bouquet in your chosen shade, crafted for milestone moments and grand romantic gestures.', 750, 'Any Colour Roses', '80 Stems', '/images/lifestyle-celebration-smile.jpg', false, true),
  ('Red / White Roses — 20 Stems', 'Classic 20-stem red or crisp white roses nestled in signature matte black & gold boutique wrapping with delicate gypsophila.', 650, 'Red & White Roses', '20 Stems', '/images/red-gold-bouquet.jpg', true, true),
  ('Red / White Roses — 40 Stems', 'A striking 40-stem bouquet of velvety red or pure white roses, framed with airy gypsophila and rose-gold trimmed wrap.', 800, 'Red & White Roses', '40 Stems', '/images/red-bronze-bouquet.jpg', true, true),
  ('Red / White Roses — 60 Stems', 'An opulent 60-stem arrangement of deep crimson or white roses with baby''s breath clouds, wrapped in luxury matte black.', 1050, 'Red & White Roses', '60 Stems', '/images/crimson-matte-bouquet.jpg', true, true),
  ('Red / White Roses — 80 Stems', 'Our grandest 80-stem red or white rose statement bouquet—timeless romance elevated to pure floral artistry.', 1400, 'Red & White Roses', '80 Stems', '/images/red-bronze-bouquet.jpg', false, true),
  ('Gypsophila (Gyp) Accent', 'Delicate, cloud-like baby''s breath (Gypsophila) to add extra softness, volume, and romantic texture to your rose bouquet.', 200, 'Add-Ons', 'Gyp Add-On', '/images/blush-ribbon-bouquet.jpg', false, true);

-- 10. Seed Initial Gallery Images
insert into public.gallery_images (image_url, caption, category, display_order, is_visible)
values
  ('/images/lifestyle-garden-bouquet.jpg', 'Sunlit garden stroll with our 60-stem mauve rose bouquet', 'Lifestyle', 1, true),
  ('/images/blush-ribbon-bouquet.jpg', 'Blush pink & cream roses wrapped with satin ribbon', 'Bouquets', 2, true),
  ('/images/crimson-matte-bouquet.jpg', 'Deep velvet crimson roses with gypsophila in matte black', 'Bouquets', 3, true),
  ('/images/lifestyle-celebration-smile.jpg', 'Birthday celebration with bespoke roses & vintage cake', 'Celebrations', 4, true),
  ('/images/red-gold-bouquet.jpg', 'Signature red roses in black & gold boutique wrap', 'Bouquets', 5, true),
  ('/images/pastel-blush-bouquet.jpg', 'Soft pastel blush roses framed by baby''s breath', 'Bouquets', 6, true),
  ('/images/lifestyle-tender-moment.jpg', 'A quiet moment admiring fresh roses', 'Lifestyle', 7, true),
  ('/images/red-bronze-bouquet.jpg', 'Vibrant red roses with rose-gold trimmed wrap', 'Bouquets', 8, true);
