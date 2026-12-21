# Architectural Blueprint: Terms and Conditions Remake (`/terms`)

> **Status:** Ready for Phase 2 Parallel Implementation  
> **Target Route:** `/terms` (`src/app/terms/page.tsx`)  
> **Design Reference:** Orion warm-paper editorial system (`src/app/open-calls/the-financial-blueprint/infopack/page.tsx`)  
> **Source Material:** Cloud Five Terms and Conditions (substantially rewritten in Orion's voice with 100% factual parity)  
> **Verification Baseline:** `vitest run`, `tsc --noEmit`, `eslint`, `next build`, responsive visual checks at `375px`, `768px`, and `1440px`

---

## 1. Pass 1 — Codebase Reconnaissance & Design Brief

### 1.1 Reconnaissance Findings

Files inspected across the workspace:

- [`src/app/terms/page.tsx`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/app/terms/page.tsx): Server Component using `PageHeader`, `Section tone="light"` (`#F8F9FA`), `TermsExplorer`, and a two-column bottom grid holding `#privacy-notice` and `#eu-funding` (`bg-[#0B132B]`, `/eu-cofunded-white.png`, official EACEA disclaimer).
- [`src/components/terms/TermsExplorer.tsx`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/components/terms/TermsExplorer.tsx): `"use client"` component rendering 6 top-bordered white card buttons and 12 collapsed-by-default accordion boxes. Hiding policy text inside collapsed accordions hurts `Ctrl+F` searchability, print/PDF output, and skimmability.
- [`src/lib/termsData.ts`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/lib/termsData.ts): Old 12-section data model tailored only to youth exchanges (ages `18–26`, ViaMichelin `0.13 EUR/km`, `50 EUR` deposit, 5-day post-exchange deadline, unconditional photo consent). Does not cover training courses or the updated Cloud Five rules.
- [`src/components/terms/__tests__/Terms.test.tsx`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/components/terms/__tests__/Terms.test.tsx): Vitest + Testing Library smoke test asserting heading, 6 cards, accordion expand, `ViaMichelin`/`InforEuro`, `Regulation (EU) 2016/679`, `#eu-funding`, EACEA text, `/eu-cofunded-white.png`, and zero em dashes.
- [`src/components/layout/Footer.tsx`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/components/layout/Footer.tsx) & [`Footer.test.tsx`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/components/layout/__tests__/Footer.test.tsx):
  - `Legal` column links `Terms & Conditions` to `/terms` (`text-sm`, `text-[rgba(248,249,250,0.82)]`, hover `#F8F9FA`, ~13:1 contrast on `#0B132B`, white `:focus-visible` outline via `globals.css`).
  - Bottom baseline links `<Image src="/eu-cofunded-white.png" ... />` to `/terms#eu-funding`.
  - `Footer.test.tsx` asserts both links plus the absence of any grant number or long EACEA text inside the footer.
  - Vertical link spacing is `space-y-1.5` (`6px`) on `20px` line-height (`26px` center-to-center spacing), satisfying WCAG 2.5.8 target spacing. **Conclusion: leave `Footer.tsx` and `Footer.test.tsx` untouched.** (Optional future micro-polish: adding `inline-block py-0.5` to footer links expands each direct hit-box past `24px`.)
- [`src/app/open-calls/the-financial-blueprint/infopack/page.tsx`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/app/open-calls/the-financial-blueprint/infopack/page.tsx): Sets Orion's elevated editorial direction: Midnight Navy `#0B132B` hero/closing bands, `MotionTrailDivider` transitions, warm paper `#F7F5F0` reading canvas, ember `#E35619` hairline/rule accents, open hairline-divided ledgers (`<dl>`, `<ol>`) rather than card grids, `tabular-nums`, and crisp print styling.
- [`src/app/globals.css`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/app/globals.css):
  - **Critical CSS catch #1 (`--orion-nav-h`):** Dynamic navbar height variable is already defined (`4rem` mobile, `5rem` desktop, `3.25rem`/`3.5rem` when scrolled). Sticky TOC and `scroll-margin-top` MUST use `calc(var(--orion-nav-h) + 1.5rem)`.
  - **Critical CSS catch #2 (`overflow-x: clip`):** `html` and `body` use `overflow-x: clip` (NOT `hidden`), so `position: sticky` works properly inside the layout grid.
  - **Critical CSS catch #3 (`nav :focus-visible`):** Lines 204–213 apply `outline: 2px solid #F8F9FA` to ALL `nav :focus-visible` descendants globally! Because `<nav aria-label="On this page">` sits on `#F7F5F0` warm paper, off-white focus rings would be virtually invisible. Links inside `TermsToc.tsx` MUST explicitly declare `focus-visible:outline-2 focus-visible:outline-[#E35619] focus-visible:outline-offset-2` (or `focus-visible:outline-[#0B132B]`) so Tailwind `@layer utilities` overrides `@layer base`.
  - **Critical CSS catch #4 (`@media print`):** Lines 450–482 only reset `#infopack-hero` and `#infopack-closing` to white/navy for print. Add `#terms-hero` to that reset block.
- [`public/eu-cofunded-white.png`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/public/eu-cofunded-white.png): Verified visually. Contains the **full-color EU blue/yellow flag** on the left and **white typography** on a transparent background on the right. Therefore, **NEVER** apply `print:invert` to this image; keep `#eu-funding` dark in print (`print:bg-[#0B132B] print:[print-color-adjust:exact]`).
- [`src/components/ui/PageHeader.tsx`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/components/ui/PageHeader.tsx): Server Component emitting `BreadcrumbList` JSON-LD, deterministic stardust SVG, `h1.type-h1`, `lead`, optional `eyebrow`, and bottom-aligned `aside`.
- [`src/components/motifs/MotionTrailDivider.tsx`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/components/motifs/MotionTrailDivider.tsx): Accepts `from="navy" | "paper"`, `to="paper" | "navy"`, `height={48}`, and `className`.
- [`src/lib/orionData.ts`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/lib/orionData.ts): Provides `ORION_ORG.legalName` (`Orion Fiatalok Informális Csoportja`), `ORION_ORG.seat` (`Debrecen, Hungary`), and `ORION_ORG.email` (`zeid@orionyouth.eu`).
- [`src/app/privacy/page.tsx`](file:///c:/Users/zeid-/Documents/antigravity/elegant-mendeleev/src/app/privacy/page.tsx): Real route `/privacy` referencing GDPR, Regulation (EU) 2016/679, and `ORION_ORG.email`.
- Reference check (`Get-ChildItem -Recurse`): **No file outside `src/app/terms/page.tsx` imports `TermsExplorer` or `termsData`.** Safe to delete `TermsExplorer.tsx` and cleanly replace `termsData.ts`.
- Verified valid internal routes used on `/terms`: `/`, `/privacy`, `/projects`, `/partners`, `/contact`, `/open-calls/the-financial-blueprint/infopack`.
- `src/app/sitemap.ts` already includes `/terms`. No edit required.
- `vitest.setup.ts` only loads `@testing-library/jest-dom/vitest`; jsdom lacks `IntersectionObserver` and `CSS.supports('scroll-target-group: auto')`, so `TermsToc.tsx` must guard both APIs cleanly (matching Orion's existing `InfopackToc.tsx` convention).

### 1.2 Design Brief

**Palette Tokens (existing Tailwind `@theme` in `src/app/globals.css`):**
- Masthead & EU Funding Band: `#0B132B` (Midnight Navy), primary ink `#F8F9FA`, secondary ink `rgba(248,249,250,0.78)`, hairline `rgba(248,249,250,0.16)`.
- Editorial Reading Canvas: `#F7F5F0` (Warm Paper Editorial), primary ink `#0B132B` (~16.5:1 contrast), body prose `rgba(11,19,43,0.86)`, muted metadata `rgba(11,19,43,0.65)` (~5.6:1 contrast), hairline `rgba(11,19,43,0.14)`, subtle row rule `rgba(11,19,43,0.10)`.
- Accent Rule & Indicator (non-text only on `#F7F5F0`): `#E35619` (Ember). Contrast math: `#E35619` on `#F7F5F0` is **3.43:1** — passes WCAG 1.4.11 Non-text Contrast (`>= 3:1`) for 2px active borders and `:focus-visible` outlines, but **fails** 4.5:1 for small text. **Strict rule:** Never render small `#E35619` text links, labels, or TOC numbers on `#F7F5F0` or `#0B132B`. Keep all text and numbers `#0B132B` (on paper) or `#F8F9FA` (on navy).

**Typographic Scale & Lockups:**
- Loaded via `next/font/google` in `layout.tsx`: `Space Grotesk` (`--font-display`) and `Inter` (`--font-body`).
- `<h1>` (via `PageHeader`): `.type-h1` (`32px` mobile / `40px` desktop, `700`, `text-balance`).
- `<h2>` (Band & 11 policy section headings): `.type-h2` (`26px` mobile / `32px` desktop, `600`, `text-balance`), paired with an adjacent muted `tabular-nums` section number (`01` to `11`) in `#0B132B/55` (never uppercase tracked eyebrow above headings).
- `<h3>` (Sub-ledgers such as Youth exchanges vs Training courses, and travel modes): `font-display text-lg md:text-xl font-semibold text-[#0B132B]` (`text-balance`).
- Body prose (`<p>`, `<li>`, `<dd>`): `font-body text-[15.5px] sm:text-base leading-[1.68] text-[rgba(11,19,43,0.86)] text-pretty` inside an editorial column capped at `max-w-[68ch]`.
- Metadata, numbers, times, ratios, ages: strict `tabular-nums` on `13 to 30`, `16+`, `18+`, `B2`, `3 to 6`, `23:00 to 06:00`, `7 L / 100 km`, `20 to 30`, `01` to `11`.

**Motion & Print Policy:**
- Zero scroll-reveal fade-up animations.
- Smooth scroll on TOC clicks only when `prefers-reduced-motion: no-preference`.
- Tactile `transition-colors` on TOC active state and links; `group-open:rotate-180` on the mobile `<details>` chevron.
- Print mode (`@media print`): hides navbar, footer, `MotionTrailDivider`, and `TermsToc`; resets `#terms-hero` to white paper + `#0B132B` ink; keeps all 11 open sections flowing cleanly with `break-inside: avoid` on compact ledger rows; preserves `#eu-funding` navy fill via `[print-color-adjust:exact]` so `/eu-cofunded-white.png` stays legible.

### 1.3 ASCII Layout Wireframes

#### Desktop (`1440px`)

```text
+-----------------------------------------------------------------------------+
| [Navbar - sticky Midnight Navy #0B132B]                                     |
+-----------------------------------------------------------------------------+
| #terms-hero (PageHeader, Midnight Navy #0B132B)                             |
|                                                                             |
|  Home / Terms and conditions                 +---------------------------+  |
|                                              | Organisation              |  |
|  Terms and conditions                        | Orion Fiatalok Informalis |  |
|                                              | Csoportja                 |  |
|  What you agree to when you join an Orion    | Base: Debrecen, Hungary   |  |
|  youth exchange or training course, written  | Scope: Youth exchanges    |  |
|  in plain language. Project infopacks can    | & training courses        |  |
|  add dates, age brackets and travel caps...  | Contact: zeid@orionyouth  |  |
|                                              +---------------------------+  |
+-----------------------------------------------------------------------------+
| ~~~ MotionTrailDivider (navy -> paper #F7F5F0, print:hidden) ~~~            |
+-----------------------------------------------------------------------------+
| #F7F5F0 Warm Paper Canvas                                                   |
|                                                                             |
|  #at-a-glance (Open hairline-divided ledger, NOT a card grid)               |
|  At a glance                                                                |
|  -------------------------------------------------------------------------  |
|  01  Ages 13 to 30 for youth exchanges; 16 and over for training     -> 02  |
|  -------------------------------------------------------------------------  |
|  02  No participation fee; Erasmus+ covers stay, meals and travel    -> 05  |
|  -------------------------------------------------------------------------  |
|  03  Valid travel and health insurance paid by you for the full trip -> 09  |
|  -------------------------------------------------------------------------  |
|  04  Zero alcohol or drugs; attend every day from start to finish    -> 10  |
|  -------------------------------------------------------------------------  |
|  05  Submit every travel ticket and invoice by the final day         -> 07  |
|  -------------------------------------------------------------------------  |
|                                                                             |
|  [12-col Reading Grid: lg:col-span-3 Sticky TOC | lg:col-span-9 Article]    |
|  +------------------------+  +-------------------------------------------+  |
|  | On this page           |  | <article class="max-w-[68ch]">            |  |
|  | | 01 What we run       |  |                                           |  |
|  |   02 Who can join      |  | 01  What we run                           |  |
|  |   03 Leaders & trainers|  | ----------------------------------------- |  |
|  |   04 What you take away|  | [2-col open comparison ledger:            |  |
|  |   05 Funding & costs   |  |  Youth exchanges  |  Training courses]    |  |
|  |   06 Planning travel   |  |                                           |  |
|  |   07 Travel costs back |  | 02  Who can join and how we choose        |  |
|  |   08 Stay and meals    |  | ...                                       |  |
|  |   09 Safety & insurance|  | 07  Getting your travel money back        |  |
|  |   10 Conduct           |  | [Open 3-row hairline transport ledger:    |  |
|  |   11 After the activity|  |  Air travel | FlixBus | Carpooling]       |  |
|  |                        |  | ...                                       |  |
|  | Questions?             |  | 11  After the activity and media consent  |  |
|  | zeid@orionyouth.eu     |  +-------------------------------------------+  |
|  +------------------------+                                                 |
|                                                                             |
|  -------------------------------------------------------------------------  |
|  Questions or data requests?              Privacy & Data Protection  ->     |
|  Write to zeid@orionyouth.eu              Projects & Open Calls      ->     |
|                                           Partner With Us / Contact  ->     |
+-----------------------------------------------------------------------------+
| ~~~ MotionTrailDivider (paper -> navy #0B132B, print:hidden) ~~~            |
+-----------------------------------------------------------------------------+
| #eu-funding (Midnight Navy #0B132B, print-exact bg)                         |
|  [EU flag + Co-funded by the European Union emblem (/eu-cofunded-white.png)]|
|  Co-funded by the European Union                                            |
|  Official EACEA disclaimer paragraph (exact verbatim wording).              |
+-----------------------------------------------------------------------------+
| [Footer - Midnight Navy #0B132B, untouched]                                 |
+-----------------------------------------------------------------------------+
```

#### Mobile (`375px`)

```text
+-----------------------------------+
| [Navbar - sticky Midnight Navy]   |
+-----------------------------------+
| #terms-hero (#0B132B)             |
| Home / Terms and conditions       |
| Terms and conditions              |
| Plain-language lead + infopack    |
| note.                             |
| [Hairline metadata rows]          |
+-----------------------------------+
| ~~~ MotionTrailDivider ~~~        |
+-----------------------------------+
| #F7F5F0 Warm Paper                |
| At a glance (5 stacked hairline   |
| rows, number + sentence + link)   |
|                                   |
| [v Jump to a section (<details>)] |
|   (expands 01..11, closes on tap) |
|                                   |
| <article>                         |
| 01 What we run                    |
|  - Youth exchanges (stacked)      |
|  - Training courses (stacked)     |
| 02 Who can join and how we choose |
| ...                               |
| 07 Getting your travel money back |
|  - Air travel                     |
|  - Long-distance bus (FlixBus)    |
|  - Carpooling                     |
| ...                               |
| 11 After the activity & consent   |
|                                   |
| Questions + related Orion links   |
+-----------------------------------+
| ~~~ MotionTrailDivider ~~~        |
+-----------------------------------+
| #eu-funding (#0B132B)             |
| [EU emblem]                       |
| Co-funded by the European Union   |
| Official EACEA disclaimer.        |
+-----------------------------------+
| [Footer - untouched]              |
+-----------------------------------+
```

### 1.4 Component & File Partition Plan (Non-Overlapping for Parallel Workers)

| Partition | Owner | Action | File | Responsibility |
| :--- | :--- | :--- | :--- | :--- |
| **A** | `@engineer-A` | **Delete** | `src/components/terms/TermsExplorer.tsx` | Remove dead accordion component. |
| **A** | `@engineer-A` | **Rewrite** | `src/lib/termsData.ts` | Export locked TypeScript interfaces and full rewritten Orion content (5 at-a-glance rows, 11 sections, activity comparison ledger, travel-mode ledger, TOC index). Pure data, zero React imports. |
| **A** | `@engineer-A` | **Edit** | `src/app/globals.css` | Surgical additions only: (1) `.terms-toc-list` / `.terms-toc-link` progressive-enhancement CSS for `scroll-target-group: auto` and `:is(:target-current, .target-current)`; (2) add `#terms-hero` to the `@media print` reset selector group alongside `#infopack-hero`. |
| **B** | `@engineer-B` | **Create** | `src/components/terms/TermsToc.tsx` | `"use client"` leaf component implementing desktop sticky `<nav aria-label="On this page">` (`scroll-target-group` + `IntersectionObserver` fallback + `aria-current="true"` sync) and mobile `<details>` jump menu. Explicitly sets high-contrast `#E35619` `:focus-visible` outline to override global `nav :focus-visible`. |
| **B** | `@engineer-B` | **Rewrite** | `src/app/terms/page.tsx` | Next.js Server Component assembling `PageHeader`, `MotionTrailDivider`, `#at-a-glance` open ledger, 12-col sticky TOC + open `<article>` with all 11 sections, closing related-links band, and `#eu-funding` Midnight Navy disclaimer band. |
| **B** | `@engineer-B` | **Rewrite** | `src/components/terms/__tests__/Terms.test.tsx` | Comprehensive Vitest suite verifying semantic outline, full immediate readability, factual parity, link validity, TOC anchor integrity, `#eu-funding`, zero em dashes, zero middle dots. |
| **Untouched** | None | **Keep** | `src/components/layout/Footer.tsx`, `src/components/layout/__tests__/Footer.test.tsx`, `src/app/sitemap.ts` | Already accessible, prominent, tested, and pointing to `/terms` and `/terms#eu-funding`. |

### 1.5 Pre-Defined Shared TypeScript Contracts (`src/lib/termsData.ts`)

Both `@engineer-A` and `@engineer-B` build strictly against these exported interfaces and constant names:

```ts
export interface TermsTocItem {
  id: string;
  number: string; // '01' .. '11'
  label: string;  // Concise TOC label matching section intent
}

export interface TermsSummaryItem {
  number: string; // '01' .. '05'
  text: string;
  targetId: string;
  targetLabel: string; // Accessible link phrase, e.g. 'Read section 02'
}

export type TermsTextRun =
  | string
  | { text: string; strong: true }
  | { text: string; href: string; external?: boolean }
  | { text: string; email: string };

export interface TermsComparisonItem {
  title: string;
  subtitle: string;
  description: string;
  facts: Array<{ label: string; value: string }>;
}

export interface TermsTravelModeRule {
  mode: string;
  summary: string;
  covered: string;
  notCovered: string;
}

export type TermsBlock =
  | { kind: 'paragraph'; runs: TermsTextRun[] }
  | { kind: 'list'; items: TermsTextRun[][] }
  | { kind: 'comparison'; items: TermsComparisonItem[] }
  | { kind: 'travelModes'; items: TermsTravelModeRule[] }
  | { kind: 'note'; label: string; runs: TermsTextRun[] };

export interface TermsSection {
  id: string;
  number: string; // '01' .. '11'
  title: string;
  tocLabel: string;
  blocks: TermsBlock[];
}

export const TERMS_LAST_UPDATED_LABEL: string; // 'Effective for upcoming and active Orion mobilities'
export const TERMS_AT_A_GLANCE: TermsSummaryItem[];
export const TERMS_ACTIVITIES: TermsComparisonItem[];
export const TERMS_TRAVEL_MODES: TermsTravelModeRule[];
export const TERMS_SECTIONS: TermsSection[];
export const TERMS_TOC_ITEMS: TermsTocItem[]; // Derived from TERMS_SECTIONS
```

`TermsToc` component contract (`src/components/terms/TermsToc.tsx`):

```ts
import type { TermsTocItem } from '@/lib/termsData';

export interface TermsTocProps {
  items: TermsTocItem[];
  contactEmail: string;
}

export function TermsToc({ items, contactEmail }: TermsTocProps): React.JSX.Element;
export default TermsToc;
```

### 1.6 Progressive-Enhancement Scrollspy Architecture (`TermsToc.tsx` + `globals.css`)

Per Modern Web Guidance (`scrollspy`, `html`, `accessibility`, `improve-text-layout-and-legibility`):

1. **CSS (`src/app/globals.css`):**
   ```css
   .terms-toc-list {
     scroll-target-group: auto;
   }

   .terms-toc-link:is(:target-current, .target-current) {
     color: #0B132B;
     font-weight: 600;
     border-left-color: #E35619;
   }
   ```
   Using `:is(:target-current, .target-current)` guarantees Firefox/Safari do not discard the selector rule when `:target-current` is unsupported. Active state combines **three visual cues** (left 2px `#E35619` border + `#0B132B` high-contrast ink + `font-weight: 600`), never color alone.
2. **Client JS (`TermsToc.tsx`):**
   - Feature-detect `const supportsScrollTargetGroup = typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('scroll-target-group: auto');`
   - **Modern path (Chrome/Edge 140+):** Listen to `scrollend` (plus initial sync and `hashchange`) to read `listRef.current?.querySelector('.terms-toc-link:target-current')` and mirror `aria-current="true"` onto that link (removing `aria-current` from others).
   - **Fallback path (Firefox, Safari, jsdom):** Use `IntersectionObserver` (`rootMargin: '-20% 0px -65% 0px'`, `threshold: 0`) to update `activeId`, toggling `.target-current` and `aria-current="true"`. Safely no-op if `typeof IntersectionObserver === 'undefined'`.
   - **Click handler:** If `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is false, smooth-scroll via `scrollIntoView({ behavior: 'smooth', block: 'start' })` and update `history.replaceState(null, '', '#' + id)`; then call `target.focus({ preventScroll: true })` on the `<section id="..." tabIndex={-1}>` after scrolling completes or immediately under reduced motion so keyboard focus lands inside the chosen chapter without snapping the viewport awkwardly. (Note: verify `preventScroll: true` only happens after `scrollIntoView` brings the section cleanly into view.)
   - **Mobile `<details>`:** Rendered with `lg:hidden` containing an `<ol>` (no duplicate `<nav>` landmark!). `<summary>` wraps plain text + decorative chevron (`aria-hidden="true"`, rotating with `group-open:rotate-180`), **no heading element inside `<summary>`**. Selecting a mobile link closes the `<details>` element via ref (`detailsRef.current.open = false`).
   - **Desktop `<nav>`:** Single `<nav aria-label="On this page">` (`hidden lg:block sticky top-[calc(var(--orion-nav-h)+1.5rem)]`). Role name `"navigation"` is intentionally omitted from `aria-label`.
   - **Focus-visible override:** Every anchor inside `TermsToc` includes `focus-visible:outline-2 focus-visible:outline-[#E35619] focus-visible:outline-offset-2` so the global `nav :focus-visible` white outline does not wash out on `#F7F5F0`.
   - **Landmark hygiene:** Inner policy `<section id="..." tabIndex={-1}>` elements inside `<article>` remain **unlabeled** (no `aria-labelledby`/`aria-label`) so screen-reader landmark lists are not flooded with 11 redundant `region` landmarks. Only `#eu-funding` keeps `aria-labelledby="eu-funding-heading"` alongside `<main>`, `<nav aria-label="Breadcrumb">`, `<nav aria-label="On this page">`, `<aside aria-label="Document details">`, and `<footer>`.

---

## 2. Pass 2 — Anti-Cliché Self-Critique Gate & Chanel Rule

### 2.1 Banned AI Tells Audit

| Check | Status | Action Taken / Revision Made |
| :--- | :--- | :--- |
| **Zero em dashes (`—`) in rendered copy** | **PASS (Revised)** | Replaced every em dash and also removed spaced en dashes in ranges (`13 to 30`, `20 to 30`, `3 to 6`, `23:00 to 06:00`) for natural human cadence. Automated test asserts `not.toContain('—')`. |
| **Zero middle-dot meta strings (`A · B · C`)** | **PASS (Revised)** | Eliminated all `·` separators in header metadata, aside rows, and footer strip. Automated test asserts `not.toContain('·')`. |
| **No `WORD — fragment` labels** | **PASS** | All labels use plain sentence case (`Youth exchanges`, `Air travel`, `Quiet hours`). |
| **No single-word color spans in headlines** | **PASS** | Every `<h1>`, `<h2>`, and `<h3>` is uniform `#F8F9FA` (on navy) or `#0B132B` (on warm paper). Zero ember headline words. |
| **No tracked-out ALL-CAPS eyebrows** | **PASS (Revised)** | Removed `PageHeader` `eyebrow` entirely and avoided placing uppercase kickers above the 11 policy headings. Only quiet `tabular-nums` numerals (`01` to `11`) sit inline beside each `<h2>`. |
| **No `line-clamp-*` truncation** | **PASS** | All prose, summaries, and comparison rows expand naturally with no clipping or ellipsis. |
| **No generic SaaS card grids (`rounded-xl`, soft grey shadows)** | **PASS (Revised)** | Replaced old 6 white card tiles and 12 bordered accordion boxes with flat warm-paper `#F7F5F0` surfaces divided purely by `1px` hairline rules (`border-[rgba(11,19,43,0.12)]`). Zero shadows, zero rounded-xl cards. |
| **No scattered fade-up-on-scroll animations** | **PASS** | Removed all entrance reveal animations. Motion exists only on user-initiated anchor scroll (respecting `prefers-reduced-motion`) and TOC indicator transitions. |
| **Strict `tabular-nums`** | **PASS** | Applied to all section indices, ages, quiet hours, participant counts, room sizes, and fuel ratios. |
| **Contrast discipline on Ember `#E35619`** | **PASS (Revised)** | Initial draft considered `#E35619` text for section numbers (`01` to `11`) on `#F7F5F0`; contrast calculation showed `3.43:1` (fails AA `4.5:1` for text). **Revised:** Section numbers and active TOC labels use `#0B132B` / `rgba(11,19,43,0.58)`; `#E35619` is used exclusively for `2px` active indicator bars, focus-visible rings, and accent rules where `>= 3:1` passes WCAG 1.4.11. |

### 2.2 Chanel Rule Review (One Element Removed per Section)

1. **`#terms-hero`:** Removed the redundant `eyebrow="Terms and conditions"` prop because the breadcrumb (`Home / Terms and conditions`) and `<h1>` already establish context.
2. **`#at-a-glance`:** Removed card borders, box shadows, and `Read section` duplicate badge labels; kept a single crisp hairline row list with minimal numeric anchor links (`02`, `05`, `09`, `10`, `07`).
3. **Sticky `TermsToc`:** Removed bounding sidebar box/background panel and progress bar chrome; kept bare typographic anchors with a single `2px` left rule on the active item.
4. **Main `<article>` (Sections 01 to 11):** Removed collapsible accordion boxes, chevron icons, and point-count badges (`"12 points"`); kept pure open typography and single hairline rules separating sections and transport modes.
5. **Closing links strip & `#eu-funding`:** Removed the separate white `#privacy-notice` card box next to `#eu-funding` (which previously competed visually with the EU emblem). Moved privacy/contact links into an open hairline-topped horizontal strip on `#F7F5F0`, giving the full-width Midnight Navy `#eu-funding` band serene institutional authority.

---

## 3. Complete Rewritten Content Specification

All copy below is original to Orion Fiatalok Informális Csoportja (Debrecen, Hungary), preserves **every factual rule and nuance** from the Cloud Five source page, contains **zero em dashes**, **zero en dashes**, and **zero middle dots**, and uses **only valid Orion internal routes**.

### 3.1 Page Metadata & Hero (`#terms-hero`)

- **Document `<title>`:** `Terms and Conditions` (renders via layout template)
- **Meta description:** `Plain-language terms for joining Erasmus+ youth exchanges and training courses with Orion Fiatalok Informális Csoportja: eligibility, funding, travel reimbursement, stay, safety, conduct, and EU co-funding.`
- **Breadcrumb:** `Home` (`/`) / `Terms and conditions` (`/terms`)
- **Eyebrow:** *(none)*
- **`<h1>`:** `Terms and conditions`
- **Lead:** `What you agree to when you join a youth exchange or training course with Orion Fiatalok Informális Csoportja, set out in plain words. Individual project infopacks, such as The Financial Blueprint infopack, may add specific dates, age brackets, packing guidance, and travel caps on top of these general terms.` *(Link `The Financial Blueprint infopack` to `/open-calls/the-financial-blueprint/infopack`.)*
- **Aside (`aria-label="Document details"`):** Hairline-divided `<dl>` on `#0B132B`:
  - `Organisation`: `Orion Fiatalok Informális Csoportja`
  - `Home base`: `Debrecen, Hungary`
  - `Applies to`: `Youth exchanges and training courses`
  - `Questions`: `zeid@orionyouth.eu` (`mailto:zeid@orionyouth.eu`)

### 3.2 At a Glance (`#at-a-glance`)

Heading (`<h2>`): `At a glance`  
Intro (`<p>`): `Five essentials before you apply. The full terms below explain how every rule works in practice.`

| `#` | Text | Jump Link Target |
| :--- | :--- | :--- |
| `01` | `Youth exchanges welcome ages 13 to 30; training courses are open to youth workers aged 16 and older.` | `#eligibility-and-selection` (`Read section 02`) |
| `02` | `You pay no participation fee. Erasmus+ funding covers the programme, accommodation, meals, and travel within its distance limits.` | `#costs` (`Read section 05`) |
| `03` | `You arrange and pay for your own travel and health insurance covering the entire trip, travel days included.` | `#safety` (`Read section 09`) |
| `04` | `Alcohol and drugs are not allowed. You stay for the full programme, from the opening day through departure.` | `#conduct` (`Read section 10`) |
| `05` | `Hand in every travel ticket and invoice no later than the final day of the activity.` | `#reimbursement` (`Read section 07`) |

### 3.3 Full Policy Sections (`01` to `11`)

#### Section `01` — `#activities`
- **Heading (`<h2>`):** `What we run`
- **TOC Label:** `What we run`
- **Layout:** Open two-column hairline comparison (`comparison` block) + short closing paragraph.
- **Comparison Column 1:**
  - `title`: `Youth exchanges`
  - `subtitle`: `Ages 13 to 30`
  - `description`: `Groups of young people from two or more countries spend several days learning through practice: workshops, debates, role plays, outdoor tasks, and group challenges shaped around a shared theme connected to the European Youth Goals. Every exchange spans three stages: preparation before you leave, the days together on site, and follow-up reflection after you return home.`
  - `facts`:
    - `Format`: `Learning by doing across countries`
    - `Stages`: `Preparation, mobility, evaluation and follow-up`
- **Comparison Column 2:**
  - `title`: `Training courses`
  - `subtitle`: `Ages 16 and older`
  - `description`: `Designed for youth workers, educators, trainers, and active volunteers who want to strengthen their craft. Sessions blend practical frameworks, lived experience, and peer exchange so the quality of youth work keeps growing across Europe.`
  - `facts`:
    - `Format`: `Theory, practice, and peer learning`
    - `Upper age limit`: `None`
- **Closing paragraph:** `Both formats run inside the Erasmus+ programme and follow the same expectations for quality, safety, and inclusion.`

#### Section `02` — `#eligibility-and-selection`
- **Heading (`<h2>`):** `Who can join and how we choose`
- **TOC Label:** `Who can join`
- **Intro paragraph:** `We keep applications straightforward and evaluate every candidate against the needs of the project rather than test scores or polished English.`
- **List:**
  - `**Youth exchanges:** Open to young people aged 13 to 30 (individual projects can narrow this bracket in their infopack) who commit to every phase from preparation to follow-up.`
  - `**Training courses:** Open to people active in youth work, including teachers, volunteers, facilitators, project coordinators, educators, and trainers, aged 16 or older with no upper age limit.`
  - `**Language:** You do not need fluent English to apply. Building confidence in a shared language is part of the learning process.`
  - `**Application form:** Every candidate applies by completing the project application form.`
  - `**Priority on youth exchanges:** We normally give priority to applicants with little or no previous Erasmus+ experience. If you have already joined past exchanges, you are still welcome to step in as a group leader, facilitator, or media contributor.`
  - `**Criteria on training courses:** Selection weighs your motivation, how closely the theme fits your current work, and what positive change you can bring back to your local community.`
  - `**Fairness and inclusion:** Selection follows transparent, non-discriminatory criteria, works toward gender balance, and provides tailored support for young people facing fewer opportunities.`
  - `**Results:** Every applicant hears back from us by email with the outcome.`

#### Section `03` — `#leaders-and-trainers`
- **Heading (`<h2>`):** `Group leaders and trainers`
- **TOC Label:** `Leaders and trainers`
- **Paragraph 1:** `Each national team joining a youth exchange travels with at least 1 group leader. Group leaders must be 18 or older (with no upper age limit), speak English at B2 level or higher, and hold practical experience supporting young people.`
- **Paragraph 2:** `On training courses, trainers and facilitators are chosen for their subject background, facilitation experience, and hands-on expertise.`

#### Section `04` — `#learning-and-youthpass`
- **Heading (`<h2>`):** `What you take away`
- **TOC Label:** `What you take away`
- **Paragraph 1:** `Our activities rely on non-formal education rather than classroom lectures. Expect to build personal, social, and professional skills alongside deeper intercultural understanding and a stronger sense of European citizenship.`
- **Paragraph 2:** `Once you complete the programme, you receive a **Youthpass certificate**, the European recognition tool documenting the competences you developed during the project.`

#### Section `05` — `#costs`
- **Heading (`<h2>`):** `Funding and personal expenses`
- **TOC Label:** `Funding and costs`
- **Paragraph 1:** `European Union funding through Erasmus+ makes our projects possible under a co-financing model. There is **no participation fee** to join.`
- **List:**
  - `**Covered by the grant:** The learning programme and workshop materials, your accommodation and daily meals during the activity, and eligible travel up to the Erasmus+ distance limit.`
  - `**Your co-funding contribution:** You purchase your own travel and health insurance covering the trip. This policy is not reimbursed and represents your personal contribution to the project.`
  - `**Personal extras:** Discretionary spending such as extra snacks, checked-in luggage, optional extra days before or after the project, and similar personal items are paid by you.`
  - `**No double funding:** You confirm that you are not taking part in any other EU-funded mobility during the same dates, as EU funds cannot pay twice for the same period.`

#### Section `06` — `#travel`
- **Heading (`<h2>`):** `Planning your trip`
- **TOC Label:** `Planning your trip`
- **List:**
  - `**Choose lower-emission options:** Whenever the route allows it, travel green by train, long-distance bus, or carpooling.`
  - `**Plan together first:** Your group leader and our organising team map out the route with you. Whenever possible, national delegations travel together alongside their group leader.`
  - `**Wait for route approval:** Purchase tickets only for the exact itinerary agreed with our team.`
  - `**Pack thoughtfully:** Dress for the venue climate and season, and leave unnecessary valuables at home.`

#### Section `07` — `#reimbursement`
- **Heading (`<h2>`):** `Getting your travel money back`
- **TOC Label:** `Travel reimbursement`
- **Paragraph 1:** `We reimburse the cheapest eligible route between your home town (or the town of your sending organisation) and the project venue, up to the Erasmus+ cap stated in the project infopack. Only registered public transport tickets qualify. Taxis, parking charges, paid seat reservations, and business-class fares are not reimbursed.`
- **Travel-mode open hairline breakdown (`travelModes` block):**
  - **Air travel**
    - `summary`: `We reimburse your flight ticket and, if needed, one additional cabin bag booked together with that ticket in the same transaction.`
    - `covered`: `Base economy ticket plus at most one second cabin bag in the same booking.`
    - `notCovered`: `Checked-in luggage (counted as your personal contribution), oversized baggage fees, and meals bought on board.`
  - **Long-distance bus (FlixBus)**
    - `summary`: `Standard FlixBus tickets already include one backpack and one larger travel bag.`
    - `covered`: `Standard ticket fare.`
    - `notCovered`: `Extra luggage add-ons beyond the standard allowance.`
  - **Carpooling (car)**
    - `summary`: `Shared car journeys qualify only when at least 3 participants ride together in the same vehicle.`
    - `covered`: `Fuel calculated at an average rate of 7 L / 100 km across the route distance shown on Google Maps, plus road tax (vignette) bought via the official website or at a petrol station.`
    - `notCovered`: `Any receipt that includes unrelated items alongside fuel or road tax (mixed receipts may be refused outright), and vignettes bought through unofficial third-party resellers.`
- **Subheading note / Payout rules list:**
  - `**Document deadline:** Hand in every travel ticket and invoice by the final day of the activity.`
  - `**Full attendance:** Only participants who complete the full activity qualify for travel reimbursement.`
  - `**How we transfer the funds:** Reimbursements are sent in euro by bank transfer as a single consolidated payment per country to your group leader or sending organisation, who then pays each participant directly. If you do not yet know who receives your country transfer, ask our team and we will connect you.`
  - `**After sharing results at home:** Transfers are released once your national group finishes its local dissemination task, which we walk through during the programme. As a guide, each national group shares project outcomes with roughly 20 to 30 people back home.`

#### Section `08` — `#accommodation-and-meals`
- **Heading (`<h2>`):** `Where you stay and what you eat`
- **TOC Label:** `Stay and meals`
- **List:**
  - `**Accommodation:** You stay in a guesthouse or educational centre in shared rooms for 3 to 6 people, typically arranged by gender. Expect simple facilities and potentially limited internet access.`
  - `**Room care and damage:** Keep shared and sleeping spaces tidy during your stay. If carelessness leads to damaged furniture or equipment, you cover the cost of repair or replacement.`
  - `**Quiet hours:** Please keep noise down between 23:00 and 06:00 so everyone can rest.`
  - `**Meals and water:** Three meals a day and drinking water are provided throughout the activity.`
  - `**Allergies and dietary needs:** Let us know about allergies or special diets well before arrival. We make a genuine effort to pass every need to the kitchen, though we cannot guarantee that every specialised diet will be available.`

#### Section `09` — `#safety`
- **Heading (`<h2>`):** `Safety, belongings, and insurance`
- **TOC Label:** `Safety and insurance`
- **List:**
  - `**Personal belongings:** Look after your own things throughout the trip and activity. Orion cannot take responsibility if items are damaged, lost, or stolen, including phones, headphones, laptops, tablets, glasses, sunglasses, photo and video cameras, and other personal devices.`
  - `**Venue access:** Entry to the venue is strictly limited to registered participants and staff.`
  - `**Prohibited items:** Weapons, alcohol, and anything flammable or hazardous are strictly banned on site.`
  - `**Health and travel insurance:** You must hold valid health and travel insurance covering every day of the trip, including outbound and return travel days.`
  - `**Participants under 18:** If you are younger than 18, bring a signed consent form completed by your parent or legal guardian.`

#### Section `10` — `#conduct`
- **Heading (`<h2>`):** `How we treat each other`
- **TOC Label:** `Conduct`
- **List:**
  - `**Zero substances:** Alcohol, drugs, and any other mood-altering substances are prohibited for the full duration of the activity.`
  - `**Smoking areas:** Smoking is permitted only in clearly designated outdoor spaces.`
  - `**Everyday respect:** Treat every participant and staff member with care, look after the venue, show up on time, and take part actively in every session.`
  - `**If rules are broken:** A first breach leads to a formal warning (and if you are under 18, we also inform your parents or sending organisation). A second breach can result in being sent home early, and you pay for your own return journey.`

#### Section `11` — `#after-the-activity`
- **Heading (`<h2>`):** `After the activity and media consent`
- **TOC Label:** `After the activity`
- **List:**
  - `**Reports and surveys:** Complete the individual participant report sent by the European Commission along with our own evaluation questionnaires.`
  - `**Community sharing:** Put what you learned into action by sharing the project results back in your local community.`
  - `**Privacy and personal data:** Photos, videos, and personal information are handled in line with our [Privacy & Data Protection notice](/privacy) and the GDPR (Regulation (EU) 2016/679). We ask for your permission before publishing images of you, and you are free to withdraw that consent later.`
  - `**Twice-signed media consent:** Every participant signs photo and video consent twice: once when confirming their place, and once inside the participation declaration. If you would rather not appear in published photos or videos, tell our team and we will blur your face.`
- **Note block (`Questions or consent withdrawal`):** `Write directly to [zeid@orionyouth.eu](mailto:zeid@orionyouth.eu) if you want to ask about a rule, access or erase personal data, or withdraw photo consent.`

### 3.4 Closing Related-Links Strip & `#eu-funding` Band

- **Closing hairline strip (on `#F7F5F0`):**
  - Left: `Questions about these terms?` / `Reach Orion Fiatalok Informális Csoportja directly at zeid@orionyouth.eu.`
  - Right inline links (no cards, no dots): `Privacy & Data Protection` (`/privacy`), `Projects & Open Calls` (`/projects`), `Partner With Us` (`/partners`), `Contact & FAQ` (`/contact`).
- **`#eu-funding` Midnight Navy Band (`#0B132B`, `scroll-mt-[calc(var(--orion-nav-h)+1.5rem)]`, `print:bg-[#0B132B] print:[print-color-adjust:exact]`):**
  - Emblem: `<Image src="/eu-cofunded-white.png" alt="Co-funded by the European Union" width={300} height={48} className="h-9 sm:h-10 w-auto" />`
  - Heading (`<h2 id="eu-funding-heading">`): `Co-funded by the European Union`
  - Exact official EACEA disclaimer: `Funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the European Education and Culture Executive Agency (EACEA). Neither the European Union nor the granting authority can be held responsible for them.`

### 3.5 Distinctiveness Check vs Cloud Five Source

| Aspect | Cloud Five Source | Orion Remake |
| :--- | :--- | :--- |
| **Voice & Framing** | Second-person checklist fragments inside short bullets under "Operating Principles" | Warm, grounded editorial handbook authored by Orion Fiatalok Informális Csoportja (Debrecen, Hungary) with clear institutional scope and infopack cross-reference |
| **Structure** | Flat single-column bullet list | Hero metadata aside -> 5-row hairline "At a glance" ledger -> sticky scrollspy TOC + open `max-w-[68ch]` editorial article with 2-column activity comparison and 3-row travel-mode breakdown -> related links -> `#eu-funding` band |
| **Headings** | `In short`, `What we organise`, `Who can take part, and how we choose`, `Getting your travel money back`, `How we behave` | `At a glance`, `What we run`, `Who can join and how we choose`, `What you take away`, `Funding and personal expenses`, `Planning your trip`, `Getting your travel money back`, `Where you stay and what you eat`, `Safety, belongings, and insurance`, `How we treat each other`, `After the activity and media consent` |
| **Sentence Construction** | Verbatim phrases rewritten completely throughout while preserving 100% of numeric limits, legal terms, receipt rules, luggage rules, quiet hours, liability lists, consent flow, and conduct steps | Zero verbatim sentence overlap beyond statutory EU disclaimer and standard programme nouns (`Youthpass`, `Erasmus+`, `FlixBus`, `Google Maps`, `Regulation (EU) 2016/679`) |

---

## 4. Verification & Test Plan

### 4.1 Automated Tests (`src/components/terms/__tests__/Terms.test.tsx`)

1. Renders `<h1>` named `/Terms and conditions/i`, and verifies **single `<h1>`** and **zero skipped heading levels** (`h1 -> h2 -> h3`, never jumping two levels).
2. Verifies **all 5 At-a-glance rows** are visible immediately and link to valid `#section-id` targets in the DOM.
3. Verifies **all 11 sections are immediately readable** without clicking any accordion toggle, covering every critical Cloud Five factual detail:
   - `13 to 30` (youth exchanges) and `16` / `no upper age limit` (training courses)
   - `no participation fee` and `double funding`
   - `one additional cabin bag` / `same transaction`, `checked-in luggage`, `meals bought on board`
   - `FlixBus` standard backpack + larger travel bag
   - `3 participants`, `7 L / 100 km`, `Google Maps`, `official website`, `petrol station`, mixed receipts refused
   - `final day of the activity`, `euro`, `one` / `single consolidated payment per country`, `20 to 30 people`
   - `3 to 6 people`, `23:00` and `06:00`, `3` / `Three meals a day`
   - `phones`, `headphones`, `laptops`, `tablets`, `glasses`, `sunglasses`, `cameras`
   - `under 18` / `younger than 18` signed parent or legal guardian consent
   - `Alcohol`, `drugs`, `mood-altering`, `outdoor spaces`, warning + sent home at own expense
   - `European Commission`, `twice`, `blur your face`, `withdraw`, `Regulation (EU) 2016/679`
4. Verifies TOC landmark `<nav aria-label="On this page">` has exactly 11 anchor links whose `href` fragments resolve to real `<section id="..." tabIndex={-1}>` nodes.
5. Verifies internal links point exclusively to valid Orion routes (`/`, `/privacy`, `/projects`, `/partners`, `/contact`, `/open-calls/the-financial-blueprint/infopack`, `mailto:zeid@orionyouth.eu`), and zero links reference `cloudfive.eu`.
6. Verifies `#eu-funding` section contains `<img alt="Co-funded by the European Union">` and exact EACEA disclaimer wording.
7. Anti-cliché checks: `container.textContent` contains **zero** em dashes (`—`) and **zero** middle dots (`·`).

### 4.2 Existing Suite & Build Commands

Run sequentially after Phase 2 merges:
1. `npm test` (verifies both `Terms.test.tsx` and `Footer.test.tsx` pass alongside the full Vitest suite)
2. `npx tsc --noEmit` (strict TypeScript validation across both partitions)
3. `npm run lint` (ESLint check, including `react-hooks` rules inside `TermsToc.tsx`)
4. `npm run build` (Next.js production build verifying Server/Client boundary and static route generation for `/terms`)

### 4.3 Live DOM & Visual Verification (`375px`, `768px`, `1440px`)

- **375px (mobile):** Zero horizontal overflow (`scrollWidth <= innerWidth`), stacked `#at-a-glance` hairline ledger, collapsed `<details>` `"Jump to a section"` opens cleanly and auto-closes upon tapping a section link, activity comparison and travel-mode rows stack cleanly, `#eu-funding` emblem fits cleanly with no clipping.
- **768px (tablet):** Comfortable reading measure, mobile `<details>` jump bar still active below `lg`, footer links clear and legible.
- **1440px (desktop):** Sticky `TermsToc` tracks cleanly beneath `--orion-nav-h` while scrolling, active link displays `2px` `#E35619` left border + `font-semibold` `#0B132B` text + `aria-current="true"`, keyboard `Tab` shows crisp `#E35619` `:focus-visible` outline (NOT off-white `#F8F9FA`) on `#F7F5F0`, and clicking `/terms#eu-funding` from the footer EU emblem scrolls neatly clear of the sticky navbar.
- **Print preview (`Ctrl+P`):** Navbar, footer, `MotionTrailDivider`, and `TermsToc` hidden; `#terms-hero` prints dark-on-white; all 11 sections print open; `#eu-funding` preserves dark navy fill and legible EU flag + white text.
- **Footer check:** Confirm `Terms & Conditions` (`/terms`) and the EU emblem (`/terms#eu-funding`) are both visible, keyboard-focusable, and resolve directly to the updated page and anchor.
