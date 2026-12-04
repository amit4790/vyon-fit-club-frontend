# A1 — Trust & Accuracy Audit

**Repository:** `amit4790/vyon-fit-club-frontend`  
**Branch:** `seo/a1-trust-accuracy-audit`  
**Base:** `main` @ `744d520`  
**Audit date:** 2026-12-04  
**Scope:** Phase 2 SEO item A1 only (public marketing surfaces, NAP, hours, claims, footer links, JSON-LD consistency). No pricing logic changes, no merge/deploy.

---

## Executive summary

| Area | Status |
|------|--------|
| Operating hours (UI vs JSON-LD) | **Internally consistent** via `src/data/businessInfo.ts` — **factual accuracy still awaiting owner confirmation** |
| 24/7 claims on live homepage | **None found** on current `main` landing |
| Hero stats / ratings | **Removed** from live landing (prior audit issues addressed on `main`) |
| Testimonials | **Not rendered** on landing; **deleted** unused `Testimonials.tsx` (unverified attributed quotes) |
| Numeric stats block | **Not rendered** on landing; **deleted** unused `Stats.tsx` (unverified counts) |
| `AggregateRating` JSON-LD | **Not present** (correct) |
| Footer Memberships link | **Fixed** → `/memberships` (aligned with navbar) |
| `/memberships` pricing FAQ | **Fixed** copy to match live API pricing (product-approved behaviour) |
| Social links | Facebook + Instagram configured; YouTube/WhatsApp hidden until URLs confirmed |

**Not resolved without owner input:** authoritative opening hours, testimonial strategy, free-assessment offer, superlative marketing copy, optional NAP email drift (`vyonfitclub@gmail.com` vs `info@vyonfitclub.com` on invoices per Phase 2 audit).

---

## Methodology

