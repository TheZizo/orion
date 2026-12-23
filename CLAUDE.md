# CLAUDE.md — Orion Website (`orionyouth.eu`)

This file provides Claude (Claude Code CLI, Desktop, IDE, or Web) with full project context, design rules, factual invariants, and verification standards for the **Orion Fiatalok Informális Csoportja** public website.

Read `AGENTS.md` as well for the repository's frontend design protocol and Next.js 16 notice.

---

## 1. Project Identity & Verified Facts

- **Organization**: Orion Fiatalok Informális Csoportja (`Orion Informal Group of Young People`), Debrecen, Hungary (`4027`, coordinates `47.53° N, 21.62° E`).
- **Site & Repo**: `https://www.orionyouth.eu` · `https://github.com/TheZizo/orion`
- **Primary Contact**: `zeid@orionyouth.eu`
- **Live Application Portal**: `https://coyotenetwork.eu/` (do **not** revert application URLs to legacy `portal.orionyouth.eu` mentioned in older docs).
- **Active Open Call — *The Financial Blueprint***:
  - **Dates**: 18–28 March 2027 (9 activity days + 2 travel days).
  - **Application Deadline**: 31 January 2027 (`2027-01-31`).
  - **Venue**: Betlehem Evangélikus Pihenőház, Bodrogkeresztúr, Hungary (Tokaj wine region, `48.16° N, 21.36° E`).
  - **Grant Reference**: `2026-1-HU01-KA152-YOU-000399636`.
  - **Cohort**: 40 participants total (10 per country, aged 18–26, 50% priority for youth with fewer opportunities).
  - **Partners & Green Travel Caps**:
    - Hungary — Orion Fiatalok Informális Csoportja (host): `€56` cap, `€50` refundable deposit.
    - Romania — Asociația Elemdiar: `€285` cap, travel tickets count as deposit.
    - Czechia — Youth Group Novae: `€285` cap, travel tickets count as deposit.
    - Spain — Txokosarea: `€309` cap, travel tickets count as deposit.
  - **Refund Policy**: Travel and deposit are refunded after the finalization of the exchange for each individual participant, including their dissemination.
  - **Application URL**: `https://coyotenetwork.eu/projects/financial-blueprint/apply`
  - **Infopack Route**: `/open-calls/the-financial-blueprint/infopack`
- **Completed Project — *ReForest***:
  - **Dates**: 11–22 October 2026 (12 days), Lacu Roșu Mountain Lodge, Harghita, Romania (`46.78° N, 25.78° E`).
  - **Consortium**: Asociația Agoje (RO, host), AzorEarth (PT), Youth Group Novae (CZ), Orion (HU).
- **Factual Invariants**:
  - Never invent OID numbers, PIF URLs, grant codes, partner details, or team biographies (`ORION_ORG.oid` and `ORION_ORG.pifUrl` are intentionally empty until officially supplied).
  - Keep strict PII hygiene (tested in `src/components/about/__tests__/About.test.tsx`).
  - Keep verified Erasmus+ dates, caps, partner names, and EU disclaimer intact unless the user explicitly instructs a change.

---

## 2. Tech Stack & Commands

- **Runtime**: Node.js `>=20.9.0`
- **Framework**: Next.js `16.4.6` (App Router, `cacheComponents: true`, `partialPrefetching: true`, Turbopack), React `19.3.1`, TypeScript `5`.
  - **Next.js 16 Note**: Next.js 16 has breaking changes vs older Next.js versions. Check `node_modules/next/dist/docs/` before using or changing Next.js APIs.
