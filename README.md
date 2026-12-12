# NurturedbyNexus — Mobile-First Floral Boutique & Admin Studio

A production-quality, mobile-first flower boutique e-commerce website built for **NurturedbyNexus** using React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Supabase.

## Features

- **Customer Storefront (`/`)**:
  - Editorial floral design using NurturedbyNexus's blush pink (`#F8E8EC`), dusty rose (`#D99AA7`), cream (`#FFFDF8`), sage green (`#A8B5A0`), deep forest green (`#34483B`), and warm beige (`#EDE2D5`) palette.
  - Real bouquet & lifestyle photography extracted from the uploaded collection, plus an in-page Official Pricelist viewer.
  - Category filtering (`All Flowers`, `Any Colour Roses`, `Red & White Roses`, `Add-Ons`).
  - Frictionless **WhatsApp Ordering** (`+27 75 365 1416`) for individual bouquets or a multi-item **Flower Basket** that generates one combined prefilled WhatsApp message with quantities and ZAR subtotal.
  - Masonry **Gallery & Lightbox** with keyboard (`Esc`, `←`, `→`) and touch navigation.
  - Tasteful scroll, hover, and floating petal animations respecting `prefers-reduced-motion`.
- **Secure Admin Dashboard (`/admin`)**:
  - Protected by **Supabase Authentication** + `admin_users` authorization table & Row Level Security (RLS).
  - **Product Management**: Add, edit, delete, feature, or hide products with image upload to Supabase Storage (`floral-media`).
  - **Price Management**: Inline ZAR price & name editor.
  - **Gallery Management**: Upload, caption, reorder (`display_order`), toggle visibility, and delete gallery photos.
  - **Website Content**: Edit hero heading/description, about story, WhatsApp number, and footer copy live.

## Extracted Pricelist Reference

- **Any Colour Roses**: 20 Stems (`R450`), 40 Stems (`R550`), 60 Stems (`R650`), 80 Stems (`R750`)
- **Red / White Roses**: 20 Stems (`R650`), 40 Stems (`R800`), 60 Stems (`R1,050`), 80 Stems (`R1,400`)
- **Gyp (Gypsophila)**: `R200`

---

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
   > Without Supabase credentials, the storefront runs seamlessly using the seeded NurturedbyNexus catalogue and photos. Connecting Supabase unlocks live database persistence, image uploads, and `/admin` login.

---

## Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and run the entire [`supabase/schema.sql`](supabase/schema.sql) script. This creates:
   - Tables: `products`, `gallery_images`, `website_settings`, `admin_users`
   - Row Level Security (RLS) policies (public read for active items, admin-only writes)
   - Storage bucket: `floral-media` (public read, admin-only upload/delete)
   - Initial NurturedbyNexus products, gallery items, and settings
3. **Create an Admin Account**:
   - In Supabase Dashboard → **Authentication** → **Users**, click **Add user** (email + password).
   - Copy the new user's **UUID** and run:
     ```sql
     insert into public.admin_users (user_id, email)
     values ('YOUR_USER_UUID_HERE', 'admin@nurturedbynexus.co.za');
     ```
4. Add your project URL and **anon public key** (never the `service_role` key!) to `.env`:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   VITE_WHATSAPP_NUMBER=27753651416
   ```

---

## Deploying to Vercel (Free Tier)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [vercel.com](https://vercel.com) (Vite preset is auto-detected).
3. Add the environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_WHATSAPP_NUMBER`) in **Project Settings → Environment Variables**.
4. Deploy! `vercel.json` is included so `/admin` and client-side routes work on direct page refresh.
