# DIGITORA – Phase 2 (Next.js + Supabase)

## Run locally
1. Run `digitora_phase1_schema.sql` in Supabase and create your admin user (see that file).
2. `cp .env.example .env.local` and fill in your Supabase URL + anon key.
3. `npm install && npm run dev`  -> http://localhost:3000 and /admin

## Deploy (Vercel)
Push to GitHub, import in Vercel, add the three env vars, deploy, then connect your domain.
In Supabase: Authentication > URL Configuration, set Site URL to your domain.

## Included
Home (CMS-driven), /contact (saves to DB), /admin/login, protected /admin dashboard,
role check (admin only), middleware route protection, robots.txt, sitemap.xml.

## Next phases
Service/blog detail pages, admin CRUD modules, media uploads, SEO and settings editors.
