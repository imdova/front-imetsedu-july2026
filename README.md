# IMETS Medical School — web app (frontend)

The public marketing site (English + Arabic) and the admin, staff, instructor and
student consoles of IMETS Medical School, in one Next.js app. It talks to a NestJS
backend (`https://main-api.imetsedu.com`, overridable with `NEXT_PUBLIC_API_URL`).

Working rules for contributors (human or AI) are in [`CLAUDE.md`](CLAUDE.md). The
refactor history, baselines and the before/after numbers are in
[`docs/REFACTOR_PLAN.md`](docs/REFACTOR_PLAN.md); SEO decisions are in
[`docs/SEO_PLAN.md`](docs/SEO_PLAN.md).

## Stack

| Concern | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, RSC), built with **webpack** (`--webpack`, see `CLAUDE.md`) |
| UI | React 19, Tailwind CSS 4 (design tokens in `src/app/globals.css`), shadcn/ui on Radix |
| Language | TypeScript (strict) |
| i18n | next-intl 4 — `en` (default, no URL prefix) and `ar` (`/ar/...`, RTL) |
| Forms | React Hook Form + Zod |
| Tables / editor / drag and drop | TanStack Table, Tiptap, dnd-kit |
| Client state | Zustand (auth + UI slices only) |
| Tests | Playwright smoke tests (dev only), Node test runner for the guard scripts |

## Getting started

```bash
npm ci                 # npm is the package manager (package-lock.json is the lockfile)
npm run dev            # http://localhost:3000
```

Environment (put in `.env.local`, never commit it). Everything has a working default
except where noted:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Backend base URL. **Never point it at this app's own port.** |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (sitemaps, canonical links, Open Graph) |
| `REVALIDATE_SECRET` | Shared secret for `POST /api/revalidate`, which the backend calls after admin edits. Must match the backend's value |
| `NEXT_PUBLIC_META_PIXEL_ID`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_CLARITY_ID` | Analytics (a Site Settings value overrides the Pixel id) |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | PayPal checkout for recorded courses |
| `NEXT_PUBLIC_ADMISSIONS_WHATSAPP`, `NEXT_PUBLIC_EGP_PER_USD` | Contact number and fallback exchange rate |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_IMAGE_HOST` | Search Console token, remote image host |
| `NEXT_DIST_DIR` | Optional build output folder (lets two builds sit side by side) |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | Development server, production build, production server |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint:ratchet` | ESLint, failing only if a rule's count goes **above** `scripts/lint-baseline.json`. Lower the baseline when you clean a file |
| `npm run format -- <paths>` | Prettier on the files you touch (the repo is not reformatted wholesale) |
| `npm run test:titles`, `test:email` | Node tests: title length limits, email cleaning |
| `npm run check:geo` | Doorway-page guard for the country pages (`/cphq-course/egypt` only, by design) |
| `npm run check:i18n` | Each route area ships only the message namespaces it reads; `public-message-keys.json` is current (fix with `npm run gen:i18n-keys`) |
| `npm run check:raw-keys`, `check:alt` | No raw message keys on screen, no image without alt text |
| `npm run audit:seo -- --base <url>` | Titles, descriptions, canonicals, JSON-LD, sitemaps, headers, HTML weight |
| `npm run e2e` | Playwright smoke tests against `E2E_BASE_URL` (default `http://localhost:3000`). Writes are mocked, so it is safe against production |
| `npm run e2e:capture -- <label> [baseUrl]`, `e2e:diff -- <baseline> <current>` | Screenshots of 35 pages at 375 / 768 / 1280 px and the pixel diff between two captures |

`npm run build` runs `prebuild` first (message-key generation, geo guard, title test),
so a build fails on those problems.

## Structure

