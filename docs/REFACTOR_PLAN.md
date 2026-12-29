# IMETS refactor plan

Status (updated 2026-12-29): **Phases 1–6 done and deployed** (`refactor/foundation` went to `master` and the VPS on 2026-12-17; backend hardening and the CRM split on 2026-12-21; performance work 2026-12-21). What is still open is listed in the unchecked items below and in §9 (decisions for the owner), not as unfinished phases. Live fixes go on `master` and are deployed from there. The audit sections below describe the code as it was before the refactor.
Branch: `refactor/foundation` (frontend). Backend work, if approved, gets its own branch in `back-metsedu-july2026`.
Audit date: 2026-12-15. Every number below was measured from the repository on that date unless marked **not measured**.

---

## 1. What the project is

| | Frontend | Backend |
|---|---|---|
| Repo | `front-imetsedu-july2026` (`master`) | `back-metsedu-july2026` (`main`) |
| Stack | Next.js 16.2.9 (App Router, webpack), React 19.2, Tailwind 4, shadcn/Radix, next-intl (en default / ar prefixed), Zustand, react-hook-form + zod, TanStack Table, Tiptap, dnd-kit | NestJS 10, Mongoose/MongoDB, Passport/JWT, Swagger, Jest |
| Size | 1,155 TS/TSX files, 154,056 lines; 227 pages, 28 layouts, 13 route handlers | 523 TS files, 50,562 lines; ~50 feature modules |
| Hosting | VPS 72.62.92.120 (pm2) | same VPS |

**Decision: keep both frameworks.** Nothing found blocks the goals, so no migration is proposed.

### Architecture as it is today (already decent — preserve)

- UI → `@/lib/dal/*` → `@integration/services/*` (live API) or legacy `@/lib/db/*` mock. One `Result<T>` shape.
- Component layers: `components/ui` (shadcn) → `components/shared` → `features/<domain>/components` → thin route files.
- Design tokens already exist in `src/app/globals.css` (oklch, light/dark, radius, shadow scale, charts, sidebar).
- Guard scripts already run in `prebuild`: geo-doorway guard, title-length test, i18n key generation; plus `check:alt`, `check:raw-keys`, `check:i18n`, `audit:seo`.
- ISR with tag revalidation (`/api/revalidate`), image host allow-list, AVIF/WebP, security headers (HSTS, nosniff, referrer, permissions).
- Auth/role gate in one place (`src/proxy.ts`), permission guard in `src/lib/permission-guard.ts`.

These are the foundation; the refactor builds on them rather than replacing them.

---

## 2. Baseline

| Check | Result |
|---|---|
| Frontend `tsc --noEmit` (strict) | **Pass, 0 errors** |
| Frontend `eslint` | See §2.1 |
| Frontend production build (`master`, 2026-12-15) | **Pass.** 681 s on this machine (slow: Jest was running at the same time). 499 pages generated; route table 75 SSG + 6 static + 59 dynamic (almost all admin). Prebuild guards passed (geo, titles 7/7 + 2 live-only skipped, i18n keys). |
| Frontend tests (before Phase 2) | 2 Node test files + 6 check scripts. No component or end-to-end tests. |
| Smoke tests (new, Phase 2) | **76 tests, all passing** against the live public site (desktop 1280 + mobile 375): 17 public pages, course detail, catalog, locale/RTL, sitemap/robots/301s/security headers, role gating, login error path, landing lead form (backend mocked — no real leads created). |
| Backend tests | **4 suites, 20 tests, all passing** (`access`, `learning`, `region-pricing`, `orders.idempotency`). |
| Client JavaScript | 471 chunks, **8,892 KB raw / 2,818 KB gzip** in total (all routes). Largest chunks (gzip): 136 KB, 76 KB, 61 KB, 59 KB, 58 KB (framework), 58 KB, 55 KB. Per-page first-load size is not reported by this Next/webpack build; it is read from Lighthouse instead. |
| Lighthouse, live site, 2026-12-15 | See §2.2. |
| Screenshots | 35 pages × 3 widths (375 / 768 / 1280) captured from production into `e2e/.out/before-live` (git-ignored, regenerate with `npm run e2e:capture`). |
| Accessibility | Lighthouse accessibility 89–100 (§2.2). No manual audit yet. |
| Secrets in tracked code | Pattern scan of the frontend working tree: **no matches**. `.env*` is git-ignored and untracked; backend tracks only `.env.example`. **Git history was not scanned.** |

### 2.1 ESLint baseline

`npm run lint` **fails on `master` today**: 350 errors and 87 warnings across 1,166 files, all pre-existing.

| Rule | Count |
|---|---|
| `@typescript-eslint/no-explicit-any` (error) | 330 |
| `@typescript-eslint/no-unused-vars` (warning) | 70 |
| `react-hooks/set-state-in-effect` (error) | 19 |
| `@typescript-eslint/no-unused-expressions` (warning) | 8 |
| `@next/next/no-img-element` (warning) | 4 |
| other | 6 |

Worst files: `integration/services/students/students.service.ts` (27), `integration/services/leads/leads.service.ts` (20), `lib/student/map-portal.ts` (18), `integration/services/invoices/invoices.service.ts` (16), `lib/crm/map-lead.ts` (15), `lib/finance/map-finance.ts` (15).

Because "make lint pass" is its own project, Phase 2 adds a **ratchet** (`npm run lint:ratchet`): the per-rule count in `scripts/lint-baseline.json` may only go down. New code cannot add lint problems; the baseline is lowered as areas are cleaned.

### 2.2 Lighthouse baseline (live site, 2026-12-15)

Run locally with Lighthouse via a temporary `npx` install against the public pages (default mobile throttling; desktop preset). Single run per page — expect ±5 points of noise. Targets from the brief: LCP < 2.5 s, CLS < 0.1, TBT-related INP < 200 ms, mobile performance ≥ 90.

| Page | Form | Perf | A11y | Best-pr. | SEO | LCP | CLS | TBT | Page weight |
|---|---|---|---|---|---|---|---|---|---|
| `/` | mobile | **58** | 100 | 77 | 100 | **4.8 s** | 0 | **930 ms** | 1,092 KiB |
| `/` | desktop | 93 | 100 | 77 | 100 | 1.4 s | 0.002 | 60 ms | 1,843 KiB |
| `/courses` | mobile | **68** | 95 | 77 | 100 | **4.1 s** | 0 | 670 ms | 1,119 KiB |
| `/courses` | desktop | 95 | 89 | 77 | 100 | 0.9 s | 0 | 0 ms | 1,615 KiB |
| `/courses/cphq-preparation` | mobile | 82 | 96 | 77 | 100 | 2.4 s | 0 | 520 ms | 1,005 KiB |
| `/courses/cphq-preparation` | desktop | 96 | 96 | 77 | 100 | 1.1 s | 0 | 0 ms | 1,445 KiB |
| `/lp/mix/cphq` | mobile | **67** | 95 | 77 | 100 | 2.4 s | **0.269** | 500 ms | 3,233 KiB |
| `/lp/mix/cphq` | desktop | 82 | 95 | 77 | 100 | 1.1 s | **0.126** | 0 ms | 3,746 KiB |
| `/blog` | mobile | 83 | 98 | 77 | 100 | 2.2 s | 0 | 520 ms | 1,097 KiB |
| `/blog` | desktop | 94 | 98 | 77 | 100 | 1.3 s | 0 | 10 ms | 1,598 KiB |

What the reports point at (to be confirmed with deeper profiling in Phase 5):
- **Main-thread JavaScript is the mobile problem**, not images: TBT is 500–930 ms on every page. On the home page one shared app chunk (`3794-…js`, 217 KB raw) costs ~1.4 s of script time, Google Analytics ~0.4 s, Clarity ~0.26 s.
- **Best practices 77 on every page**: third-party cookies (8, from the Meta/Google/Clarity trackers) and a browser inspector issue.
- **Landing page CLS 0.269 (mobile) / 0.126 (desktop)**: two shifts of ~0.13 each on the Arabic landing root (`<div dir="rtl" class="bg-white pb-24 …">`) — fails the 0.1 target.
- **`/courses` accessibility 89 on desktop**: colour contrast, small tap targets, ARIA attribute and label/name mismatch failures.
- The home and catalog LCP (4.8 s / 4.1 s) is the second mobile gap; the LCP element was not captured in the report.


---

## 3. Findings, ranked by impact and risk

Impact = how much it hurts maintainability, speed, security or users. Risk = chance a fix breaks something live.

### High impact

**F1. The public marketing pages ignore the design system.** *(impact high / risk medium)*
- 1,119 hard-coded hex colors and 788 arbitrary Tailwind colors (`bg-[#0b3fa8]`) in `src/`; 1,051 arbitrary pixel/rem values.
- The app has **two unrelated palettes**: the token palette (indigo `oklch(0.52 0.23 264)`, theme color `#1111D4`) and a landing-page palette (navy `#0b3fa8` / `#0a2f7a` / `#051a4a` + gold `#f4c430`) repeated by hand in `lp/*`, `arab/*` and `about`.
- Worst files: `lp/mix/quality-diploma` (61), `about` (47), `lp/mix/cphq2` (47), `arab/mix/cphq` (36), `lp/mix/cphq` (35).
- The admin can change `--primary` from Site Settings, but landing pages never follow it.

