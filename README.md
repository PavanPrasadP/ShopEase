# ShopEase

ShopEase is a modern React and Supabase e-commerce platform.

## Phase 1 foundation

- React 18 and Vite
- React Router DOM route structure
- Supabase JavaScript client
- Shared UI components
- Authentication and cart contexts
- Protected customer and administrator routes
- Separate storefront and admin layouts
- Responsive design tokens and global CSS
- Vercel SPA routing configuration
- Product catalogue and product detail pages
- Supabase product/category API integration
- URL-backed catalogue filters and sorting

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Add these values to `.env`:

```text
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Never commit `.env` or use a Supabase `service_role` key in the frontend.

## Commands

```bash
npm run dev
npm run build
npm run lint
npm run preview
npm run seed:products
```

## Supabase setup

Run migrations in this order in the Supabase SQL Editor:

1. `supabase/migrations/20261220_phase2_profiles.sql`
2. `supabase/migrations/20261220_phase3_catalogue.sql`
3. `supabase/migrations/20261220_phase4_5_transactions.sql`
4. `supabase/migrations/20261220_phase6_storage.sql`
5. `supabase/migrations/20261221_phase7_gaming_category.sql`

If checkout reports that `place_order` cannot be found in the schema cache, first make sure migration 3 has been applied. For an existing project, refresh the PostgREST schema cache in the Supabase SQL Editor:

```sql
notify pgrst, 'reload schema';
```

Create an admin account by registering a user, then set that user's profile role to `admin`:

```sql
update public.profiles
set role = 'admin'
where id = 'USER_UUID';
```

Configure Supabase Authentication redirect URLs for local and production domains. In Vercel, set only:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY
```

## Fictional demo catalogue

The storefront reads active products from Supabase. To add 24 fictional demonstration products across Electronics, Fashion, Home & Kitchen, Gaming, Books, and Beauty, run the seed script from a trusted local machine:

```powershell
$env:SUPABASE_URL="https://your-project.supabase.co"
$env:SUPABASE_SERVICE_ROLE_KEY="your-server-only-service-role-key"
npm run seed:products
Remove-Item Env:SUPABASE_SERVICE_ROLE_KEY
```

The script reuses matching categories, creates only missing categories in the existing `categories` table, and inserts into the existing `products` table. Duplicate SKUs are ignored; existing product rows are never updated or deleted. It uses public Unsplash image URLs and makes no external product-data request. These products and checkout flows are for demonstration only, not for real sales.

The service-role key is used only by this local Node.js script. Never place it in a `VITE_` variable, frontend code, or a committed file. Set it in the shell only when running the seed, then remove it as shown above.

For an existing database, run `supabase/migrations/20261221_phase7_gaming_category.sql` to replace the old Sports categories with Gaming and retire their old demo products before re-running the seed script.

To add six more Beauty and six more Books products using the existing `beauty` and `books` categories, run `supabase/seed_more.sql` in the Supabase SQL Editor. It looks up category IDs by slug and ignores duplicate SKUs, so it is safe to run again. Product photos use verified Unsplash image URLs.

## Demo payment

`Pay Online (Demo)` is a simulation only. It does not collect card details or process real payments.

## Deployment

```bash
npm run build
git init
git add .
git commit -m "Build ShopEase"
git remote add origin https://github.com/USER/REPOSITORY.git
git push -u origin main
```

Import the repository in Vercel, add the two Vite environment variables, and deploy. `vercel.json` provides SPA route rewrites.
