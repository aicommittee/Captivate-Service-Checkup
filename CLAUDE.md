# Captivate Tune-Up -- Project Guide

## What This Is
A web app for **Captivate, Inc.** ("Elevated Home Technology") that replaces a manual service reporting workflow. Technicians walk through a client's home, fill out a checklist on their phone, and the app generates a polished branded deliverable report.

## Project Location
`/Users/benray/Desktop/Guild Claude Code Training/captivate-tuneup/`

---

## Tech Stack
- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4 (inline theme in globals.css)
- **Database**: Supabase (PostgreSQL) -- not yet connected
- **Auth**: Supabase Auth (email/password) -- not yet connected
- **Storage**: Supabase Storage for photos -- not yet connected
- **Deployment**: Vercel + GitHub -- not yet set up
- **Font**: Inter (Google Fonts), fallback for Basier Square Semibold

## Brand Colors (Tailwind tokens)
| Token | Hex | Use |
|-------|-----|-----|
| `navy` | #001E61 | Primary, headers, buttons |
| `gold` | #F6D44D | Accent, caution status |
| `cap-green` | #80BC00 | Pass status |
| `cap-red` | #E02826 | Fail status |

Brand gradient: radial yellow->red->blue via `.captivate-gradient` class.
Full brand reference: `docs/BRAND_REFERENCE.md`

---

## Current File Structure
```
src/
  proxy.ts                  Auth proxy (Next.js 16 convention, replaces middleware.ts)
  app/
    layout.tsx              Root layout (Inter font, metadata)
    globals.css             Tailwind theme, brand colors, print CSS
    page.tsx                Dashboard (list of tune-ups)
    tuneup/
      new/page.tsx          Technician checklist form
      [id]/report/page.tsx  Client-facing deliverable report
  components/
    AppShell.tsx            Responsive shell (top nav, bottom nav, footer)
    StatusBadge.tsx         StatusBadge + StatusDot components
    CaptivateGradient.tsx   Brand gradient circle + logo component
  lib/
    mock-data.ts            All TypeScript types + mock data
    checklist-template.ts   Default checklist sections/items for new tune-ups
    supabase/
      server.ts             Server-side Supabase client (cookies)
      client.ts             Browser-side Supabase client
      middleware.ts          Auth session refresh helper (used by proxy.ts)
    types/
      database.ts           TypeScript types matching Supabase schema
    actions/                (empty, ready for Server Actions)
    queries/                (empty, ready for query functions)
supabase/
  migrations/
    001_initial_schema.sql  Full DB schema (tables, triggers, RLS)
    002_storage.sql         Storage bucket + policies
docs/
  BRAND_REFERENCE.md        Extracted brand guide details
```

### Next.js 16 Note
Next.js 16 renamed `middleware.ts` to `proxy.ts` and the exported function from `middleware` to `proxy`. Our auth interception lives in `src/proxy.ts`.

## Key Types (defined in `src/lib/mock-data.ts`)
- `CheckStatus`: "yes" | "no" | "na"
- `SystemStatus`: "pass" | "caution" | "fail"
- `Priority`: "urgent" | "30-days" | "90-days"
- `ChecklistItem`, `APLocation`, `ChecklistSection`
- `SystemFinding`, `ServiceEstimate`, `TuneUpReport`

---

## Build Status

### COMPLETED
- [x] Brand asset review (PDFs, logo, brand guide)
- [x] `BRAND_REFERENCE.md` created
- [x] Tailwind theme with all brand colors
- [x] Dashboard page (stats cards, responsive table/cards)
- [x] New Tune-Up checklist form (accordion, tri-toggle, AP locations)
- [x] Report page (branded header, findings, services, tech notes, print CSS)
- [x] AppShell with responsive navigation
- [x] Mock data layer with full TypeScript interfaces
- [x] Backend architecture plan approved

### IN PROGRESS
- [ ] Phase 0: Foundation -- Supabase setup, client libs, types, GitHub/Vercel

### UPCOMING
- [ ] Phase 1: Auth -- login page, middleware, user menu
- [ ] Phase 2: Dashboard connected to Supabase
- [ ] Phase 3: New Tune-Up form saving to Supabase
- [ ] Phase 4: Report page reading from Supabase
- [ ] Phase 5: Photo uploads (Supabase Storage)
- [ ] Phase 6: Admin user management page
- [ ] Phase 7: Cleanup -- remove mock data

---

## Backend Architecture (approved plan)

### Database Tables
| Table | Purpose |
|-------|---------|
| `profiles` | User accounts (extends auth.users), roles: admin/manager/technician |
| `tuneups` | Core tune-up records with auto-generated display_id (TU-YYYY-NNNN) |
| `checklist_sections` | Sections within a tune-up (network, AV, control, etc.) |
| `checklist_items` | Individual yes/no/na line items within sections |
| `ap_locations` | Network AP location data (network section only) |
| `findings` | System findings for the report (pass/caution/fail) |
| `service_estimates` | Recommended services with cost and priority |
| `photos` | Photo attachments linked to items or findings |

### RLS Rules
- **Admin/Manager**: Full access to all data
- **Technician**: Read/write only their own tune-ups
- Child tables inherit access through parent tuneup

### API Pattern
- **Server Components** for data fetching (dashboard, report)
- **Server Actions** in `src/lib/actions/` for mutations
- **Browser client** only for photo upload progress
- Two Supabase clients: `server.ts` (cookies) + `client.ts` (browser)

### Environment Variables Needed
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=     # server-only, never expose to client
```

---

## Coding Guidelines

### General
- Mobile-first responsive design (sm: breakpoint for desktop)
- Use existing Tailwind brand tokens (`bg-navy`, `text-cap-green`, etc.)
- Keep the `.captivate-gradient` class for brand gradient elements
- Print CSS: use `no-print` class to hide UI elements when printing
- All pages wrap in `<AppShell>` for consistent navigation

### Supabase (when connected)
- Server-side queries in Server Components -- no "use client" needed for read-only pages
- Mutations via Server Actions in `src/lib/actions/`
- Always use parameterized queries (Supabase client handles this)
- Never expose `SUPABASE_SERVICE_ROLE_KEY` to client code
- Use signed URLs for photo access (private bucket)

### File Organization
- Pages: `src/app/` (App Router file-based routing)
- Shared components: `src/components/`
- Supabase clients: `src/lib/supabase/`
- DB types: `src/lib/types/database.ts`
- Server Actions: `src/lib/actions/`
- Query functions: `src/lib/queries/`
- Checklist template: `src/lib/checklist-template.ts`

### Testing & Verification
- Run `npm run build` after major changes to catch TypeScript errors
- Test all 3 pages after any data layer changes
- Test both mobile (390px) and desktop (1280px) viewports
- Verify print output on the report page
- Test auth with all 3 roles when RLS is active