**F2. 22 landing pages, many are near-copies.** *(impact high / risk high — they carry live ad traffic)*
- Shared-code measure (8-line windows): `lp/mix/cphq2` ↔ `lp/mix/quality-diploma` 213; `arab/mix/cphq` ↔ `lp/mix/cphq` 200; `free-lecture-cphq` ↔ `free-lecture-cphq-arab` 152; `cphq` ↔ `healthcare-licensing` 58.
- Pages run 330–640 lines each. The eight `free-lecture-*-arab` pages (130–147 lines) already prove a data-driven template works (`free-lecture-arab-landing.tsx`).
- Every page must keep its URL, tracking events, form wiring and copy exactly.

**F3. Oversized, multi-purpose files.** *(impact high / risk medium)*
- Frontend: 55 files over 500 lines, 10 over 800, 7 over 1,000. Largest: `marketing/lib/course-content.ts` 2,694; `admin/whatsapp-marketing.tsx` 1,659; `courses/[slug]/page.tsx` 1,397; `orientation/sales-orientation.ts` 1,196; `orientation-editor.tsx` 1,181; `course-detail-sections.tsx` 1,166; `campaign-wizard.tsx` 1,005.
- Backend: `crm/crm.service.ts` **3,955 lines** (144 `any`), `student-portal.service.ts` 1,609, `whatsapp.service.ts` 1,527, `groups.service.ts` 1,013.

**F4. Backend security hardening gaps.** *(impact high / risk medium — needs a backend deploy)*
- No `helmet`, and **no rate limiting anywhere** (no throttler) — login, register, forgot-password and every public lead/form POST are open to brute force and spam.
- `app.enableCors()` with no origin list (any site may call the API from a browser).
- JSON and form body limit set to **2,000 MB** (memory-exhaustion risk; uploads should use their own limit).
- Swagger Basic-Auth falls back to `admin` / `admin123` when `SWAGGER_USER/PASSWORD` are unset. **I did not read the production environment**, so I cannot say whether it is set — please confirm.
- From an earlier audit (memory, not re-verified today): the VdoCipher secret was readable through the public `GET /general-settings`; it should be rotated and removed from that response. **Rotating it is yours to do.**

