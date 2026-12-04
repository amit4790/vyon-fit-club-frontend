# Phase 2 — Keyword & Public Page Map

**Site:** https://www.vyonfitclub.com/  
**Canonical host:** `www`  
**Constraint:** No thin doorway pages; no services the business does not offer; no invented prices, hours, reviews, or staff credentials.

Keyword clusters below are **search-intent candidates only** (no volume or ranking data).

---

## Current indexable footprint

| URL | Index? | Role | Status |
|-----|--------|------|--------|
| `https://www.vyonfitclub.com/` | Yes | Homepage: sections, enquiry, no prices on membership cards | **Shipped** |
| `https://www.vyonfitclub.com/memberships` | Yes | Membership marketing: tier copy, **live API pricing** (base, GST, total), enquiry CTAs | **Shipped** (indexable marketing URL) |
| `https://www.vyonfitclub.com/location/sushant-lok` | Yes | Hyperlocal NAP, hours, map, directions | **Shipped** (indexable marketing URL) |
| `/#about`, `/#memberships`, etc. | N/A (fragments) | Same document as `/`; not separate canonical URLs | — |
| `/login`, `/register`, `/payment`, `/admin/*`, … | No | Member login (`/login`); legacy noindex compatibility (`/register`, `/payment` → enquiry-only); **no** public registration, checkout, or online payment | `noindex` / non-marketing |

Listed in `public/sitemap.xml`: `/`, `/memberships`, `/location/sushant-lok`.

**A2 (in progress on `seo/a2-local-contact-footer-reviews`):** Footer hours/contact from `businessInfo.ts`; shared map + Google Reviews on Contact and location page. No new indexable URLs.

**Future candidate URLs** (not shipped): `/personal-training`, `/group-training` — only after verified content and confirmed offerings.

---

## Candidate URL evaluation matrix

### `/` (homepage)

| Dimension | Assessment |
|-----------|------------|
| **Search intent** | Branded + broad “gym Gurugram”, “premium fitness club” |
| **User value** | Overview, enquiry, navigation to sections |
| **Original content required** | Hyperlocal intro copy (Sushant Lok, Sector 43), confirmed hours (once approved), clarify offerings |
| **Reusable content** | All landing sections |
| **Metadata** | Exists; enhance title/description with **one** local modifier (e.g. Sushant Lok) after owner approval |
| **Internal linking** | Hub for future child pages |
| **Index now?** | **Yes** (already) — improve on-page before new URLs |

---

### `/memberships`

| Dimension | Assessment |
|-----------|------------|
| **Search intent** | “Gym membership Gurugram”, “membership plans Sushant Lok” |
| **User value** | Dedicated page: tier benefits, enquiry journey, FAQs; **live** base price, GST, and total payable from public read-only API; joining remains staff-managed (no checkout) |
| **Original content required** | Ongoing owner/marketing copy expansion beyond baseline; homepage cards remain **without** prices |
| **Reusable content** | `LANDING_MEMBERSHIP_PLANS`, `MembershipPlanCards`, `MembershipsMarketing`, `membershipsMarketingCopy` |
| **Metadata** | Per-route title/description/canonical in `site.ts` / `RouteSeo` |
| **Internal linking** | Navbar, footer → `/memberships`; homepage “View membership” |
| **Index?** | **Yes — shipped** (indexable marketing URL in sitemap; prerendered HTML) |
| **Risk** | Do not conflate with legacy admin `pages/Memberships` catalog. Do not document `/register` as public onboarding — it is a **noindex legacy route**; joining is enquiry + **staff-created** accounts only. |

---

### `/personal-training`

| Dimension | Assessment |
|-----------|------------|
| **Search intent** | “Personal trainer Gurugram”, “personal training Sushant Lok” |
| **User value** | High for PT-led gym; explain process (assessment, enquiry), who it’s for |
| **Original content required** | Process steps, expectations, safety, booking via enquiry — **no fabricated trainer bios** unless sourced |
| **Reusable content** | `PersonalTraining` section (note: currently under `id="trainers"`) |
| **Metadata** | Service-focused title + description + canonical |
| **Internal linking** | Homepage, `/memberships`, location page |
| **Index?** | **Future candidate** — substantive page + verified PT offer; not shipped |

---

### `/group-classes` (or `/group-training` to match section id)

