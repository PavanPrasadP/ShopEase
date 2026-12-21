# ShopEase Development Context

## Architecture

- React 18 + Vite frontend
- React Router DOM
- Supabase Authentication, PostgreSQL, Storage and RPC
- Plain CSS with design tokens
- Recharts for administrator analytics

## Security

Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` belong in frontend environment files. Row Level Security is enforced in Supabase and must not be replaced by frontend role checks.

## Database migrations

Execute all migrations in numeric creation order. Existing database structures must be preserved.

## Storage

The public `product-images` bucket holds product imagery and profile avatars. Product image writes are administrator-only. Avatars are restricted to the authenticated user's own avatars folder.

## Development

```bash
npm install
npm run dev
npm run build
npm run lint
```