- **Styling**: Tailwind CSS v4 (`@import "tailwindcss";` and `@theme` tokens in `src/app/globals.css`).
- **Testing & Linting**: Vitest `5` + React Testing Library + jsdom; ESLint `9` (`eslint-config-next`).
- **Email Relay**: Resend (`resend`) via `POST /api/contact`.
- **Deployment Target**:
  - **Primary**: Cloudflare Workers via `vinext` (`vite.config.ts`, `cloudflare.config.ts`, `postcss.config.mjs`). Note that `public/` is served via Cloudflare's `ASSETS` binding on `workerd`, not local disk—guard any `fs` reads with fallbacks.
  - **Legacy fallback**: Standard Next.js Node server (`railway.toml`).

### Essential Scripts

```bash
npm run dev           # Next.js dev server (default port 3000)
npm run build         # Production Next.js build
npm run lint          # ESLint check
npm test              # Vitest full suite (18 files, 142 tests)
npm run dev:vinext    # Cloudflare/vinext local dev server (port 3001)
npm run build:vinext  # Cloudflare/vinext production bundle
npm run deploy:vinext # Deploy to Cloudflare Workers (ask user before deploying)
```

---

## 3. Repository Architecture

### Routes (`src/app/`)
- `/` — Editorial homepage (`HeroSection`, `HeroResponsiveShell`, `CelestialAtlas`, `NextDeparture`, `Beliefs`, `ReForestStory`, `DailyExchangeAnatomy`, `ErasmusHorizonSlider`, `HowToApply`, `PartnerBand`).
- `/about` — Institutional profile, operational pillars, and 5-member leadership grid (`src/components/about/`).
- `/projects` & `/projects/[slug]` — Project archive and detail pages (`src/components/projects/`).
- `/open-calls/the-financial-blueprint/infopack` — Single-scroll editorial infopack (`src/components/infopack/`).
- `/partners` — Institutional dossier and partner inquiry form (`src/components/partners/`).
- `/contact` — Two-mode participant/partner contact form & FAQ (`src/components/contact/`).
- `/terms` & `/privacy` — Editorial legal pages with live TOC (`src/components/terms/`).
- `POST /api/contact` (`src/app/api/contact/route.ts`) — Validates `contact` and `partner` submissions, checks honeypot `orion_hp_trap`, enforces sliding-window IP rate limiting (5 requests / 10 min), and sends email to `zeid@orionyouth.eu` via Resend (logs in dev/test if `RESEND_API_KEY` is unset; returns `503 RELAY_NOT_CONFIGURED` in production).

### Redirects & Security Headers (`next.config.ts`)
- Redirects:
  - `/open-calls` → `/projects`
  - `/open-calls/reforest-romania` → `/projects/reforest`
  - `/projects/the-financial-blueprint` & `/open-calls/the-financial-blueprint` → `/open-calls/the-financial-blueprint/infopack`
- Global security headers (`CSP`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `poweredByHeader: false`) are enforced in `next.config.ts`. Do not weaken CSP or security headers.

### Core Data & Assets
- `src/lib/orionData.ts` — Single source of truth for `ORION_ORG`, `SEED_OPEN_CALLS`, `SEED_PROJECTS`, `SEED_TEAM`, `getAtlasNodes()`, and formatters.
- `src/lib/financialBlueprintInfopack.ts` — Country travel reimbursement data, curriculum, and infopack data.
- `src/lib/termsData.ts` — Structured data for `/terms`.
- `src/lib/storage.ts` — Validation helpers and client-side inquiry storage helpers.
- `src/types/orion.ts` — Shared TypeScript interfaces.
- `public/` & `PHOTO_AND_ASSET_GUIDE.md` — Field photos, Tokaj/Betlehem guesthouse photography, team portrait paths, and downloadable docs.
- `plans/` — Historical design briefs, audits, and implementation plans (read relevant plans before making major structural or editorial changes).

---

## 4. Design System & Editorial Rules