| Dimension | Assessment |
|-----------|------------|
| **Search intent** | “Group fitness Gurugram”, “HIIT classes Gurugram” |
| **User value** | Medium–high if class types on site are **actually scheduled** |
| **Original content required** | Class types, schedule **only if verified**, coach-led vs self-guided, how to join |
| **Reusable content** | `GroupTraining` section |
| **Metadata** | Class-focused |
| **Internal linking** | Memberships, homepage |
| **Index?** | **Future candidate** — confirm real class timetable with owner first; not shipped |

**Note:** Prefer slug `/group-training` for consistency with `#group-training` unless marketing prefers “classes” for search language.

---

### `/pickleball`

| Dimension | Assessment |
|-----------|------------|
| **Search intent** | Local pickleball queries |
| **User value** | **None today** — **no mention in codebase** |
| **Original content** | N/A |
| **Reusable content** | None |
| **Index?** | **Not at all** unless business confirms courts, hours, pricing, and photography |

---

### `/trainers`

| Dimension | Assessment |
|-----------|------------|
| **Search intent** | “Gym trainers Gurugram”, named coach queries |
| **User value** | High **only** with real profiles (name, credentials **verified**, photo release) |
| **Original content required** | Staff roster from owner; admin `AdminTrainers` is **not** public data |
| **Reusable content** | None suitable today (nav “Trainers” ≠ roster) |
| **Index?** | **Not now** — rename nav to “Personal Training” on homepage before creating `/trainers` roster page |

---

### `/location/sushant-lok` (or `/gym-sector-43-gurugram`)

| Dimension | Assessment |
|-----------|------------|
| **Search intent** | “Gym Sushant Lok”, “Sector 43 gym”, directions, parking, landmarks |
| **User value** | High for local pack + organic local |
| **Original content required** | Directions, landmarks (Sri Ram Complex), parking/metro, embedded map, NAP, **confirmed hours**, area served |
| **Reusable content** | `Contact` NAP |
| **Metadata** | Hyperlocal title |
| **Internal linking** | Prominent from homepage + footer |
| **Index?** | **Yes — shipped** (indexable URL in sitemap; map embed + NAP; hours from `businessInfo.ts` — owner should still confirm accuracy) |

---

## Keyword → page mapping (proposed, not implemented)

| Intent cluster (candidate) | Primary page | Secondary support |
|--------------------------|--------------|-------------------|
| Vyon Fit Club (brand) | `/` | GBP |
| Gym Gurugram (broad) | `/` then `/location/...` | GBP categories |
| Gym Sushant Lok / Sector 43 | `/location/sushant-lok` | `/` intro |
| Gym membership Gurugram | `/memberships` | `/` #memberships |
| Personal training Gurugram | `/personal-training` | Enquiry modal |
| Group fitness / HIIT Gurugram | `/group-training` | `/memberships` |
| Gym near me (local) | GBP + location page | Strong NAP, map |

---

## Pages explicitly not for organic index

| Path | Reason |
|------|--------|
| `/login` | Existing **member** login (credentials issued by staff) — not public registration |
| `/register` | **Legacy, noindex** compatibility route — must stay non-indexed; **not** public self-registration; no `/join` planned |
| `/payment` | **Legacy, noindex** public compatibility route — shows enquiry-only page; **no** online payment, checkout, or member payment. Staff payment work stays in authenticated admin workflows. |
| `/admin/*`, `/member/*`, `/trainer/*`, `/gym/*` | Authenticated application |
| Legacy `pages/Memberships` (if ever reattached) | Admin-priced catalog behind authenticated API |

**Public marketing** (`/`, `/memberships`, `/location/…`): browse plans, view prices on `/memberships`, submit enquiries only. Member accounts are created by **authorised staff** for eligible active members.

---

## Content guardrails (owner confirmation required)

Before any new page ships:

- [ ] Confirmed opening hours (single source)  
- [ ] Confirm whether 24/7 or “Ultimate” tier exists  
- [ ] Confirm group class schedule  
- [ ] Confirm PT assessment offer copy  
- [ ] Approve use of testimonials (real names / consent) or replace with enquiry-only social proof  
- [ ] Real map embed + GBP pin alignment  
- [ ] Pickleball yes/no  

---

## Sitemap evolution

**Current (shipped):** `public/sitemap.xml` lists `/`, `/memberships`, `/location/sushant-lok`.

**Future:** Add only approved marketing URLs (e.g. `/personal-training`, `/group-training`) after unique canonical content, prerender, and metadata exist. Optional `lastmod` from deploy date (manual or CI).