1. Read `docs/seo/PHASE_2_IMPLEMENTATION_PLAN.md` (A1), `PHASE_2_SEO_AUDIT.md`, and compared to current `main` implementation (not blind adoption of pre–PR #15/#16 audit rows).
2. Grep + file review for hours, testimonials, stats, ratings, footer routes, and `businessInfo` / `exerciseGymJsonLd.ts` usage.
3. Implemented only changes supported by verified product rules or clear consistency fixes; did **not** invent business facts.

**Central business source:** `src/data/businessInfo.ts` (NAP, hours display strings, FAQ answer, maps URLs, `OPENING_HOURS_JSON_LD`).

---

## Classification definitions

Use these labels in the inventory below. **Internal consistency is not proof of factual accuracy.**

| Label | Meaning |
|-------|---------|
| **INTERNALLY CONSISTENT** | The same value appears across visible UI, copy, and JSON-LD because it is sourced from one module (e.g. `businessInfo.ts`). |
| **INDEPENDENTLY VERIFIED** | Supported by an authoritative business or product source **outside** mere repetition in the repo (e.g. signed-off product policy, owner-provided map/listing URL on file). |
| **AWAITING OWNER CONFIRMATION** | Presented as a business fact; accuracy not independently verified in this audit; owner must confirm or correct. |
| **UNVERIFIED** | Marketing, statistical, or attributed claim with no supporting evidence in the repo. |

---

## Findings inventory

| ID | Category | Exact wording / value | Source | Classification | Evidence / reason | Recommended action | Changed? |
|----|----------|----------------------|--------|----------------|-------------------|-------------------|----------|
| A1-H01 | Hours | Mon–Sat 6:00 AM – 11:59 PM; Sun 11:00 AM – 11:00 PM | `businessInfo.ts` → Hero, Contact, FAQ, location, memberships sidebar | AWAITING OWNER CONFIRMATION | Single source in repo; no external schedule document or GBP export in repo | Owner confirms hours; update `businessInfo.ts` only if wrong | No |
| A1-H02 | Hours | Same as H01 in `openingHoursSpecification` | `exerciseGymJsonLd.ts` | INTERNALLY CONSISTENT | Derived from `OPENING_HOURS_JSON_LD` (same values as UI) | Correct values in `businessInfo.ts` only after owner confirms H01 | No |
| A1-H03 | Hours | FAQ: “The gym is not open 24 hours a day.” | `BUSINESS_HOURS_FAQ_ANSWER` | INTERNALLY CONSISTENT | Wording matches non-24h schedule constants in same module | None until H01 confirmed | No |
| A1-H04 | Hours / tone | “Reach out anytime.” | `Contact.tsx` (was) | UNVERIFIED | Could imply 24/7 availability | Soften copy | **Yes** — neutral contact wording |
| A1-H05 | Hours conflict | Hero 5 AM–11 PM; FAQ “Ultimate 24/7”; About “24/7 Access” | Per `PHASE_2_SEO_AUDIT.md` | N/A (resolved on `main`) | Not present in current components | None | No (already fixed) |
| A1-T01 | Testimonials | Five named quotes + 5-star UI | `Testimonials.tsx` (not imported) | UNVERIFIED | No permission/evidence in repo; Phase 2 audit flagged | Remove or replace with owner-approved/GBP-linked strategy | **Yes** — file deleted |
| A1-T02 | Testimonials | Section title “MEMBER TESTIMONIALS” / “Hear from our satisfied members” | `Testimonials.tsx` (deleted) | UNVERIFIED | Presented as real member voices | Do not re-add without owner-approved quotes | **Yes** — removed with component |
| A1-S01 | Statistics | `500+` Active Members | `Stats.tsx` (not imported) | UNVERIFIED | No backing data in repo | Remove or owner supplies real metrics | **Yes** — file deleted |
| A1-S02 | Statistics | `25+` Certified Coaches | `Stats.tsx` (deleted) | UNVERIFIED | Same | Same | **Yes** |
| A1-S03 | Statistics | `8+` Years of Excellence | `Stats.tsx` (deleted) | UNVERIFIED | Same | Same | **Yes** |
| A1-S04 | Statistics | `15000+` Training Sessions | `Stats.tsx` (deleted) | UNVERIFIED | Same | Same | **Yes** |
| A1-S05 | Hero trust line | “4.9 Rating”, “500+ Active Members” | Per old audit | N/A (resolved) | Absent from `Hero.tsx` on `main` | None | No |
| A1-R01 | Ratings | No `aggregateRating` in JSON-LD | `GymJsonLd` / `exerciseGymJsonLd.ts` | INTERNALLY CONSISTENT | Schema omits ratings; site does not display scores | Do not add without verifiable third-party source | No |
| A1-R02 | Ratings | Star ratings on testimonial cards only | Deleted `Testimonials.tsx` | UNVERIFIED | Not tied to Google/reviews API | Removed with testimonials | **Yes** |
| A1-R03 | Reviews CTA | “Read Google Reviews” → Maps listing URL | `Contact.tsx` | INTERNALLY CONSISTENT + AWAITING OWNER CONFIRMATION (URL) | Does not display fake score/count; listing URL is owner-paste in `businessInfo.ts` | Owner confirms listing URL and GBP alignment | No |
| A1-F01 | Footer | Memberships → `#memberships` | `Footer.tsx` | INDEPENDENTLY VERIFIED (product policy) | Navbar uses `/memberships`; approved dedicated pricing page | Point footer to `/memberships` | **Yes** |
| A1-F02 | Footer | Quick links `#about`, `#trainers`, `#faq`; location `/location/sushant-lok` | `Footer.tsx` | INTERNALLY CONSISTENT | Targets match existing routes/section IDs | None | No |
| A1-F03 | Footer | Privacy `/privacy-policy`, Terms `/terms-of-use` | `Footer.tsx` + `seo/site.ts` | INTERNALLY CONSISTENT | Routes exist in app router | None | No |
| A1-F04 | Footer | Programs → `#group-training`, `#trainers` | `Footer.tsx` | INTERNALLY CONSISTENT | Section IDs exist on homepage | None | No |
| A1-F05 | Social | Facebook + Instagram URLs | `socialLinks.ts` | AWAITING OWNER CONFIRMATION | Marked owner-paste in file comments | Owner verifies profiles | No |
| A1-F06 | Social | YouTube, WhatsApp `href: null` | `socialLinks.ts` | INTERNALLY CONSISTENT | Hidden in footer (no placeholder URLs) | Add URLs when confirmed | No |
| A1-C01 | NAP | Address, phone, email | `businessInfo.ts`, Contact, location | INTERNALLY CONSISTENT | Same values on public pages + JSON-LD; factual accuracy vs GBP not independently verified here | Owner periodic NAP check vs GBP | No |
| A1-C02 | NAP drift | `vyonfitclub@gmail.com` vs `info@vyonfitclub.com` (invoices) | Phase 2 audit | AWAITING OWNER CONFIRMATION | Not reconciled in this task | Owner picks public contact email | No |
| A1-M01 | Membership copy | Homepage cards: no prices; Enquire + View membership | `MembershipPlanCards.tsx`, `MembershipPlans.tsx` | INDEPENDENTLY VERIFIED (product policy) | Approved public pricing display policy | Preserve | No |
| A1-M02 | Membership copy | Subtitle implied fees only via enquiry | `MembershipPlans.tsx` | UNVERIFIED vs product | `/memberships` shows live prices | Clarify pricing on memberships page | **Yes** |
| A1-M03 | Membership FAQ | “fees are shared by our team when you enquire” | `membershipsMarketingCopy.ts` | UNVERIFIED | Contradicts live pricing on same page | Align FAQ with API pricing display | **Yes** |
| A1-M04 | Pricing implementation | Base + GST + total on `/memberships` | `MembershipPricedPlanSection.tsx` | INDEPENDENTLY VERIFIED (product policy) | Live public API pricing; unchanged in A1 | None | No |
| A1-K01 | Marketing | “world-class”, “champions”, “YOUR STRONGEST SELF…” | About, CTABanner, etc. | UNVERIFIED (subjective) | Generic marketing, not factual counts | Optional owner tone review | No |
| A1-K02 | Offer | “Book a free assessment” | `CTABanner.tsx`, enquiry modal | AWAITING OWNER CONFIRMATION | No policy doc in repo | Confirm free assessment is offered | No |
| A1-K03 | Enquiry / accounts | No public checkout, online payment, visitor self-registration, or self-service member account creation on marketing URLs | Routes + copy + `verify-no-public-onboarding` | INDEPENDENTLY VERIFIED (product policy) | Visitors: browse plans, view `/memberships` prices, enquire only. `/payment` and `/register`: legacy noindex enquiry-only compatibility — not payment or sign-up. Staff: onboarding, staff-created accounts, payments in admin app | Preserve | No |

---

## Structured data vs visible content

**Note:** “Match” means **internally consistent** (same `businessInfo` source). It does not mean an independent business source has verified each fact.

| Field | Visible UI | JSON-LD | Internally consistent? |
|-------|------------|---------|------------------------|
| Name | Vyon Fit Club (footer, copy) | `BUSINESS_NAME` | Yes |
| Address | Contact, location page | `PostalAddress` in `GYM_JSON_LD` | Yes |
| Phone | Contact | `telephone` | Yes |
| Email | Contact | `email` | Yes |
| Hours | Hero, Contact, FAQ, location | `openingHoursSpecification` | Yes |
| Ratings | None displayed | None | Yes |

---

## Changes implemented (this branch)

1. **Footer:** `Memberships` quick link → `/memberships` (`MEMBERSHIPS_MARKETING_PATH`).
2. **`membershipsMarketingCopy.ts`:** FAQ answer updated for live pricing on `/memberships` (homepage still enquiry-first, no prices).
3. **`MembershipPlans.tsx`:** Homepage section subtitle references memberships page for pricing.
4. **`Contact.tsx`:** Removed “Reach out anytime” wording.
5. **Removed** dead code: `Testimonials.tsx`, `Stats.tsx` (unverified attributed reviews and statistics; not mounted on landing).

---

## AWAITING OWNER CONFIRMATION

1. **Opening hours** — Confirm Mon–Sat 6:00 AM–11:59 PM and Sun 11:00 AM–11:00 PM (and whether “11:59 PM” vs “midnight” closing should be worded differently). Single update point: `src/data/businessInfo.ts`.
2. **Testimonials strategy** — If member quotes should return: provide real quotes, names/initials, and permission; or use a “Read reviews on Google” CTA only (no fabricated stars).
3. **Public statistics** — If metrics (members, coaches, years, sessions) should appear: supply verified numbers or keep section removed.
4. **Social profiles** — Confirm Facebook/Instagram URLs; supply YouTube/WhatsApp when ready (`socialLinks.ts`).
5. **Free assessment** — Confirm “Book a free assessment” is accurate for all visitors.
6. **Public contact email** — Align website `vyonfitclub@gmail.com` with invoices/other channels if needed.
7. **Superlative marketing copy** — Optional brand review (world-class, premium, etc.) — not factual claims but YMYL-adjacent tone.

---

## Validation (run on branch)

Commands (from `frontend/`):

- `npm run build` (includes `tsc`, `verify-no-public-onboarding`, Vite build, prerender)
- Manual checks: homepage membership cards have no prices; “View membership” → `/memberships`; enquiry modals open; `/memberships` pricing unchanged; sitemap URLs unchanged.

Record build result in PR description after CI/local run.

---

## Registration and account policy (SEO documentation)

Aligned with `PHASE_2_IMPLEMENTATION_PLAN.md` — **not** independently verified by this audit beyond code guards and approved product rules:

| Audience | Allowed |
|----------|---------|
| **Public visitors** | Browse plans; view live prices on `/memberships`; submit membership enquiries |
| **Public visitors** | **Cannot** register themselves, create member accounts, or complete online checkout or payment on any public URL |
| **Vyon staff** | Membership onboarding; create accounts for active paying members when required; issue login credentials; **payment operations** via existing authenticated **admin** workflows (not public `/payment`) |
| **Existing members** | Use `/login` when staff have provided credentials — not a public payment path |
| **`/register`** | Legacy **noindex** compatibility route — not public self-registration; **no** `/join` planned |
| **`/payment`** | Legacy **noindex** public compatibility route — displays enquiry-only page; **no** online payment, checkout, or member payment functionality |

---

## References

- `docs/seo/PHASE_2_IMPLEMENTATION_PLAN.md` — A1 work list and definitive pricing/registration policy  
- `docs/seo/PHASE_2_SEO_AUDIT.md` — historical issues (partially superseded by later PRs)  
- `src/data/businessInfo.ts` — NAP and hours source of truth  