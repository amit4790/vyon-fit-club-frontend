# Homepage claims accuracy audit (SEO)

**Branch:** `seo/homepage-claims-accuracy`  
**Baseline:** `origin/main` (post A2)  
**Date:** 2026-12-04  

## Business hours (owner-confirmed)

Published in `src/data/businessInfo.ts` only:

- **Monday–Saturday:** 6:00 AM – 12:00 AM (midnight); JSON-LD `closes: "00:00"`
- **Sunday:** 11:00 AM – 11:00 PM (unchanged)

All landing, location, memberships, FAQ, footer, Contact, and `OPENING_HOURS_JSON_LD` import these constants.

## Scope

Active production homepage path: `/` (`Landing`, prerendered `dist/index.html`), plus shared SEO (`index.html`, `src/seo/*`, `src/data/businessInfo.ts`).

## Claims checklist

| Claim | Policy | Active `src/` (pre-fix) | Post-fix |
|-------|--------|-------------------------|----------|
| **4.9 Rating** | Keep (GBP) | Absent from `Hero.tsx` after A1 | Restored in hero trust row; no JSON-LD `AggregateRating` |
| **500+ Active Members** | Keep (506 active) | Absent after A1 | Restored in hero trust row |
| **24/7 Access Available** | Remove | **Not present** in landing components, meta, or JSON-LD | Unchanged (none) |
| **Open Daily \| 5 AM - 11 PM** | Replace/remove | **Not present** in active source | Hours use `BUSINESS_HOURS_DISPLAY_SHORT` only |

## Files inspected

- `index.html` — title, description, OG, Twitter
- `src/seo/site.ts`, `src/seo/documentMeta.ts`, `src/seo/exerciseGymJsonLd.ts`, `src/seo/GymJsonLd.tsx`
- `src/data/businessInfo.ts`
- `src/pages/Landing/index.tsx` and all `src/pages/Landing/components/*`
- `scripts/prerender-home.mjs`, `scripts/verify-no-public-onboarding.mjs`
- `src/pages/Landing/components/GoogleReviews.tsx` (Contact section; API-driven counts only)
- Historical refs: `docs/seo/PHASE_2_SEO_AUDIT.md`, `docs/seo/A1_TRUST_ACCURACY_AUDIT.md`

## Meta and structured data

- **Home title / description / OG / Twitter:** No 24/7 or legacy hours strings (`src/seo/site.ts`, `index.html`).
- **JSON-LD (`GYM_JSON_LD`):** `openingHoursSpecification` from `OPENING_HOURS_JSON_LD`; **no** `aggregateRating` or `review`.

## Dead / unused code

- `Stats.tsx` — removed in A1; not imported.
- Outdated claims in **docs only** (`PHASE_2_SEO_AUDIT.md`) describe pre-A1 UI; not served to users.

## Google SERP vs deployed source

If search snippets still show **24/7** or **5 AM–11 PM**, likely causes:

1. **Index lag** — Google showing an older crawl before A1/A2 deploys.
2. **Hero image** — Interior photo may include baked-in wall copy (`Hero.tsx` positions content below tagline). Not editable via text/HTML without a new asset.
3. **User-generated / Maps** — Not controlled by this repo.

Deployed HTML text and JSON-LD on current `main` did not contain those strings before this branch; hero trust line restores **4.9** and **500+** with hours from `businessInfo`.

## Implementation (this branch)

- `src/pages/Landing/components/Hero.tsx` — Trust row: 5-star visual, **4.9 Rating**, **500+ Active Members**, `BUSINESS_HOURS_DISPLAY_SHORT` (no hardcoded review count).
- `src/data/businessInfo.ts` — Owner-confirmed hours (midnight weekday close, Sunday unchanged); JSON-LD via `OPENING_HOURS_JSON_LD`.

## Verification commands

```bash
npm run build
# grep active source (exclude node_modules):
rg "4\.9|500\+|24/7|Open Daily|5 AM|11 PM" src index.html
rg "11:59|23:59" src index.html
rg -i "aggregateRating" src
```