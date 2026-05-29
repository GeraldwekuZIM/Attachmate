# AttachMate

AttachMate is a polished MVP for students, recent graduates, and first-time job seekers who need one place to:

- find internship and attachment opportunities
- save and track applications
- build a stronger CV
- improve follow-through with reminders and practical guidance

The experience is designed around Zimbabwe first, with a structure that can expand into broader markets later.

## Stack

- Next.js 16 App Router
- TypeScript
- Tailwind CSS v4
- shadcn-style UI primitives
- Supabase-ready auth/database/storage utilities
- React Hook Form
- Zod

## Product Surfaces

- Landing page with positioning, product preview, testimonials, and CTAs
- Auth flows for sign up, login, and reset-password placeholder UX
- Onboarding flow for profile and recommendation personalization
- Dashboard with metrics, quick actions, recommendations, deadlines, and recent activity
- Internship finder with filters, saved state, and detail pages
- Saved internships page
- Application tracker with kanban board, list view, and manual add flow
- CV builder with templates, suggestions, live preview, and print-to-PDF flow
- Profile and settings pages
- Supabase schema and seed scaffolding

## Local Setup

1. Create a `.env.local` file from `.env.example`.
2. Add Supabase credentials if you want backend wiring immediately.
3. Start the app with your preferred workflow.

Current note:
This workspace was completed under a strict install constraint, so the app builds against the existing `node_modules` in this environment. If you want a fully reproducible fresh install, regenerate or restore `package-lock.json` first, then use your preferred clean install flow.

## Environment Variables

See `.env.example` for the required public variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Supabase Files

- Migration: `supabase/migrations/20260420_attachmate_init.sql`
- Seed data: `supabase/seed.sql`

The app runs in polished demo mode even without Supabase env vars. Once the env vars are provided, the auth/data utilities are ready for real backend wiring.

# Attachmate
