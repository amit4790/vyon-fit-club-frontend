# Phase 2 — Keyword & Public Page Map

**Site:** https://www.vyonfitclub.com/  
**Canonical host:** `www`  
**Constraint:** No thin doorway pages; no services the business does not offer; no invented prices, hours, reviews, or staff credentials.

Keyword clusters below are **search-intent candidates only** (no volume or ranking data).

---

## Current indexable footprint

| URL | Index? | Role |
|-----|--------|------|
| `https://www.vyonfitclub.com/` | Yes | Entire marketing story + enquiry |
| All other routed URLs | No or redirect | App, auth, payment, hash-only sections |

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
| **User value** | High **if** dedicated page explains tiers, who each plan is for, how to join (enquire), FAQs — **without** public prices unless business chooses |
| **Original content required** | 300–600+ words unique to memberships: comparison table (benefits not prices), join process, FAQ snippet, CTA — **not** a copy-paste of homepage cards only |
| **Reusable content** | `LANDING_MEMBERSHIP_PLANS`, `MembershipPlans` component |
| **Metadata** | Unique title/description/canonical; add to sitemap when live |
| **Internal linking** | From homepage nav (real URL), footer, service pages → memberships |
| **Index?** | **Later** — after (1) content expansion, (2) **routing migration** so `/memberships` is not only `Navigate` to hash (today: public redirect; legacy `pages/Memberships` is admin-priced flow — **must not break**) |
| **Risk** | Colliding with `Navigate to="/#memberships"` and `Registration → /memberships`; needs explicit router plan |

**Recommendation:** **Indexable later** as marketing URL; keep onboarding `/register` + admin catalog **noindex** and separate paths (e.g. `/join` or retain register only).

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
| **Index?** | **Later** — substantive page + prerender spike |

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
| **Index?** | **Later** — confirm real class timetable with owner first |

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
| **Index?** | **High priority later** — after map embed + hours confirmation |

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
| `/login`, `/register`, `/payment` | Funnel / auth |
| `/admin/*`, `/member/*`, `/trainer/*`, `/gym/*` | Application |
| Legacy `pages/Memberships` (if ever reattached) | Priced catalog behind admin API |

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

## Sitemap evolution (future)

When indexable pages go live, extend `public/sitemap.xml` (or build-time generator) with:

1. `/`  
2. Approved marketing URLs only  
3. Optional `lastmod` from deploy date (manual or CI)

Do not add URLs before unique canonical content and prerender/metadata strategy exist.