### Color Tokens (`src/app/globals.css`)
- `--color-navy`: `#0B132B` (primary dark ground, navbar, footer)
- `--color-nebula`: `#111D3B` (secondary dark surface)
- `--color-offwhite`: `#F8F9FA` (default light main ground)
- `--color-paper-editorial`: `#F7F5F0` (warm paper ground for editorial/infopack sections)
- `--color-ember`: `#E35619` (accent)
- `--color-slate-orbit`: `#1D356B`
- **Contrast rule**: Never use orange (`#E35619`) body/small text on navy (`#0B132B`) where it fails contrast. Focus rings are `#F8F9FA` on dark surfaces and `#E35619` on light surfaces.

### Typography & Layout
- Display font: `Space Grotesk` (`--font-display`, loaded in `src/app/layout.tsx`).
- Body font: `Inter` (`--font-body`, loaded in `src/app/layout.tsx`).
- Use the locked typography utilities in `globals.css`: `.type-display`, `.type-h1`, `.type-h2`, `.type-h3`, `.type-body-lg`, `.type-body`, `.type-caption`, `.type-eyebrow`.
- Use `.container-orion` (max-width `1280px`) and `.grid-orion` (12-column grid). Do not mix competing padding/margin utilities that cancel container layout.
- Apply `.tabular` (`tabular-nums`) to all coordinates, grant references, dates, euro amounts, and metrics.

### Anti-Cliché & Craft Protocol (from `AGENTS.md`)
1. **Plan before editing UI**: Inspect existing components, CSS tokens, and tests first. Audit any visual design against the rules below before touching `.tsx` files.
2. **Server Components by default**: Keep pages and layout shells as Next.js Server Components; isolate `"use client"` strictly to interactive leaf components.
3. **Avoid generic AI styling**:
   - No generic SaaS card grids with identical `rounded-xl` cards and grey drop shadows.
   - No tracked-out ALL-CAPS eyebrow labels above every heading (prefer sentence-case editorial kickers or sequence numbers where chronological).
   - No middle-dot metadata strings (`A · B · C`) or spaced em-dash fragments (`WORD — fragment`).
   - No `line-clamp-*` truncation on critical hero, project, or dossier copy.
   - No gratuitous fade-up-on-scroll animations on every block; spend motion on purposeful SVG/interactive states.
   - Respect existing test-locked editorial decisions (e.g., check `Home.test.tsx` and `Infopack.test.tsx` before altering headlines or copy).
4. **Accessibility & Print**:
   - Respect `prefers-reduced-motion: reduce` on all animations.
   - Maintain keyboard accessibility and `:focus-visible` states on interactive controls including SVG `<g role="button">` nodes.
   - Preserve `@media print` rules in `globals.css` for clean Save-as-PDF infopacks and terms.

---

## 5. Mandatory Verification & GitHub-First Multi-Agent Workflow

This repository uses a **GitHub-first workflow** shared between **Antigravity** and **Claude** (`https://github.com/TheZizo/orion`):

1. **GitHub `main` is the single source of truth**:
   - Always start from an up-to-date `main` (`git pull` when working locally).
   - Do **not** push unfinished work directly to `main`. Create a descriptive feature branch (e.g. `claude/<short-task>` or `agy/<short-task>`) and open a Pull Request for review.
   - Run `git status` first when working locally; never discard or overwrite unrelated uncommitted work.
2. **Read before editing**: Always read the target component, its data module, and its corresponding `__tests__/*.test.tsx` file before making changes.
3. **Never touch secrets**: Never read, print, or commit `.env`, `.env.local`, or API keys. Reference `.env.example` for variable names (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`).
4. **Verify before opening/updating a PR** (also enforced by `.github/workflows/ci.yml`):
   - `npm test` (all Vitest suites must pass)
   - `npm run lint` (zero ESLint errors)
   - `npm run build` (clean Next.js production build)
   - `npm run build:vinext` (clean Cloudflare Workers bundle)
5. **Keep shared docs in sync**: If you add a new route, env var, or major architectural convention, update `CLAUDE.md` (and `AGENTS.md` if design rules change) so both Claude and Antigravity stay aligned.
