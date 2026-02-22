# Food Delivery SaaS Platform

Production-ready foundation with React + Vite + TypeScript, TailwindCSS, Zustand, i18next (AR/EN), and Supabase backend architecture.

## Included
- Feature-based frontend modules, lazy-loaded routes, `Suspense`, `ErrorBoundary`, toast system.
- Supabase client setup with strict env validation.
- SQL migration with core tables, FK constraints, triggers, indexes, and strict RLS.
- Role-based route guards (`admin`, `staff`, `user`).
- Realtime order + notification subscription hooks.
- Payment abstraction (`cash_on_delivery` + Stripe placeholder).
- Storage image upload utility.
- Legal static pages with Arabic content.

## Setup
```bash
npm install
npm run build
npm run dev
```

## Environment
Use `.env.development` and `.env.production` with:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_AUTH_REDIRECT_URL`