**F5. Content-integrity gap on live landing pages.** *(impact high / risk: legal & trust)*
- **Status 2026-12-16:** the offer pages no longer show the invented review cards or rating (removed at the owner's request), and the faculty and alumni sections are not on them. **Still open:** named testimonials written in code on the free-lecture pages, `/lp/cphq` and `/lp/free-courses`. The two lines below are the original audit.
- The ESLint config itself records that `student-review-cards.tsx` (5 invented named reviews with stock portraits), `healthcare-faculty-section.tsx` (invented faculty, placeholder LinkedIn links) and `alumni-section.tsx` (6 invented alumni) are still used by `/lp/mix/cphq`, `/lp/mix/cphq2`, `/arab/mix/cphq`, next to a hard-coded "96% recommend · 52 reviews".
- The same fabricated content was already removed from course pages. Presenting invented testimonials as real is a consumer-protection and credibility risk for a medical school. **I will not change this without your decision** (see §9).

### Medium impact

**F6. Duplicated UI and logic.** Besides landing pages: `admin/whatsapp-automation-builder` ↔ `marketing-admin/automation-builder` (104 shared blocks); `add-category-form` ↔ `add-subcategory-form` (57); the whole `admin/crm/leads/*` route set is duplicated under `staff/leads/*`; `file-upload` ↔ `image-upload`; `important-links-tab` / `whatsapp-tab` / `links-hub`; `reset-password` / `set-password` / `accept-invitation`.

**F7. Eight separate lead forms.** `simple-lead-form`, `cphq-lecture-form`, `contact-form`, `free-exam-form`, `partnership-form`, `become-form`, `course-apply-form`, `author-application-form` — same job (collect, validate, post, track, thank-you), different code. Server-side validation on the backend DTOs exists (`ValidationPipe` whitelist), but each form validates differently on the client.

**F8. Content and data baked into code.** `course-content.ts` (2,694), `sales-orientation.ts` (1,196), `policy-content.ts` (647), `navigation.ts` (671), plus 192 KB / 244 KB message catalogs. Course content is already DB-first with the bundled copy as fallback (see project notes); the rest is still code.

**F9. Types.** Strict mode is on and `tsc` is clean, but there are 247 explicit `any` in the frontend (concentrated in the `lib/*/map-*.ts` mappers) and 417 in the backend; 80 lint/ts suppressions in the frontend, 20 in the backend.

**F10. Missing loading / error states.** Across 227 pages: **0 `loading.tsx`**, 1 `error.tsx`, 2 `not-found.tsx`. A slow API call shows a blank wait; an error falls to the global boundary.

**F11. Client-heavy tree.** 396 of 1,155 files (34%) are `"use client"`, including every auth page. Impact on shipped JavaScript is **not measured**; needs the bundle analyzer.

**F12. Third-party scripts.** Meta Pixel, Google Analytics and Microsoft Clarity are mounted in the root layout for every route, including admin. Loading strategy was not measured.

### Lower impact / hygiene

**F13. Repository hygiene (frontend).** Tracked but shouldn't be: `dev-server.log`, three Office lock files (`business-documents/~$_*.docx`), `instructions.md`. **Two lockfiles** (`package-lock.json` and `pnpm-lock.yaml` + `pnpm-workspace.yaml`) — installs can resolve differently. No Prettier, no `.editorconfig`, no CI (`.github` absent), no pre-commit hook.

**F14. Dependencies.** `next-themes` is listed but **never imported** (candidate for removal; to be re-verified before deleting). `xlsx@0.18.5` is used for importing/exporting spreadsheets in 4 places; that npm version is the last one published to npm and has known advisories (prototype pollution, ReDoS) when parsing untrusted files — to be confirmed with `npm audit`; replacing it is a new-dependency decision for you. Everything else flagged by the scan is a type/peer package that is needed.

**F15. Raw `<img>` and inline styles.** 56 raw `<img>` (about 20 are inside email-HTML strings, where it is correct; the rest need review) vs 31 `next/image` imports; 164 inline `style={{}}` (24 in the invoice editor, where values are user-driven and legitimate).

**F16. Frontend security notes (design-level, not quick fixes).** Session cookie `imets_token` and the refresh token in `localStorage` are readable by JavaScript, so any XSS would expose them; there are 8 `dangerouslySetInnerHTML` uses to audit; there is no Content-Security-Policy header. These are real but change the auth model — listed for awareness, **not** part of the refactor unless you ask.

---

## 4. Target structure

The current layout is already feature-based, so the target is an **evolution, not a rewrite**:

```
src/
  app/[locale]/…           thin route files only: fetch via DAL → render a feature/page template
    style-guide/           NEW — internal, noindex, excluded from sitemap + robots
  components/
    ui/                    primitives (shadcn) — variants + all states documented
    patterns/              NEW — repeated page patterns: Section, Container, PageHero, CtaBand,
                           FaqList, PricingCard, ReviewCard, StatBar, LeadForm, EmptyState, Alert
    shared/                domain-agnostic composed widgets (as today)
    layout/                shells (admin) — public header/footer move here from features/marketing
  design/                  NEW — tokens + docs
    tokens.css             colors, type, spacing, radius, shadow, z-index, motion, breakpoints
    marketing-theme.css    the landing palette expressed as tokens (navy/gold) — scoped, not hex per page
  features/<domain>/
    components/  lib/  data/  hooks/  types.ts
  content/                 NEW — structured data moved out of components
    landing/<slug>.ts      one definition per landing page (22 → 1 template + 22 data files)
    faq/  pricing/  menus/
  lib/                     dal, seo, utils (as today)
  integration/             vendored API client (untouched)
```

Rules: a feature may import `components/*` and `lib/*`, never another feature's internals; route files contain no business logic; no raw hex or arbitrary color classes outside `design/`.

---

## 5. Component inventory

| Layer | Today | Plan |
|---|---|---|
| `ui/` | 24 primitives: avatar, badge, button, card, checkbox, command, confirm-modal, dialog, dropdown-menu, form, input-group, input, label, popover, scroll-area, select, separator, sheet, skeleton, sonner, switch, table, tabs, textarea, tooltip | Audit variants and states (hover, focus, disabled, loading, error). Add **Alert**, **Spinner**, **EmptyState**; fold `confirm-modal` into `Dialog` variants. |
| `shared/` | 25: data-table, rich-text-editor, sortable, multi-select, searchable-select, image/file upload, kpi/stat cards, page-header, permission-gate, smart-image, vdocipher-player … | Merge `file-upload` + `image-upload`; merge `kpi-card` + `stat-card` if identical in use. |
| `features/marketing/components` | ~85 components; 40 raw `<button>` | Move generic ones (hero, FAQ, review card, CTA, counters) to `patterns/`; replace raw buttons with `Button`. |
| Lead forms | 8 variants | One `LeadForm` driven by a field config + shared zod schema + one tracking hook. |
| Modals | `dialog`, `confirm-modal`, `lead-form-modal`, `course-apply-dialog` | One `Dialog` API, thin wrappers. |
| Landing pages | 22 hand-built pages | One `LandingTemplate` + per-page data. |

---

## 6. Design-system proposal

- **Source of truth:** keep Tailwind 4 `@theme` + CSS variables (already in `globals.css`); split into `design/tokens.css`. Add the missing scales: typography (display/heading/body/caption, Arabic line-height), z-index, motion (durations + easing + reduced-motion), breakpoints; spacing stays on the Tailwind scale.
- **Brand:** keep logo, indigo primary and the navy/gold landing look. Express navy and gold as tokens (`--brand-navy-*`, `--accent-gold`) so landing pages stop using hex; the Site Settings `--primary` override then reaches them too.
- **Conflict resolution:** primary actions and app chrome use the indigo token; the gold accent is reserved for marketing CTAs. *This changes how live ad pages look slightly, so it is a decision for you (§9) — the default is to match today's landing colors exactly via tokens, with no visual change.*
- **RTL/LTR:** use logical properties (`ms-*`, `ps-*`, `start-*`) in new components; verify every pattern in both directions in the style guide.
- **Style guide:** `/[locale]/style-guide`, `robots: noindex`, disallowed in `robots.ts`, absent from the sitemap, showing every token and component state in LTR and RTL.

---

## 7. Ordered steps (progress checklist)

Tick items as they land so a new session can resume here. Every step = small commit on `refactor/foundation`, verified before the next. **No deploy without your approval.**

### Phase 2 — Safety net
- [x] Record baselines: clean local build + bundle sizes, Lighthouse, screenshots of 35 pages × 3 widths (§2)
- [x] `typecheck` script, `lint:ratchet` (baseline in `scripts/lint-baseline.json`), Prettier + `.editorconfig` (configured; **no existing file reformatted** — format only the files you touch: `npm run format -- <paths>`)
- [x] Playwright (dev-only, uses installed Chrome) with 76 smoke tests: 17 public pages, course detail, catalog, locale/RTL, sitemap/robots/301s/security headers, role gating, login error path, landing lead form (backend mocked)
- [x] Visual-regression tooling for the 22 landing pages + 13 key pages: `npm run e2e:capture -- <label> [baseUrl]`, `npm run e2e:diff -- <baseline> <current> [max%]`
- [x] Removed tracked junk (`dev-server.log`, `~$*.docx`), dropped the pnpm lockfile + workspace file (npm is what the scripts and the server use)
- [ ] Not covered yet: checkout/payment flow (needs a payment-provider test mode — will be added with Phase 4 pages that touch it), logged-in admin/student journeys (need a seeded test account on a non-production backend)

### Phase 3 — Design system
- [x] Marketing palette as tokens: `--brand-blue/navy/navy-deep/ink/gold/gold-dark`, `--whatsapp` (exact current hex; verified rendering identical). Kept in `globals.css` rather than a split `design/tokens.css`: the file is ~330 lines and a split adds an import indirection for no gain.
- [x] `--info` token (it was referenced by 5 files but never defined). **Visible side effect, deliberate:** admin `KpiCard intent="info"` (~20 cards), the blog "info" callout (the default callout variant) and the blog "info" category colour used to render uncoloured and now render blue as designed.
- [x] Existing Button/Input/Card/Badge/Skeleton already have variants and states; added Badge `success`/`warning`/`info` (6.3–8.0:1 contrast), plus new `Spinner`, `Alert`, `EmptyState`.
- [x] Layout/pattern: `Container`, `Section`, `SectionHeading`, `FaqList` (JSON-LD generated from the same items it renders).
- [x] Style guide at `/style-guide` and `/ar/style-guide`: noindex,nofollow, disallowed in robots.txt (both locales), not in the sitemap. Checked locally in LTR and RTL.
- [ ] Not built, by design: `PageHero`, `CtaBand`, `PricingCard`, `ReviewCard`, `LeadForm`. They are extracted in Phase 4 from the real pages they come from (4.1 LeadForm, 4.2 landing template), because designing them in the abstract is how unused components get made.
- [ ] Known a11y gap left alone: the existing `Badge` `destructive` variant is 4.0:1 (needs 4.5:1). Fixing it changes every red badge in the admin, so it needs a go-ahead.
- [ ] Nothing migrated to the new components yet: no existing page uses them. Migration happens page by page in Phase 4, with the screenshot diff as the gate.

### Phase 4 — Architecture and clean code (one page/area at a time, verify each)
- [x] 4.1 Landing lead forms onto shared code. **Scope corrected: not "8 forms → 1".** The four landing capture forms (`FreeExamForm`, `CourseApplyForm`, `CphqLectureForm`, `SimpleLeadForm`) differ in language, fields, validation rules and what happens after submit (success card vs storing data and redirecting), so one form would be a redesign. Instead the identical parts were extracted: `useLeadCapture` (capture + view/click tracking + Meta browser event with the same event id for CAPI dedup), `FormField`, `LeadSuccessCard`, `LeadSubmitButton`, `EMAIL_RE`/`digitsOnly`. Each form keeps its own fields and copy. Out of scope by design: `CourseApplyDialog` (writes straight to the CRM, no tracking), `BecomeForm`, `PartnershipForm`, `AuthorApplicationForm` (long applications). Verified: 20 characterization tests identical on live (before) and on a local production build (after); screenshot diff vs live: 101 of 105 pixel-identical, including all 22 landing pages. The other 4 (`blog` ×3, desktop `home`) differ only in image compression, never in layout, colour or text: on this machine the local image optimizer times out on large upstream PNGs (one blog image is 5.9 MB; live serves it as 91 KB) and the site falls back to the sharper original. Not a code change; it also shows blog cards serving multi-MB originals whenever the optimizer fails (Phase 5 candidate: cards without `sizes` request 3840 px). One deliberate visual change: the `/free-exam` success card now has the same green tint as the other three. Left different on purpose: the two country lists (Arabic names/18 Arab countries vs English names/11 countries) and the two flag images (different sizes).
- [x] 4.1a **Test-isolation fix (found while doing 4.1).** `captureLead` in the DAL also POSTs to `/landing/newsletter`, and landing pages POST a view to `/landing/pages/track`. The e2e helper only blocked third-party trackers, so test runs against production created real newsletter signups (`test.visitor@example.test`, at least 11 logged) and recorded landing-page views. `blockTrackers` now stubs both endpoints and **aborts every non-GET request a test has not explicitly mocked**; the screenshot capture does the same. Production cleanup of those test records is the owner's call (see the report).
- [x] 4.2 Landing pages → shared components + data, safest pair first (`free-lecture-cphq` / `-arab`), then `cphq2` / `quality-diploma`, then the rest; pixel-diff gate each. No single `LandingTemplate` was built: section order and several sections differ per page, so each page composes its own.
  - [x] Free-lecture pair: both now use `FreeLectureArabLanding` (already used by 9 course pages), which gained a `dialect` option and a few optional fields. Verified against live: server markup identical on all 11 free-lecture pages (`e2e/visual/dom-snapshot.mjs`), 33 screenshots within 0.008%, 20 lead-form tests pass.
  - [x] CPHQ offer: `/lp/mix/cphq` and `/arab/mix/cphq` were the same 375 lines; now one `CphqCourseOffer`. Verified in both locales: identical markup, same tracked path, screenshots within 0.006%.
  - [x] `cphq2` / `quality-diploma`: shared sections in `features/marketing/components/offer/blue-offer.tsx`, shared copy in `features/marketing/content/cphq-offer.ts` (also used by `CphqCourseOffer`). Pages went from 502/613 lines to about 145/270. Verified against live: identical markup on 8 pages (4 routes × 2 locales), screenshots within 0.01%, same form submissions on 3 routes (all writes intercepted).
  - [x] Remaining landing pages: `lp/cphq`, `lp/healthcare-licensing`, `lp/free-courses`, `lp/partnership`. Shared parts are in `features/marketing/components/landing/` (`hero`, `blocks`, `sections`), the text in `features/marketing/content/landing/`. Page files went from 334–482 lines to 186–218. Verified on local production builds, before and after: 8 pages (4 routes × 2 locales) with identical markup, title, meta, links and JSON-LD; 24 screenshots 0.000% different; both forms on each page send the same requests (writes intercepted); 90 smoke tests pass. The 11 free-lecture pages were already data over one template.
  - **Finding, content unchanged:** `/lp/cphq` gives the "Full program" price as EGP 450 (both languages, the FAQ and the phone bar). The recorded CPHQ course the owner priced is EGP 8,900. To confirm whether these are different products.
  - [x] Live bug fixed at the owner's request: `SimpleLeadForm` sent no dial code for some browser regions (`en-US`, `ar-AE`). **Deployed from `master`** (`3874528`, 2026-12-16) and merged back here; verified on live for all 11 listed codes with writes intercepted. Leads captured before this may lack a country code.
  - **Finding, content unchanged:** `quality-diploma` still says "دفعة يوليو" (July cohort).
  - [x] The outdated "next cohort" line was removed from all four offer pages at the owner's request and **deployed from `master`** (`4561cdb`, 2026-12-16), then merged back here. The `before-live` screenshots of these pages are now out of date: re-capture before diffing them again.
  - [x] The text review cards (names written in code over Unsplash stock portraits) were removed from all four offer pages at the owner's request and **deployed from `master`** (`3371454`), then merged back. `student-review-cards.tsx` is now unused but still holds those placeholder reviews as its default: **do not reuse it as it is**.
  - [x] The hero star rating "٤٫٨ (١٬٣٤٠ تقييم)", written in code, was removed the same way (`388b0e2`).
  - [x] The "50% off" countdown restarted every 7 hours; it now counts down to **15 January 2027, 23:59 Cairo time** (owner's date), shows that date and disappears afterwards (`04f6d7a`, deployed, verified on the public site including the expired state). Change `OFFER_ENDS_AT` in `discount-countdown.tsx` for the next offer.
  - Still on those pages, unverified, written in code (owner to confirm): the stats band (92% first-attempt pass rate, +3,200 practitioners, 15 years).
  - [x] The placeholder graduation-projects section (student name "اسم الطالب") was removed from all four offer pages at the owner's request and **deployed from `master`** (`d5a4c8b`), then merged back here. `graduation-projects.tsx` is now unused and kept for real projects; do not treat it as dead code to delete under 4.9 without asking.
  - **Finding, content unchanged:** the "results of the last free lecture" figures (430 registered / 312 attended / 94 enrolled) are identical on all 11 free-lecture pages, whatever the course. Part of the open decision in §9.
- [x] 4.3 Public pages: home, about, courses, course detail (split the 1,397-line page), blog, careers, contact
  - [x] Course detail: the route file is now 153 lines. Logic in `features/marketing/lib/course-detail/` (view model, FAQs, offers, metadata, JSON-LD, data loading), markup in `components/course-detail/` (hero, enroll card, body, curriculum, cross links, mobile bar) with one file per section under `sections/`. The 1,166-line `course-detail-sections.tsx` is gone, with 6 exports nothing imported (`CourseCareerOpportunities`, `CourseCareerOutcomes`, `CourseWhyChoose`, `CourseLearningJourney`, `CourseComparison`, `CourseDownloads`).
  - [x] Home: featured courses moved to `FeaturedCoursesSection`; the brand hex classes in the files touched are now tokens (same values). The catalog page was already thin (94 lines) and is unchanged.
  - Verified before/after on local production builds: 24 pages (home, catalog, 10 courses × 2 locales) with identical markup (ignoring the colour-class rename), title, meta, canonical links and JSON-LD; screenshots identical except one blog image that had not loaded in the baseline; "Apply" sends the same requests as live (writes intercepted); 90 smoke tests pass. Not exercised: the reviews and instructor sections, which none of the 10 courses renders today (moved as they were).
  - **Finding, content unchanged:** the figures contradict each other: home says 18,000+ professionals / 15+ countries / 38+ faculty / 64+ programs; the course pages say 3000+ graduates / 20+ countries / 50+ experts; 10 courses are published.
  - [x] About: the page is now a list of sections; they live in `features/marketing/components/about/`. Hex colours that have a brand token now use it.
  - [x] Careers: the listing (512 lines) and the job page (346) keep only data loading; sections are in `features/career-hub/components/public/`, filter links and JobPosting JSON-LD in `career-hub/lib/`.
  - [x] Blog article: metadata and structured data moved to `features/blog/lib/`, header and related courses to components. The listing pages were already thin and are unchanged.
  - [x] Contact: already small (61 lines), unchanged.
  - Fixed on the way: job pages were never prerendered, because the build asked the API for 200 openings and it allows 50 (400 error, silently ignored). It now asks for 50.
  - Verified before/after: 81 pages (about, contact, careers with filters and all 7 openings, 54 blog URLs) with identical markup, title, meta, links and JSON-LD; screenshots identical except the two blog listing pages, whose card images load unevenly even between two captures of one build; 90 smoke tests pass.
  - [x] **Fixed at the owner's request, deployed from `master` (`743cff8`, 2026-12-16), merged back here:** the contact form sent nothing (it waited 0.6 s, said "we'll be in touch" and cleared the fields). It now saves the message (`POST /landing/contact`, listed under Admin → Marketing → Messages) and creates a CRM lead. A real message saved end to end has not been checked yet.
  - **Finding, not changed, live today:** the contact page shows the placeholder phone number +966 11 000 0000.
  - Not touched: the `/jobs` application pages added from `master`.
- [x] 4.4 `loading.tsx` / `error.tsx` / empty states for public + admin areas
  - **Failed data is now visible.** Signed-in pages used to turn a failed request into an empty list or zeros. 101 server pages (and 2 already doing it) show `DataLoadError`: a red alert with what failed, a quiet line when the role simply has no access, and a plain message without API details for students and instructors.
  - Error screens (`components/shared/route-error.tsx`) for the public site and each console area, plus `global-error.tsx`. They never print the error message.
  - Loading screens for admin, staff, student, checkout and pay. **Deliberately none above pages that call `notFound()`** (courses, blog, careers, graduates): streaming would answer 200 instead of 404. None on indexable listings either.
  - Empty states: `/instructors` showed a heading and nothing else (the live list is empty today); the shared table's "No results found" is now translated.
  - Verified on local production builds: 103 pages with the API failing (no crash, no browser errors; the ones without the alert read sample data or have their own message); error, loading and permission screens looked at in EN and AR; a staff member without the permission still gets "not found"; public pages identical except `/instructors`; 90 smoke tests pass.
  - **Side effect:** under `admin/`, `staff/` and `student/`, a "not found" or a server redirect now arrives with status 200 (private, noindex pages).
  - **Not checked:** against the real backend with a real login. An endpoint that fails today without anyone seeing it will now show the alert. Click through the console before deploying. Lists fetched in the browser still handle errors their own way.
  - [x] `/student/payment-methods` listed an invented Visa, Mastercard and bank account to every student. Removed with its menu link and sample data at the owner's request and **deployed from `master`** (`236cf6e`, 2026-12-16), then merged back here.
  - **Finding, not changed, live today:** some pages still read the sample data in `lib/db`: `/student/favorites`, `/admin/quizzes`, `/admin/assignments`, `/staff/my-groups` and the instructor area.
- [x] 4.5 Admin: merge duplicated builders and forms; split the files over 800 lines
  - **Merged:** the category and subcategory forms (`taxonomy-form.tsx`); the email and WhatsApp automation builders (canvas, panels and step logic in `components/shared/automation-flow/`); the CRM Office "Links" and "WhatsApp" tabs (`office-links.tsx`); the author-applications and vacancy-applications queues (`components/shared/review-queue.tsx`).
  - **Split:** the six component files over 800 lines (WhatsApp marketing 1,658, orientation editor 1,180, campaign wizard 1,004, email marketing 943, article builder 900, lead detail 893); all are now under 800. `course-content.ts` and `sales-orientation.ts` are still larger: they are content, handled by 4.7.
  - Moved code keeps its old layout on purpose. Running prettier over it pushes files back over 800 lines, and wrapping a line that holds `&amp;` made the Next compiler drop the space before the text (caught by the comparison).
  - Verified against a local mock API, before and after: 194 admin screen states (markup, messages, requests sent) match, except one intended change below. Voice-note recording and the pipeline menu checked separately on the new build; 90 smoke tests.
  - **One visible change:** the category edit button said "Create Category"; it now says "Save Changes", like the subcategory form.
  - **Not checked:** against the real backend with a real login; the stage submenu of the pipeline menu; the dialogs inside the WhatsApp Templates and Campaigns tabs; steps 3–4 of the campaign wizard (their code was not moved).
  - **Findings:** (1) intended, not a bug: the category and subcategory forms have one English FAQ box and save it into both languages. The owner does not want Arabic questions, and `/category/[slug]` shows the English ones on both languages (`master` 2026-12-16, merged here). Not changed, live today: (2) the "Reset" button on those forms does nothing; (3) emptying a field while editing does not clear it; (4) WhatsApp contact search by name never filters; (5) the email campaign wizard throws React error #418 on load (seen on the mock build, cause not looked into).
  - **Follow-up 2026-12-29 (branch `refactor/cleanup-admin-bugs`, local, not deployed):** (2) the Reset button now puts every field back (it was a native `type="reset"` on React-controlled inputs); (3) an emptied icon/headline/SEO/FAQ field is now sent as `""`/`{}`/`[]` when editing, so the server clears it (descriptions are still never sent empty: the API requires them); (4) the CRM Office WhatsApp contacts search matched every contact for a name, because `includes(digits(q))` with no digits is `includes("")`; (5) probable cause only: the wizard's numbers used `toLocaleString()` with no locale, so a browser whose locale is not en-US renders different digits than the server and React reports #418. Now `en-US`. **The #418 was not reproduced, so (5) is unconfirmed.**
- [x] 4.6 `admin/crm/leads` vs `staff/leads`: the eight route files are thin wrappers around `features/crm/components/lead-screens/` (list, detail, new/edit form). Behaviour unchanged.
  - **Finding, fixed afterwards (2026-12-16/17, deployed from `master`, merged here):** the new and edit lead pages had no permission check, the edit page had no ownership check, and the backend did not scope `GET /crm/leads/:id`. The pages now require `crm.leads.create` / `crm.leads.edit` (staff: own leads only), and the backend limits staff to their own leads on the single read, the list and the export, unless their role has the new `crm.leads.view_all`.
- [x] 4.7 Move structured content to `src/content/`
  - **Moved (files copied line for line, nothing retyped):** `marketing/lib/course-content.ts` (2,693 lines of code and copy mixed) is now `content/courses/`: `types`, `shared`, `module-curriculum`, one file each for CPHQ, Hospital Management, CIC and Infection Control, `diploma-shared`, `diploma-extras`, `generic`, and `index` (the old public API, same names). The four landing-page copy files and `cphq-offer.ts` → `content/landing/`; the country and comparison JSON → `content/geo/` and `content/compare/`; `public/lib/policy-content.ts` → `content/policies.ts`. The 12 importers, `eslint.config.mjs` (the fabricated-review guard now covers `src/content/courses/*.ts`), `.prettierignore`, `scripts/titles.test.mjs` and `scripts/check-geo-content.mjs` point at the new paths.
  - **Imports inside `content/courses` end in `.ts`, and `tsconfig.json` has `allowImportingTsExtensions`.** The title-length gate on `prebuild` loads this content with plain Node, which cannot resolve extension-less imports. No other folder does this.
  - **Left where they are, on purpose:** `orientation/lib/sales-orientation.ts` (1,195 lines) is mostly types and the code that merges saved lessons with defaults; its copy is already in `orientation/content/*.json`, so there is nothing to move. `constants/navigation.ts` is the admin sidebar model (permissions and routes), not content. The home FAQ and the labels of the public header and footer menus already come from `messages/`, the footer link list is about twenty lines of routes, and the pricing sheet is the CRM's own screen, so there was no inline copy to move. The orientation and money-pages JSON stay with their features: each has a single loader in the same feature.
  - **Verified:** before/after snapshot of everything `content/courses` returns (9 courses × 2 locales, 176 module-title lookups for outcomes and for topics, rating bars) is byte-identical, run against the real source with Node. Production build passes, including the `prebuild` gates. Compared with the live site over 80 pages (courses and course detail in both languages, all country pages, comparison pages, the four policies, the landing pages): 79 identical in markup once class names are ignored, and 80 identical in title, meta, canonical, hreflang and JSON-LD. The home page differs by one hidden wrapper that comes from 4.3 (it does not import any moved file); the class-name differences come from the colour-token renames in 4.3/4.4.
  - **Not tested:** the lead forms and other writes on the moved landing pages were not submitted (the content did not change, the forms are untouched).
- [x] 4.8 Replace `any` in the mappers with real types, area by area
  - **Done in `src/lib`:** 17 of the 18 mappers (`lib/*/map-*.ts`; `map-quiz` never had one) and the DAL/db files that call them (33 files in all) now have no explicit `any`. Each mapper describes the backend document it reads with local `Raw…` interfaces (every field optional; `unknown` where the shape is not read; casts only at the point of use). `no-explicit-any` errors in `src`: 330 → 159, and `scripts/lint-baseline.json` was lowered to match (total problems 434 → 263). No `@ts-ignore`, `@ts-expect-error` or new `eslint-disable`; one old `eslint-disable` was removed.
  - **Types only, proven:** for each of the 33 files, the JavaScript left after the types are stripped is identical to the committed version (`transpileModule` of old and new, compared), so nothing changed at runtime. `tsc` exit 0.
  - **Small type changes outside the mappers:** `Lead.rawData` is `Record<string, unknown>` instead of `Record<string, any>` (`db/crm.ts`); new `PaymentReceipt` type for `Invoice.paymentReceipt` (`db/finance.ts`); `CurriculumItem.quiz` is `string | { id?, _id?, titleEn?, titleAr? }` (`db/lms.ts`); `mapList` and the DAL `live()` helper gained type-only generics.
  - **Left on purpose (159 `any`):** 115 in `integration/services` and 5 in `integration/types` (the vendored API client, listed as untouched), plus 39 in components and hooks (`features/crm` 12, `app/[locale]` 8, `features/admin` 8, `hooks` 6, others). Those are not mappers.
  - **Honest limit:** the raw types describe what the mappers read, taken from the code; they were not checked against live API responses. Two casts are not strictly true at runtime (receipt `previewUrl`/`name`/`type`/`size` read as defined; course and lead refs that can be a plain id string). Neither changes behaviour, because the code is unchanged.
- [x] 4.9 Remove verified dead code and `next-themes` (only after a repo-wide usage check)
  - **How it was checked:** a script walked every import from the real entry points (Next route files, `proxy.ts`, anything `scripts/`, `e2e/` and the config files load) and listed files nothing reaches: 80 of 1,297. Each candidate was then searched by file name and by every exported name across `src`, `scripts`, `e2e`, `docs`, `messages` and config. There were no unresolved imports and no dynamic `import()` with a computed path.
  - **Deleted (31 files, all unreferenced):** `module-stub`, `theme-toggle`; admin `admin-field`, `broadcasts-table`, `categories-module`, `group-detail`, `invitations-table`, `lms-table`, `roles-module`, `settings-console`, `settings-form`, `settings-panel`, `students-table`, `tags-module`, `users-module`, `whatsapp-templates`; `quick-create-dialog`; CRM `score-widget`; dashboard `announcement-editor`, `kpi-card`, `kpi-grid`, `open-reports-card`, `queue-card`, `sales-overview`, `stats-grid`, `task-board`; `landing-manager`; marketing `schools-section`, `student-review-gallery`; `legal-page`; `staff-profile-form`. Each was the old admin screen that a later route replaced.
  - **`next-themes` removed** from `package.json` and the lockfile (never imported; the app uses its own `theme-provider` shim). Nothing else depends on it.
  - **Kept on purpose:** `graduation-projects.tsx` and `student-review-cards.tsx` (owner decision, see 4.2); `permission-gate.tsx` (documented in `CLAUDE.md`) and `ui/scroll-area.tsx` (generated UI primitive); `app/global-not-found.tsx` (used by `experimental.globalNotFound`), `i18n/request.ts` (loaded by the next-intl plugin) and `types/lucide-icon-node.d.ts` (type declaration) — the script cannot see these three, they are used; all of `src/integration/` (vendored client, 40 unreachable files: dashboard, departments, schedule, student-* services and types) because the plan says it stays untouched.
  - **Not done, needs a decision:** ~170 exported functions and constants that no other file mentions, mostly DAL fetchers and old `lib/db/*` mock getters (`fetchBroadcasts`, `getLeads`, `getTranscript` …). They are small and some may be the planned API for a screen not built yet, so they were not deleted. Removing them is a separate, mechanical pass if you want it.
  - **Done 2026-12-29 (branch `refactor/cleanup-admin-bugs`, local, not deployed), at the owner's request:** a script (AST based, no regex) found 245 exports no other file mentions; 171 are also unused inside their own file. Removed **108** dead declarations (94 + 14 that became dead after the first pass) across 48 files outside `src/integration/`: DAL fetchers in `lib/dal/*`, the old mock getters in `lib/db/*` and the mappers only they used, plus 2 unused home sections and a few helpers; then 38 module-private leftovers those getters were the only users of (mock data arrays, small helpers). `lib/dal/dashboard.ts` ended up empty and was deleted with its entry in `dal/index.ts`. **Kept on purpose:** all of `src/integration/` (vendored client, ~64 dead exports), `GraduationProjects`, `StudentReviewCards` (owner decision), `useFeature` (provider API) and the `YT_*` constants. Also left: 74 exports used only inside their own file (only the word `export` is unneeded). Verified: `tsc` 0 errors; ratchet 255 → 253 (`no-unused-vars` 61 → 59, baseline lowered); `check:i18n` (4 stale keys regenerated), `check:geo`, `test:titles` pass; a clean production build. Not run: the Playwright smoke tests and a click-through of the admin screens (nothing removed was imported, so no screen should change). Rollback = `git revert` of the commit.
  - **Verification:** `tsc` 0; full production build exit 0; `lint:ratchet` improved (unused-vars 67 → 61, `no-img-element` 4 → 2; baseline lowered to 255); `check:i18n` OK; `test:titles` 7 pass. No route was removed, so no page changes. Not tested: opening each admin page in a browser after the build.
- [x] 4.10 **Backend track (separate branch, needs your OK):** helmet, throttler, CORS origins, sane body limits, Swagger credential fallback removal; then split `crm.service.ts` by sub-domain with the existing behaviour pinned by tests first
  - **Part 1, hardening: done on backend branch `hardening/backend-security` (commit `525dfeb`, local only, NOT pushed, NOT deployed).** Nothing here has been run against production.
    - `helmet` (new dependency, justified by F4): CSP off (JSON API; it would break Swagger), `Cross-Origin-Resource-Policy: cross-origin` kept because the sites show files from the API, HSTS left to nginx. Verified headers on a scratch Express app with the same options; `X-Powered-By` is gone.
    - Body limit 2000 MB → **25 MB** (`BODY_LIMIT` overrides). Sized from the largest real JSON: a payment receipt is up to 10 MB as a file, about 13.4 MB inside JSON. Multipart uploads have their own limits and are unaffected. A unit test pins that the default stays above that receipt size.
    - Rate limits: **no new package.** The API already had an in-memory `RateLimitGuard` (used by the job pages, reads nginx's `X-Real-IP`); it moved to `common/guards` and now also covers login (30 per 10 min), register (20/h), forgot-password (10/h), reset-password (20/h), public lead create (120 per 10 min), free-exam lead (60/h), newsletter (30/h), contact (20/h), instructor and author applications and CV upload (20/h), invitation accept (30/h). Limits are per route and per address and are deliberately loose, because many people share one mobile or office address; they bound abuse, they do not stop a determined attacker. Webhooks (Stripe, WhatsApp), page-view tracking and the existing job-page limits are untouched. In memory: a restart clears the counts.
    - CORS: `CORS_ORIGINS` (comma list) restricts browser origins. **Unset keeps today's open behaviour** and logs a warning, because the full list of sites that call the API is not in the code. Turning it on is a config step with the real list.
    - Swagger: the `admin` / `admin123` fallback is gone. The docs are served only when both `SWAGGER_USER` and `SWAGGER_PASSWORD` are set; otherwise they are not mounted. `.env.example` and the README were updated.
    - Tests: 61 pass (was 20 before the earlier CRM tests): new specs for the config helpers and the rate-limit guard. `tsc` 0. One full-suite run showed 4 failures in the job-applications spec under load; that spec passes alone and on the next full run (flaky under parallel load, not changed by this work).
    - **Not tested:** the real app booting with the new `main.ts` (needs the database; I did not start it against production data), and the rate limits through real nginx.
    - **Before deploying:** (1) set `CORS_ORIGINS` on the server with every site that calls the API, or leave it unset; (2) set `SWAGGER_USER` / `SWAGGER_PASSWORD` if you still want the docs (and use a new password, `admin123` was public in the old code); (3) confirm nginx sets `X-Real-IP` for this API; (4) `npm ci` on the server for `helmet`. Rollback = redeploy the previous commit.
  - **Part 2, split `crm.service.ts`: done on backend branch `refactor/crm-service-split` (commits `e8d5fbd` tests, `b7bdbb7` split; stacked on `hardening/backend-security`; local only, NOT pushed, NOT deployed).**
    - **Tests first:** a harness runs the real `CrmService` over an in-memory MongoDB; 441 characterization tests (leads 156, invoices + payments 146, pipelines + dashboard + settings 139) call only the public methods, plus a test that pins all 55 public methods and their parameter counts. Backend suite before the split: 457 CRM tests green (all 6 CRM suites).
    - **Split:** `CrmService` 3,994 → 279 lines, a facade with the same public methods. The work moved to `src/crm/services/`: leads (975 lines), invoices (1,053), invoice PDF (470), payments (598), pipelines (410), dashboard (268), settings (66), scope (69), exchange rates (37), plus `crm.helpers.ts` (150, plain functions). The controller and `recorded/signup.service.ts` are unchanged.
    - **Proof it only moved code:** a script compared every method of the old class with the new files after undoing the known rewrites: 79 of 80 members identical (the 80th is the logger line, which now names its own class). The only edits inside moved bodies are `this.<moved member>` references. The first split run failed 10 tests (helper functions still called each other through `this`); the tests caught it, it was fixed, and all 457 pass again. Then a new test starts the real `CrmModule` through Nest's dependency injection (passes), full backend suite 506 pass, `tsc` 0.
    - **Behaviour was deliberately not changed.** Writing the tests turned up about 70 odd current behaviours (some serious, e.g. `removeAllStaff` deletes super-admins; `removeLead` deletes every user account with the lead's e-mail; the dashboard reads the removed `lead.stage` field so its conversion is 0). Each is pinned by a `KNOWN ODDITY` test and listed in `CRM-Documentation.md` §12 for you to decide; none was fixed in this refactor.
    - **Not tested:** the split service against the live database and real e-mail/PDF output beyond what the in-memory tests assert; no deploy. The WebP→PNG image path in the invoice PDF is not covered by a test.
    - **Branch note:** the graduates session committed `c80f73d` (join-form details) onto this branch because both sessions share one working folder. It is unrelated to this work and sits under my two commits.

### Phase 5 — Performance
- [x] Bundle analysis (done, 2 fixes); client→server conversions (F11) done, small by nature
  - **Method:** two production builds of the same tree, one without and one with the changes; sum the `<script>` files each prerendered page loads (raw and gzip). Single measurement, no noise, but it is build output, not Lighthouse.
  - **Finding 1, whole data layer shipped to public forms:** 13 client components on public pages (contact, apply dialog, lead forms, pay link, view counter...) imported the full `dal` barrel; one object holding every domain, it cannot be tree-shaken, so each form page downloaded ~180 KB of admin/finance/LMS services. Fix: new `src/lib/dal/public.ts` (only the 9 domains public forms use); the 13 files change one import line.
  - **Finding 2, whole Radix package shipped everywhere:** `radix-ui` (umbrella package) is not on Next's barrel-optimisation list, so every page carried ~110 KB of unused primitives (navigation menu, toast, slider, context menu...). Fix: `experimental.optimizePackageImports: ["radix-ui"]` in `next.config.ts`.
  - **Result (raw JS per page, includes the 110 KB legacy-polyfill file that modern browsers skip):** home 948 → 791 KB, courses 1,015 → 857, contact 1,201 → 880, `/lp/mix/cphq` 1,213 → 906 (-25%), gzip 373 → 291 KB. Not yet measured: the effect on TBT/LCP (needs Lighthouse after deploy).
  - **Left as is:** the rest of the shared set is React (195 KB) and Next's client runtime (218 KB), which a framework swap would be needed to shrink. The HTML's inline flight data (~220 KB on the home page) is the page's own markup, nothing oversized in it.
- [x] Client → server conversions (F11)
  - **What the 34 % really is:** 410 files carry `"use client"`. A scan for client files with no state, effect, handler or browser API (outside the admin screens) found 4 that were client for no reason: `course-about` (course page, its "Learn more" modal is a Radix dialog that is already a client component of its own), `lead-form-modal` (booking modal on two landing pages), `student-video-reviews` (video cards) and `page-loading` (loading skeleton for checkout/pay/admin). The directive is removed from all four; behaviour unchanged.
  - **Checked in a browser on a production build:** the booking modal opens on `/lp/mix/cphq2` and the "Learn More" dialog opens on the course page.
  - **Measured (two builds, same method as above):** no change on home, courses, blog, contact (±0.1 KB); landing pages -2 to -7 KB raw (`/lp/mix/cphq` 906 → 904, `/lp/mix/cphq2` 916 → 909). The honest result: these were small components. The 34 % figure said nothing about shipped JavaScript, because the other client files are genuinely interactive (forms, menus, accordions, players, carousels, countdowns, geo-priced cards) and the home page is already composed of server sections.
  - **Not done, and why:** splitting big interactive components into a server shell + client leaf (`course-curriculum` 346 lines, `knowledge-timeline` 254, `reviews-showcase` 450, `public-header` 263): the whole file is the interaction, the saving would be a few KB each and the rewrite touches interaction code with no test net. Worth it only if Lighthouse on the live site shows long main-thread tasks from them.
  - **Note:** `features/marketing/components/graduation-projects.tsx` has no importer today; it is kept on purpose for real projects (owner decision, 4.2).
- [x] Third-party scripts: skip on admin routes. New `PublicOnly` wrapper (`components/analytics/public-only.tsx`) mounts Pixel/GA/Clarity only outside `/admin`, `/staff`, `/instructor`, `/student` (regex tested on 10 paths; verified in a browser that the three trackers still load on a public page). Meta Pixel already loads `fbevents.js` on first interaction (earlier work). GA and Clarity still load `afterInteractive`; deferring them to interaction/idle is NOT done (it would drop PageViews of bounce visits: your call, as with Meta).
- [x] Landing CLS 0.269 (`/lp/mix/cphq`): **fixed 2026-12-21** by deferring the autoplay hero video (`a102338`, live): CLS 0.269 → 0 on mobile (see Phase 6). Before that fix the deploy re-run was unchanged (0.269 mobile, 0.129 desktop), blamed on the lead form and not reproducible in a real throttled Chrome; the real source was inside YouTube's iframe. Still open and separate: an intermittent ~0.12 shift when the Arabic web font swaps in (2 of 9 local runs, 0 of 6 live runs).
- [x] Image pass: audited, nothing to fix in code; 3 unused files deleted.
  - **Static audit of public code** (admin/finance/student screens excluded): every `next/image`/`SmartImage` has width+height or `fill`+`sizes` (2 admin upload previews lack `sizes`, left alone); `priority` is set on 8 hero/header images only; the 12 raw `<img>` left on public pages are deliberate (country flags 20-24 px with width/height and lazy; QR/certificate on the public profile; a lightbox; the graduate card). `SmartImage` already routes every allow-listed host through the optimizer (AVIF/WebP) and falls back to the original file on error.
  - **Measured in a 375 px emulation of the new build** (home, courses, blog): all images come through `/_next/image`; home total 158 KB (hero 60-70 KB), courses 82 KB, blog 132 KB; courses and blog LCP is text, not an image; home LCP is the hero (1.4 s warm on localhost, not comparable to Lighthouse). The hero was fetched twice (750 w and 828 w): an artefact of the emulator's DPR 2.00000003 (375 x DPR = 750.00001), the preload and the `<img>` carry the same `srcset`/`sizes`; not a site bug, no change made.
  - **Deleted** (verified unreferenced in code, content and docs): `public/learning-journey/stethoscope-path.png` (525 KB), `learning-journey-design.png` (261 KB, byte-identical to the `-v2` file in use), `public/reviews/reviews-board.png` (521 KB) + its README (for a /cph page that no longer exists). Saves repo/deploy size only, no effect on page weight.
  - **Found, not image-related, NOT fixed:** the Arabic blog list `/ar/blog` links all 12 English articles to `/ar/blog/<slug>`, which 404 (also on the live site; `[slug]/page.tsx` returns 404 when the article's language differs from the URL locale, and the cards use a locale-prefixing link). The articles open at `/blog/<slug>`. Fix is to link each card with the article's own language; needs your decision because it goes on `master`.
- [x] ISR / tag caching re-checked (4 fixes in the frontend, 1 recommendation for the backend)
  - **How it works today:** public GETs go through Next's data cache (default 300 s unless `revalidate` is given); the backend calls `/api/revalidate` after admin edits to flush tags + pages. Live headers confirm pages are cached (`x-nextjs-cache: HIT/STALE`, `s-maxage=300, stale-while-revalidate`).
  - **Audit of all 235 `api.get` calls:** 40 are public (cached); authed GETs are `no-store` as intended; no public GET carries private data on the server. Three public-looking GETs were still wrong and now use `revalidate: false`: the certificate verification (a revoked certificate would have kept verifying for up to 5 min), the lead-by-phone check, and `/users/me` called with an explicit token (one user's profile in the shared cache; today it only runs in the browser, where the option is ignored, so this is a guard).
  - **Static files from `public/`** (logo, hero photo, partner logos, campus photos) were served with `max-age=0`, so every repeat visit sent a revalidation request for each. New header rule: 1 day + 7 days stale-while-revalidate; verified locally that `/_next/static` stays `immutable`, pages and `robots.txt` are unchanged.
  - **Article OG image** (`/blog/<slug>/og`, used when an article has no cover) was re-rendered on every request (`max-age=0`); now cached 1 h in the browser / 1 day shared.
  - **Found, not changed:** (1) every public page's effective ISR window is 5 min whatever it declares (`revalidate = 600/3600/86400` in the page files), because the shared layout reads data cached for 300 s (categories, site theme): the declared numbers are misleading, the behaviour is fine; (2) `/careers` is rendered per request (`private, no-store`) because it reads `searchParams` for filters; its API data is still cached 15 min; (3) `lib/db/site-settings.ts` `saveTheme`/`saveSiteSettingsDb` read the settings document through the 300 s cache and write it back whole, so a second save inside 5 min would undo the first; nothing calls them any more (the old settings console was removed in 4.9), delete or fix before anyone reuses them.
  - **Backend gap, FIXED and deployed (backend `0d58efb`, in `main`; a spec pins it, `src/revalidation/revalidation-pings.spec.ts`):** the frontend flush endpoint knows the scopes `category`, `instructor` and `review`, but the backend used to never send them. Categories, sub-categories, instructors and student reviews now ping on create, update, remove (and duplicate), so edits reach the public site at once instead of after the 5 min / 1 h timers.
- [ ] Targets: LCP < 2.5 s, CLS < 0.1, INP < 200 ms, Lighthouse mobile ≥ 90. **Status after the 2026-12-21 deploys (live, mobile):** Lighthouse ≥ 90 on home (90, 5-run range 86–92), courses (99), course page (90), blog (97) and the landing page (86–93); CLS < 0.1 everywhere measured. **Not met:** home LCP 3.3 s (target 2.5 s). **Not measured:** INP (needs field data; Search Console Core Web Vitals).

### Phase 6 — Verification and documentation
- [x] Verification of `refactor/foundation` (HEAD `73a5ccd` plus the docs commit), 2026-12-17, on a local production build against the live API:
  - `tsc` 0 errors; `lint:ratchet` 255 = baseline (no rule worse); `test:titles` 7 pass (2 live-only skipped); `test:email` pass; `check:geo`, `check:i18n`, `check:raw-keys` (36 pages), `check:alt` (0 images without alt) all OK; production build exit 0.
  - **90 Playwright smoke tests pass** (desktop 1280 + mobile 375): public pages, course detail, catalog, locale/RTL, sitemap/robots/301s/headers, role gating, login error path, landing lead forms (writes mocked).
  - **Screenshots, 35 pages x 3 widths (375 / 768 / 1280), live site vs this build, captured the same day:** 99 of 105 within 0.5 %. The six that differ: `/blog` x3 (card images load unevenly between any two captures; known since 4.1) and `/instructors` x3 (see below).
  - **`/instructors` differs on purpose:** the live page is empty (no instructor records exist); this build says "Faculty profiles are not available at the moment." with an "Explore Programs" button (the empty states from 4.4).
  - **Console and links:** 43 pages (key pages, all 22 landing pages, course and blog pages, both locales) opened in Chrome: 0 console errors, 0 uncaught exceptions, every page HTTP 200. 189 unique internal links checked: **3 broken, all on the live site too** (see Findings below).
  - `audit:seo` on this build: 0 sitemap problems, 0 header problems, 0 images without alt, 0 raw `<img>`; **6 errors, all "HTML over 250 KB"** (home 505 KB, `/ar` 535 KB, course pages ~480 KB, `/courses` 251 KB, `/ar/courses` 263 KB); unchanged from before the refactor, the 250 KB budget is still undecided (it is mostly inline Next flight data = the page's own content).
- [x] Before / after (frontend; "before" = `master`, which is what is live, "after" = `refactor/foundation`; same counting script on both trees):

| Measure | Before | After |
|---|---|---|
| `tsc` errors | 0 | 0 |
| ESLint problems (`no-explicit-any`) | 437 (330) | **255 (159)**, ratchet enforced |
| Files over 800 lines / over 500 | 10 / 56 | **1 / 47** (the 1 is a content data file, `sales-orientation.ts`) |
| Hard-coded hex colours | 1,286 | 1,095 (-15 %) |
| Arbitrary Tailwind colour classes (`bg-[#...]`) | 928 | 731 (-21 %) |
| Landing pages | 22 hand-built, 330-640 lines each, 200+ shared lines between pairs | shared sections + data, page files 145-270 lines |
| Landing lead forms | 4 forms repeating capture, tracking and field code | one `useLeadCapture` hook + shared field/success/submit pieces |
| Source size (TS/TSX) | 1,175 files, 156,636 lines | 1,271 files, 156,659 lines (flat: code was moved, not deleted; +96 files from splitting, content and tests) |
| Smoke / end-to-end tests | 0 | 90 (+ 7 title tests, email tests, 6 guard scripts) |
| Visual-regression tooling | none | capture + diff at 3 widths, 35 pages |
| Raw JS a public page loads (raw, incl. 110 KB legacy polyfills) | home 948 KB, courses 1,015, contact 1,201, `/lp/mix/cphq` 1,213 | **791, 857, 880, 906** (-17 % to -25 %); gzip `/lp/mix/cphq` 373 -> 291 KB |
| Client JS shipped by public forms (DAL barrel) | ~180 KB of admin code in every form page | 0 (`dal/public`) |
| Analytics on signed-in pages | Pixel, GA, Clarity loaded | not loaded on admin/staff/student/instructor |
| Static files (logo, hero, partner logos) | `max-age=0`, revalidated every visit | 1 day + 7 days stale-while-revalidate |
| Unused images in `public/` | 3 (1.3 MB) | deleted |
| Backend (branch `refactor/crm-service-split`, **not deployed**) | `crm.service.ts` 3,994 lines, 20 tests | 279-line facade + 9 services, **506 tests** (457 characterise CRM behaviour); helmet, rate limits, CORS list, 25 MB body limit prepared |

  - **Not measured, needs a deploy:** Lighthouse (the 2026-12-15 live baseline in §2.2 stands: mobile performance 58-83, TBT 500-930 ms, landing CLS 0.269). A lab run against a local server is not comparable with it. The mobile score and TBT should move with the -17 % to -25 % JS, but that is a prediction, not a result. The landing-page CLS could not be reproduced locally.
  - **Not tested:** signed-in admin/staff/student journeys (no seeded account on a non-production backend), checkout/payment, real form submissions (all writes are intercepted by design).
- [x] **Lighthouse on the live site after the deploy, 2026-12-21** (same method and machine as §2.2; mobile = median of 3 runs, desktop = 1 run; the baseline was a single run, so differences under about 5 points are noise):

| Page | Form | Perf before -> after | LCP | TBT | CLS |
|---|---|---|---|---|---|
| `/` | mobile | 58 -> **76** (72/76/77) | 4.8 -> 4.0 s | 930 -> 390 ms | 0 |
| `/` | desktop | 93 -> 94 | 1.4 -> 1.4 s | 60 -> 10 ms | 0 |
| `/courses` | mobile | 68 -> **86** | 4.1 -> **2.1 s** | 670 -> 400 ms | 0 |
| `/courses` | desktop | 95 -> 97 | 0.9 s | 0 | 0 |
| `/courses/cphq-preparation` | mobile | 82 -> 83 | 2.4 -> 2.3 s | 520 -> 470 ms | 0 |
| `/courses/cphq-preparation` | desktop | 96 -> 96 | 1.0 s | 10 ms | 0 |
| `/lp/mix/cphq` | mobile | 67 -> **65** | 2.4 s | 500 -> **610 ms** | **0.269 (unchanged)** |
| `/lp/mix/cphq` | desktop | 82 -> 89 | 1.1 s | 0 -> 10 ms | 0.126 -> 0.129 |
| `/blog` | mobile | 83 -> **90** | 2.2 -> 2.1 s | 520 -> 290 ms | 0 |
| `/blog` | desktop | 94 -> 95 | 1.3 s | 0 | 0 |

  - Accessibility 89-100 and SEO 100 unchanged; Best Practices still 77 on every page (third-party cookies from the trackers).
  - **Targets from the brief (mobile >= 90, LCP < 2.5 s, CLS < 0.1) are met on:** `/blog` (90), `/courses` LCP, course detail LCP. **Not met:** home (76, LCP 4.0 s), course detail (83), the landing page (65, CLS 0.269). The refactor moved the catalogue and blog a long way; it did not reach 90 on mobile everywhere.
  - **Home is still the weak page.** The same shared script chunk (`3794-...js`) costs about 2.0 s of script time on a throttled phone; Google Analytics 0.35 s and Clarity 0.24 s on top. The Phase 5 plan item "defer GA/Clarity" (owner decision pending) is the next lever.
  - **Landing page CLS 0.269 is real in Lighthouse (3 of 3 runs) but the cause is not found.** Both shifts (0.135 each) are blamed on the lead form near the bottom of the page (about 10,900 px down). In a real Chrome with the same phone size, 4x CPU and slow-4G throttling, and again after resizing the viewport to the full page height (what Lighthouse's screenshot step does), there were **0 layout shifts**. So it is either a Lighthouse measurement artifact or something that only happens in its own run. Nothing was changed for it. Worth checking in field data (Search Console, Core Web Vitals) before spending time here.
  - Raw reports are in the scratchpad of the session (not committed).
- [x] **GA and Clarity deferred, deployed 2026-12-21 (`e093587`).** GA: inline `gtag` stub + `config`, `gtag.js` loads on the first interaction or 8 s after load; Clarity: inline stub, `clarity.js` on the first interaction (same pattern as the Meta Pixel). Events fired earlier (`gaEvent`, leads) queue in `dataLayer`. Tested on a production build and again on the live site in real Chrome: nothing loads before an interaction, scroll or tap loads all three, the 8 s fallback loads GA only, a queued event survives. 90 smoke tests pass. Upper bound measured first by blocking both on the live site: home 76 -> 89, course page 83 -> 95, landing 65 -> 74.
  - **Lighthouse after (live, mobile median of 3; home re-run with 5 more runs):**

| Page | Perf before this change -> after | LCP | TBT | Best Practices |
|---|---|---|---|---|
| `/` | 76 -> **90** (5 runs: 88/86/90/92/92; first 3 were 64/78/91) | 4.0 -> 3.3 s | 390 -> ~100 ms | 77 -> **100** |
| `/courses` | 86 -> **99** | 2.1 -> 1.7 s | 400 -> 80 ms | 100 |
| `/courses/cphq-preparation` | 83 -> **90** | 2.3 -> 2.0 s | 470 -> 320 ms | 100 |
| `/blog` | 90 -> **97** | 2.1 -> 1.8 s | 290 -> 140 ms | 100 |
| `/lp/mix/cphq` | 65 -> **62** (61/62/72) | 2.5 s | 610 -> 650 ms | 96 |

  - Desktop: courses 100, course page 100, blog 99, home 88 (was 94; single run, LCP 1.8 s vs 1.4 s, treated as noise), landing 89 (unchanged).
  - **Best Practices went from 77 to 100** on every page except the landing page (96): the third-party cookies from GA/Clarity are no longer set during the lab load.
  - **The landing page did not improve** (TBT 650 ms). Its cost is its own JavaScript and the Meta Pixel path, not GA/Clarity; CLS 0.269 is unchanged and still unexplained (see the CLS item).
  - **Trade-off taken:** a visit with no interaction at all that ends within 8 s is not counted by GA, and is never recorded by Clarity; GA bounce rate may look higher and users slightly lower than before. Lighthouse does not interact, so the lab gain is larger than what a real visitor saves: they pay the script cost at their first scroll. To undo: revert `e093587` and redeploy.
- [x] **Landing hero video deferred, deployed 2026-12-21 (`a102338`).** The autoplay YouTube player (~1.2 MB, ~1.3 s main thread; and the source of the Lighthouse CLS 0.269, which sat inside YouTube's iframe) now shows its poster first and starts, muted as before, on the first scroll/tap/key or 6 s after load (`youtube-player.tsx`; the two hero callers pass `priority`). Live, mobile, 3 runs each: `/lp/mix/cphq` 62 -> **86/93/93** (CLS 0.269 -> 0, TBT 650 -> ~120 ms), `/arab/mix/cphq` 92-94 (CLS 0). Trade-off: the video can start up to 6 s later; watch the campaign's video-view and conversion numbers. Separate, still open: an intermittent real shift of ~0.12 when the Arabic web font swaps in and the hero heading reflows (seen in 2 of 9 local runs, 0 of 6 live runs after the change).
- [x] README rewritten (setup, scripts, structure, data layer, i18n, design system, testing, deploy) and `CLAUDE.md` updated, including: *"Always reuse existing components and tokens before creating new ones."*
- **Findings from the final checks (live today, not caused by the refactor):**
  - **Fixed and deployed from `master` (`22fdd9a`, 2026-12-17), merged back here (`b4db4fe`; same fix in `cross-links.tsx`). Verified on the live site: all 16 comparison links on every course page, English and Arabic, return 200.** Original finding: the Arabic course pages link to `/ar/compare/<slug>` for three comparison pages that have no Arabic copy, so the three links 404 on the live site (same cause as the blog link bug fixed on 2026-12-17: the locale-aware `Link` adds `/ar`). Fix: in `course-detail/cross-links.tsx`, link a comparison without Arabic copy with a plain `next/link` to `/compare/<slug>`. Needs a `master` fix and a deploy.
  - `/instructors` is empty on the live site; the owner has not entered instructor records (see the faculty data gap).

---

## 8. SEO and behaviour guardrails

- All 227 routes keep their URLs; any removal gets a 301 in `next.config.ts` `redirects()`.
- `audit:seo`, `check:geo`, `titles.test`, `check:i18n` and `check:raw-keys` must pass at every commit; the `/cphq-course/egypt`-only geo-page rule and doorway-page guard stay as they are.
- Titles, meta, canonicals, structured data, sitemaps and `robots.ts` are not touched except to add the style-guide exclusion.
- Tracking events (Meta Pixel/CAPI dedup, GA, Clarity) and form payloads are compared before/after on each migrated page.
- Auth, payment (Stripe/Fawry/PayPal links) and enrollment flows are read-only for this refactor.

---

## 9. Decisions I need from you

1. **Approve Phase 2 onward**, starting with the safety net.
2. **Lighthouse:** OK to run a temporary `npx lighthouse` against the live public pages (downloads the tool, adds nothing to the project)?
3. **Landing palette:** match today's navy/gold exactly via tokens (default, no visual change) or unify toward the indigo app palette?
4. **Fabricated reviews / faculty / alumni on three landing pages (F5):** remove, replace with real consented ones, or leave? Left as-is until you decide.
5. **Backend hardening (F4):** OK to create a backend branch and prepare helmet / rate limits / CORS / body-limit changes (nothing deployed without a separate approval)? Also please confirm `SWAGGER_USER/PASSWORD` are set on the server and rotate the VdoCipher secret.
6. **Dependencies:** Playwright (dev-only) for smoke tests, and — later — a replacement for `xlsx`. OK in principle?
7. **Lockfile:** keep `package-lock.json` (npm is what the scripts and deploy use) and drop the pnpm files?

## 10. Remaining risks

- Landing-page consolidation touches pages with live ad spend; the pixel-diff gate is mandatory, and I will stop on any unexplained difference.
- No end-to-end tests exist today, so confidence in Phases 4–5 depends on Phase 2 being done properly first.
- Baselines for bundle size, Lighthouse, accessibility and screenshots do not exist yet; the final before/after table can only compare what Phase 2 records.
