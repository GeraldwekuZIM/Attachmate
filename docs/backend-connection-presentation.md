# AttachMate Backend Connection Plan

## Slide 1: Current State

- AttachMate is a polished Next.js App Router MVP with TypeScript, Tailwind, shadcn-style components, and Supabase utilities.
- Core product flows are complete in demo mode:
  - Auth screens
  - Onboarding
  - Dashboard
  - Internship finder
  - Saved internships
  - Application tracker
  - CV builder
  - Admin/CMS screens
- Runtime product data currently lives mostly in `AttachmateProvider` and browser `localStorage`.

## Slide 2: Existing Backend Assets

- Supabase client helpers already exist:
  - `src/lib/supabase/browser.ts`
  - `src/lib/supabase/server.ts`
  - `src/lib/supabase/env.ts`
  - `src/lib/supabase/types.ts`
- Environment variables are already defined in `.env.example`:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Database scaffolding exists:
  - `supabase/migrations/20260420_attachmate_init.sql`
  - `supabase/seed.sql`

## Slide 3: Current Data Flow

- Pages call `useAttachmate()`.
- `AttachmateProvider` initializes state from demo data.
- Mutations update React state and persist to `localStorage`.
- Auth forms attempt Supabase auth when env vars are configured, then fall back to demo mode on failure.
- This is demo-ready, but not yet a real multi-user backend.

## Slide 4: Backend Gaps To Close

- Replace local-only state with Supabase-backed reads and writes.
- Add authenticated route protection with server-side session checks.
- Create profile and preference records after signup/onboarding.
- Persist saved internships, tracked applications, CVs, and reminders per user.
- Add admin/CMS authorization for managing companies and internship listings.
- Align TypeScript domain models with database rows and join shapes.

## Slide 5: Recommended Backend Architecture

- Keep Supabase as the backend for MVP speed.
- Use server components or server actions for authenticated reads and writes where possible.
- Keep client components focused on interaction state, forms, optimistic UI, and drag/drop.
- Add a small data access layer:
  - `src/lib/data/internships.ts`
  - `src/lib/data/profile.ts`
  - `src/lib/data/applications.ts`
  - `src/lib/data/cv.ts`
  - `src/lib/data/admin.ts`
- Add mapping helpers between Supabase snake_case rows and app camelCase types.

## Slide 6: Phase 1 - Supabase Project Setup

- Create or select a Supabase project.
- Add local environment values to `.env.local`.
- Run the migration in Supabase SQL editor or via Supabase CLI.
- Run `supabase/seed.sql` for demo internship listings and companies.
- Enable email auth provider.
- Configure auth redirect URLs for local and deployed environments.

## Slide 7: Phase 2 - Authentication

- Wire login/signup/reset-password to Supabase without silent demo fallback in production.
- Add logout.
- Add session loading in the app shell.
- Protect `/dashboard`, `/internships`, `/saved`, `/tracker`, `/cv-builder`, `/profile`, `/settings`, and `/onboarding`.
- Redirect unauthenticated users to `/login`.
- Redirect authenticated users away from `/login` and `/signup`.

## Slide 8: Phase 3 - User Profile And Onboarding

- On signup, create a minimal `profiles` row for the authenticated user.
- On onboarding submit, upsert:
  - `profiles`
  - `user_preferences`
- Load profile data on server before rendering app pages.
- Keep strong empty/loading states for users without complete profile data.

## Slide 9: Phase 4 - Internship Finder And Saved Roles

- Read companies and internship listings from Supabase.
- Query published listings with company joins.
- Persist save/unsave actions in `saved_internships`.
- Use optimistic UI for save buttons.
- Keep seed data for demo readiness.
- Consider adding `status` and `updated_at` columns to `internship_listings` if admin draft/archive states must persist.

## Slide 10: Phase 5 - Application Tracker

- Persist manually added applications in `tracked_applications`.
- Persist "track internship" actions from internship detail cards.
- Update status changes through Supabase.
- Keep kanban drag/drop client-side, but write final status changes to the database.
- Add deadline and follow-up reminders through the `reminders` table.

## Slide 11: Phase 6 - CV Builder

- Store the active CV in `cvs.content` as JSON for the MVP.
- Use `completion_score` for dashboard metrics.
- Save template, title, content, and score on user action.
- Defer `cv_sections` unless collaborative or section-level versioning becomes necessary.
- Keep print-to-PDF client-side for the MVP.

## Slide 12: Phase 7 - Admin And CMS

- Add role-based authorization before exposing admin writes.
- Recommended MVP option:
  - Add `role` to `profiles`, with values like `student` and `admin`.
  - Add RLS policies for admin insert/update/delete on `companies` and `internship_listings`.
- Persist CMS operations:
  - Create/update company
  - Create/update internship
  - Publish/draft/archive internship
  - Duplicate internship
- Add `status` and `updated_at` fields to database schema to match current CMS UI.

## Slide 13: Schema Adjustments Recommended

- Add to `public.internship_listings`:
  - `status text not null default 'Published'`
  - `updated_at timestamptz not null default timezone('utc', now())`
- Add to `public.companies`:
  - `logo_letters text`
  - `updated_at timestamptz not null default timezone('utc', now())`
- Add to `public.profiles`:
  - `about text`
  - `role text not null default 'student'`
- Add update timestamp triggers for mutable tables.
- Regenerate Supabase TypeScript types after schema changes.

## Slide 14: Suggested Implementation Order

- First connect Supabase auth and route protection.
- Then migrate profile/onboarding because it anchors the logged-in user.
- Then migrate read-only internship listing data.
- Then add saved internships and tracker writes.
- Then connect CV persistence.
- Finally connect admin/CMS writes and authorization.

## Slide 15: Acceptance Criteria

- A new user can sign up, complete onboarding, and return later with profile data intact.
- Internship listings load from Supabase seed data.
- Saved internships persist per user across browsers.
- Tracked applications persist and status changes survive refresh.
- CV draft saves to Supabase and reloads correctly.
- Admin-only users can manage companies and internships.
- Demo seed data can be restored quickly for presentations.

## Slide 16: Risks And Mitigations

- Risk: Client-only provider becomes too large.
  - Mitigation: move persistence into focused data modules and server actions.
- Risk: RLS blocks legitimate writes.
  - Mitigation: write policy tests manually in Supabase SQL editor during setup.
- Risk: Admin access is under-secured.
  - Mitigation: add role checks before CMS writes are enabled.
- Risk: Type drift between database and app models.
  - Mitigation: regenerate database types and centralize row-to-domain mapping.

## Slide 17: Immediate Next Sprint

- Add schema patch migration for missing CMS/profile fields.
- Create data mappers for companies, internships, profile, applications, and CVs.
- Replace auth fallback behavior with environment-aware errors.
- Add protected route/session handling.
- Connect onboarding profile upsert.
- Connect internship listing reads from Supabase.