```
src/
├─ app/[locale]/             route files only: load data through the DAL, render a feature component
│  ├─ (public)/              marketing site, blog, careers, graduates, recorded courses, landing pages (/lp/*)
│  ├─ (auth)/  (jobs)/       sign-in flows; job application pages
│  └─ admin/ staff/ instructor/ student/    signed-in consoles (gated in src/proxy.ts)
├─ app/api/                  revalidate, geo, search/blog indexes, certificate and video helpers
├─ components/
│  ├─ ui/                    shadcn primitives (Button, Dialog, Alert, Spinner, EmptyState, ...)
│  ├─ shared/                domain-agnostic widgets (DataTable, Section, FaqList, DataLoadError, ...)
│  ├─ layout/  providers/  analytics/  seo/
├─ features/<domain>/        domain UI + logic (marketing, crm, blog, courses, career-hub, ...)
├─ content/                  structured content kept out of components (landing pages, geo, compare, policies)
├─ lib/
│  ├─ dal/                   the only data source the UI imports; dal/public.ts is the small subset for public client forms
│  ├─ db/                    legacy in-memory store, shrinking as functions go live
│  └─ seo*.ts, analytics.ts, auth-session.ts, permission-guard.ts, ...
├─ integration/              vendored API client and services (`@integration/*`)
├─ i18n/                     routing, navigation wrappers, per-area message scopes
├─ store/  hooks/  types/  validations/  constants/
└─ proxy.ts                  locale routing + auth + role gating (the Next 16 replacement for middleware.ts)
e2e/                         Playwright specs and the visual-regression tooling
scripts/                     guard scripts and the lint ratchet
messages/                    en.json, ar.json
```

Layers depend only downward: `ui` → `shared` → `features` → route files. A feature does
not import another feature's internals.

## The data layer

UI code imports data functions from `@/lib/dal`; each returns
`Result<T> = { ok: true; data } | { ok: false; error }` whether the function calls the
live backend (`@integration/services/*`) or the legacy store (`@/lib/db/*`). The move to
live is per function: open the DAL file and look for the `LIVE:` comment.

- **Client components on public pages import `@/lib/dal/public`**, not the full barrel.
  The barrel holds every domain and cannot be tree-shaken, so importing it from a public
  form adds ~180 KB of admin code to the page.
- Public GETs go through Next's data cache (300 s unless a call sets `revalidate`); signed-in
  requests and all writes are `no-store`. A public-looking call that returns one person's
  data must pass `revalidate: false`.
- After an admin edit the backend calls `POST /api/revalidate` (scopes: course, blog,
  category, instructor, review, job, marketing, settings) so the public site does not wait
  for the timer.

## Internationalisation

- Navigate with `Link`, `useRouter`, `usePathname`, `redirect` from `@/i18n/navigation`,
  never from `next/navigation` (the wrappers add and strip the `/ar` prefix). Exception: a
  link to a page that exists in one language only is a plain `next/link` with an explicit href.
- Each route area ships only the message namespaces its client components read
  (`src/i18n/scopes.json`). If a client component reads a namespace its area does not ship,
  the page shows a raw key; `npm run check:i18n` catches it.
- New components use logical properties (`ms-*`, `ps-*`, `start-*`) and are checked in both
  directions.

## Design system

Tokens (brand colours, `--info`, radius, WhatsApp green, ...) live in `src/app/globals.css`.
Marketing colours are tokens (`--brand-navy`, `--brand-gold`, ...), not hex values in pages.
`/style-guide` and `/ar/style-guide` (noindex, disallowed in `robots.txt`, not in the
sitemap) show the tokens and the primitives with their states in both directions.
**Reuse an existing component or token before creating a new one.**

## Testing before you merge

```bash
npm run typecheck && npm run lint:ratchet && npm run test:titles && npm run check:i18n
npm run build
npm run start            # then, in another shell:
E2E_BASE_URL=http://localhost:3000 npm run e2e
```

For a page you changed, also capture before/after screenshots at the three widths and diff
them (`e2e:capture`, `e2e:diff`). Differences must be explained by the change.

## Deploying

Production is a single VPS running the app under pm2 (`imets-frontend`, port 3001) behind
nginx; the backend is a separate pm2 process. **Deploy the backend first** when a change
needs a new endpoint. Do not run a deploy without the owner's go-ahead.

1. Clone the branch to a separate folder on the server and run `npm ci && npm run build`
   there, with the live `NEXT_PUBLIC_API_URL`. Building beside the running app keeps it up.
2. Start the new build on a spare port (e.g. 3199, bound to `localhost`) and check the
   key pages return 200.
3. `pm2 stop imets-frontend`, swap the `.next` folder (and any changed files) with
   `mv -T`, `pm2 start imets-frontend`. Swapping `.next` while the app is running caused a
   multi-minute outage once; stop first. Total downtime is a few seconds.
4. If the app does not come back healthy, move the previous `.next` back and start it.

The server needs `REVALIDATE_SECRET` set to the same value as the backend. DNS must point
at the VPS, not at the hosting CDN (an SSL warning on the domain is the symptom).
