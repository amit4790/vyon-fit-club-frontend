# Phase 2 — Vyon Fit Club SEO Audit

> **Historical baseline (2026-11-29).** Route, membership, and sitemap findings below reflect `main` at Phase 1 merge. Later implementation superseded parts of this document — for example indexable `/memberships` and `/location/sushant-lok`, live public membership pricing on `/memberships`, prerender for those URLs, and centralized `businessInfo.ts` hours/NAP. **Registration policy (current):** public visitors cannot self-register or create accounts; `/register` remains a **legacy noindex** route (not a public sign-up path); staff create member accounts and issue credentials; `/login` is for existing members. No public `/join` is planned. **`/payment` (current):** legacy **noindex** compatibility route showing the enquiry-only page — not online payment or checkout; staff handle payments via authenticated admin workflows. See `PHASE_2_IMPLEMENTATION_PLAN.md` for the definitive policy table. Use `PHASE_2_KEYWORD_AND_PAGE_MAP.md` and `A1_TRUST_ACCURACY_AUDIT.md` for current status; keep this file for dated audit context.

**Date:** 2026-11-29  
**Site:** https://www.vyonfitclub.com/  
**Codebase reference:** `main` @ merge `6f8b12fa0f1fa91c8ae2f70f4f6d2917eb01b03e` (PR #3)  
**Audit type:** Read-only (no code or infrastructure changes)

**Git workspace note:** Local checkout was on `feat/minimum-public-website-seo` with a **clean working tree** (no uncommitted changes). Remote `origin/main` includes the Phase 1 merge.

---

## 1. Public surface inventory

### Indexable public experience (marketing)

| URL | What it is | In sitemap | Notes |
|-----|------------|------------|--------|
| `/` | Full landing (single page) | Yes | Only public indexable URL today |
| `/#about`, `/#memberships`, etc. | Same document fragments | No (correct) | Not separate URLs for crawlers |

### Public routes that are **not** standalone marketing pages

| URL | Behavior | Indexing |
|-----|----------|----------|
| `/memberships` | `Navigate` → `/#memberships` | Client meta reverts to homepage canonical via `RouteSeo` |
| `/register` | Registration onboarding | `noindex` (header + meta) |
| `/payment` | Payment onboarding | `noindex` |
| `/login` | Auth | `noindex` (verified prod `X-Robots-Tag`) |

### Authenticated application (must stay non-indexed)

`/admin/*`, `/member/*`, `/trainer/*`, `/gym/*` — protected + `noindex` headers + client `RouteSeo`.

### Orphan / unrouted pages (dead code paths)

These exist under `src/pages/` but are **not** in `router/index.tsx`:

- `pages/Memberships/index.tsx` — priced plan picker (calls `GET /api/admin/plans`, admin-auth)
- `pages/Register/index.tsx` — alternate register flow

**Risk:** `Registration` still navigates to `/memberships` with state, but router redirects to hash — **self-serve registration with live prices is effectively broken**, while marketing uses enquiry-only static plans.

### Services mentioned on site vs candidate Phase 2 URLs

| Service | On-site evidence | Standalone page today |
|---------|------------------|------------------------|
| Memberships | Section + static tiers | No (`/memberships` redirects) |
| Personal training | Section `id="trainers"` | No |
| Group classes / HIIT | `GroupTraining` section | No |
| Pickleball | **No code/content** | **Do not create** |
| Trainer profiles | Nav says “Trainers”; section is PT sales, not staff bios | No |
| Location | Contact NAP; map placeholder | No |

---

## 2. Technical SEO

### Crawlability & indexability

| Item | Status | Evidence |
|------|--------|----------|
| Homepage fetchable | OK | HTTP 200 |
| `robots.txt` | OK (hybrid) | Cloudflare managed block + origin `Allow: /` + `Sitemap:` (measured prod) |
| `sitemap.xml` | OK, minimal | Single URL `/` |
| App routes discoverable for `noindex` | OK | `/login`, `/admin/dashboard` return `X-Robots-Tag: noindex, nofollow` (measured) |
| Googlebot not blocked for main site | OK | `User-agent: *` `Allow: /` in effective policy |

### HTML rendering (critical limitation)

- **Initial HTML (~2.4 KB measured prod)** includes full `<head>` metadata but **empty `<div id="root">`** — no body copy, JSON-LD, or H1 in first byte HTML.
- **All landing content is client-rendered** after ~893 KB JS download (measured prod `index-*.js`).
- Google can render JS; simpler crawlers, link previews, and some AI crawlers see only head + shell.
- **JSON-LD `ExerciseGym`** is injected via React (`GymJsonLd`) — **not** in static HTML.

### Canonical & metadata

| Item | Status | Notes |
|------|--------|-------|
| Canonical host | OK | `https://www.vyonfitclub.com/` in `index.html` |
| Homepage title/description | OK Phase 1 | Gurugram-focused; Sushant Lok / Sector 43 weak in title |
| Per-route metadata | Partial | Only homepage defaults; `/memberships` shares homepage meta after redirect |
| OG/Twitter | OK | Static in `index.html` + `documentMeta.ts` |
| Private routes | OK | `vercel.json` headers + `RouteSeo` |

### Structured data

- **Present:** `ExerciseGym` — name, url, address, phone, email (matches Contact).
- **Correctly omitted:** `openingHours`, `geo`, `aggregateRating`, `review`, `priceRange`.
- **Gap:** No `hasMap` / `sameAs` (none verified).
- **Validation:** Not run against Google Rich Results in this audit (requires live test post-deploy).

### Internal linking

- Nav/footer use **hash buttons** (`#about`, `#memberships`) — fine for UX, **no crawlable internal URLs** beyond `/`.
- Footer **Quick Links → Blog** uses `href: '#'` — dead link.
- **Privacy / Terms** footer buttons → `#` — dead links.
- **Social icons** — buttons without `href` — no outbound profiles (cannot verify real URLs).

### Redirects & duplicates

- `/memberships` → `/#memberships` — avoids duplicate path content but **collapses** any future `/memberships` SEO URL unless redesigned with care.
- **Duplicate risk:** Entire site is one URL; sections are not duplicate pages (good). Risk appears if Phase 2 copies sections to thin URLs without new content.

### robots.txt nuance

Production file is **concatenation** of Cloudflare Managed Content Signals and Vercel `public/robots.txt`. `Sitemap:` line is present. **Do not change Cloudflare** without explicit approval; document any future origin edits for parity.

---

## 3. On-page SEO

### Homepage title & description

- **Title:** “Vyon Fit Club | Premium Gym & Fitness Club in Gurugram” — clear positioning post–Phase 1.
- **Gap:** Limited **hyperlocal** signals (Sushant Lok, Sector 43) in title/H1/meta.
- **H1:** Single `sr-only` H1 on homepage — valid for a11y/SEO but **not visible**; visible hero is tagline in `<p>` only.

### Heading hierarchy

- Logical `h2` section titles (About, Memberships, FAQ, etc.), `h3`/`h4` in cards.
- **Semantic confusion:** Nav label “Trainers” → section `id="trainers"` is **Personal Training**, not trainer roster.
- Nav “Gallery” → `id="gallery"` is **Training Zones**.

### Search intent coverage (single URL)

| Intent cluster | Covered on homepage? | Depth |
|----------------|---------------------|--------|
| Premium gym Gurugram | Partial | Generic premium copy |
| Gym Sushant Lok / Sector 43 | Weak | Address in Contact only |
| Membership | Partial | No prices (by design); enquiry CTA |
| Personal training | Section | No dedicated URL |
| Group fitness | Section | Listed programs generic |
| Near me / maps | Weak | Placeholder map UI |

### Images & alt text

- WebP landing assets (~164 KB hero measured prod; Phase 1).
- **Alts:** Zone titles, “Facility Overview”, “Personal Training”, “Group Training”, logo — **descriptive but not location- or keyword-rich** (acceptable; avoid stuffing).
- **Hero:** CSS `background-image` — **no `<img>`**, harder for image search; LCP tied to large background fetch.

### Content quality & trust (YMYL-adjacent fitness)

| Issue | Severity | Detail |
|-------|----------|--------|
| **Operating hours conflict** | High | Hero “5 AM–11 PM”; Contact Mon–Sat 6–11, Sun 11–11; FAQ different again + “Ultimate members 24/7” |
| **24/7 access claim** | High | About feature list includes “24/7 Access Available” — unverified vs hours |
| **Testimonials** | Medium | Hardcoded names/quotes in `Testimonials.tsx` — **not verified** in repo; do not use in schema |
| **Hero trust line** | Medium | “4.9 Rating”, “500+ Active Members” — marketing copy, not sourced |
| **FAQ payment/hours** | Medium | Generic answers; hours answer likely **wrong** |
| **Map** | Medium | Placeholder “Google Maps Integration” — no embed, no `geo` |

---

## 4. Performance (measured + inferred)

**Not measured in this audit:** Lighthouse lab scores, CrUX field CWV percentiles, GSC Core Web Vitals report (no access claimed).

### Production measurements (2026-11-29)

| Metric | Value | Source |
|--------|-------|--------|
| HTML TTFB + download | ~357 ms | `Invoke-WebRequest` |
| HTML size | 2,373 B | Prod |
| Main JS bundle | ~893 KB (~257 KB gzip per prior build) | Prod asset |
| CSS | ~64 KB | Prod |
| Hero WebP | ~164 KB | Prod HEAD |

### Estimated CWV impact (not field scores)

| Area | Assessment |
|------|------------|
| **LCP** | Likely dominated by hero background + JS parse on mobile; improved vs 17 MB PNG, still CSR-heavy |
| **INP** | Large single bundle + React hydration for all routes on first load |
| **CLS** | Generally stable layouts; animated stats counters start at `0` (minor content shift) |

### Opportunities (no new paid infra)

- Route-level code splitting for admin (deferred in Phase 1) — homepage still loads full app JS.
- Hero: consider `<img fetchpriority="high">` or inline critical image hint without redesign.
- Cloudflare Insights beacon in prod HTML (third-party) — minor script cost.

---

## 5. Local SEO

### On-site local signals

- **NAP in Contact:** Consistent with approved business data (address, phone, email).
- **JSON-LD address:** Matches Contact (good).
- **Weak:** No embedded Google Map, no dedicated location page, no Sector 43 / Sushant Lok in title or visible H1.
- **GBP alignment:** Cannot audit live GBP listing in this task (no access). Website URL should remain `https://www.vyonfitclub.com/` when GBP is updated manually.

### NAP consistency risks

- Email `vyonfitclub@gmail.com` on site vs invoice defaults `info@vyonfitclub.com` in `invoice/constants.ts` — **possible NAP drift** off-site if invoices/PDFs use different email.

### Citations / directories

Out of scope for code; recommend manual NAP audit using **confirmed** hours once owner approves.

---

## 6. Search opportunities (candidates only)

No Search Console, Ahrefs, or volume data accessed. Keywords below are **intent hypotheses**, not ranked or volume-backed.

- gym in Sushant Lok / Sushant Lok Phase 1 gym  
- gym Sector 43 Gurugram  
- gym in Gurugram (broad)  
- personal training Gurugram / Sushant Lok  
- group fitness / HIIT classes Gurugram  
- gym membership Gurugram  

**Organic gap:** Single URL cannot rank for multiple distinct intents without either (a) stronger on-page copy on `/`, or (b) **substantive** supporting pages + prerender/SSR for crawlers.

---

## 7. Phase 1 verification checklist (reconfirmed)

| Check | Result |
|-------|--------|
| Homepage meta in initial HTML | Pass (prod) |
| `index, follow` on `/` | Pass |
| Sitemap valid, homepage only | Pass |
| `/login` noindex header | Pass |
| `/admin/dashboard` noindex header | Pass |
| Full SSR/prerender | **Not implemented** (CSR) |

---

## Appendix A — Google Business Profile recommendations (operations; not executed)

**No GBP or Search Console access in this audit.** Recommendations for the business owner:

1. **Primary category:** Gym / Fitness center (or closest Google category match).
2. **Secondary:** Personal trainer, Physical fitness program (if services are real and staffed).
3. **Services:** Align to **verified** offerings only (gym access, PT, group classes). Remove anything not delivered (e.g. pickleball unless real).
4. **Description:** Mirror website NAP + unique value props **without** unconfirmed hours or prices.
5. **Hours:** Update GBP only after owner confirms single source of truth (fix website first).
6. **Photos:** Real facility, equipment, classes — geo-tagged where possible.
7. **Posts:** Class schedules, offers, events — no fabricated promos.
8. **Reviews:** Respond professionally; **never** port website testimonial quotes into schema.
9. **Website field:** `https://www.vyonfitclub.com/` (www canonical).
10. **Utm tracking:** Optional `?utm_source=google&utm_medium=organic` on GBP website link only if analytics configured.

**NAP:** Match Contact block exactly once hours are fixed.

---

## Appendix B — Critical issues summary

1. **CSR-only body content** — primary organic ceiling for non-JS crawlers and fast snippet quality.  
2. **One indexable URL** — limited topical relevance for local + service intents.  
3. **Hours / 24/7 / FAQ inconsistencies** — trust and local ranking risk.  
4. **Unverified testimonials & hero stats** — do not amplify with schema.  
5. **Placeholder map + dead footer links** — weak local UX and crawl paths.  
6. **893 KB JS on homepage** — performance ceiling for mobile.  
7. **`/memberships` redirect** — blocks priced onboarding page; must not break when adding public `/memberships` marketing URL.  
8. **Hybrid robots.txt** — monitor Cloudflare + origin drift; no DNS changes without approval.