# Phase 2 — Implementation Plan (Organic Growth)

**Prerequisites:** Phase 1 deployed (`6f8b12f`); Phase 2A audit approved  
**Out of scope for this plan document:** Cloudflare DNS/proxy changes, Render/Neon, ZKTeco `adms.vyonfitclub.com`, Next.js migration, paid SEO tools

---

## Prioritization framework

| Priority | Meaning |
|----------|---------|
| P0 | Trust / correctness blockers (hours, false claims, NAP) |
| P1 | High impact organic + local, low infra risk |
| P2 | New URLs + rendering + performance depth |
| P3 | GBP operations, citations, ongoing content |

Effort: **S** (≤1 day), **M** (2–4 days), **L** (1–2 weeks with content waits)

---

## Track A — Technical (engineering)

### A1. Content correctness on existing homepage (P0, S)

**Impact:** Trust, local consistency, avoids misleading FAQ/schema expansion  

**Status (2026-12-04, PR #19):** Engineering consistency fixes are **implemented** on branch `seo/a1-trust-accuracy-audit`: hours/NAP centralized in `businessInfo.ts`, footer Memberships → `/memberships`, removed unused unverified testimonial/stat components, copy aligned with enquiry + pricing policy. See `docs/seo/A1_TRUST_ACCURACY_AUDIT.md`. **Authoritative opening hours** and other business claims (testimonials, stats, free-assessment offer, social URLs) **still require owner confirmation** — internal consistency is not proof of factual accuracy.

**Remaining work:**

- Owner provides authoritative hours → correct `businessInfo.ts` only if current published times are wrong  
- Testimonials strategy: owner-approved quotes **or** GBP-linked review CTA only  
- Confirm social profile URLs; add YouTube/WhatsApp when ready  
- Optional: reconcile public contact email with off-site NAP  

**Dependencies:** Business confirmation (hours, testimonials, offers)  
**Risks:** Low code risk; high reputational risk if owner confirmation skipped  

### A2. Hyperlocal on-page enhancement on `/` (P1, S)

**Impact:** Better relevance for Sector 43 / Sushant Lok queries without new URLs  

**Status (2026-12-04, branch `seo/a2-local-contact-footer-reviews`):**

- **Done:** Footer redesign (brand + hours + contact from `businessInfo.ts`); shared map presentation (`VyonGoogleMapEmbed`) on Contact and `/location/sushant-lok`; About/training image alts and About locality copy; Google Reviews UI with viewport-triggered fetch (no fabricated data).
- **Indexable footprint unchanged:** `/`, `/memberships`, `/location/sushant-lok` only.
- **Google reviews — not validated live** unless backend Places credentials are set and tested against a real API response. Frontend/backend contract: `GET /api/public/google-reviews` with `Cache-Control: no-store`. No client or server persistence of review text; frontend keeps data only in component state.

#### Google Places reviews — do not activate until (owner / legal)

Live integration must **remain off** (backend env unset) until **all** of the following are satisfied:

1. **Privacy Policy** and **Website Terms of Use** are owner/legal-approved (current site copies remain draft/noindex policy until approval — do not treat them as final).
2. Approved legal text incorporates applicable **Google Maps Platform** terms and privacy requirements for displaying Places data and user reviews.
3. **`GOOGLE_PLACES_PLACE_ID`** is verified against the official Vyon Fit Club Google Maps listing (must match `GOOGLE_MAPS_LISTING_URL` / embed in `businessInfo.ts`).

Engineering must **not** mark the integration “live” in docs until a real API response has been validated in a controlled test.

#### Google Cloud controls (configure before enabling credentials)

Do **not** assume quotas or alerts exist. Owner/Google Cloud admin should **before** setting Render env vars:

| Control | Action |
|---------|--------|
| API | Enable **Places API (New)** only on the existing project (no new project in this task). |
| API key | Server key in Render **only** (`GOOGLE_PLACES_API_KEY`); restrict key to Places API (New); use IP/app restrictions appropriate for Render egress. |
| Quota | Set a **low initial daily request cap** on Place Details (New) suited to marketing traffic; raise only after monitoring. |
| Billing | Ensure billing alerts / budget notifications; monitor usage by SKU in Cloud Console. |
| Abuse | Do not rate-limit by untrusted `X-Forwarded-For` or other client-supplied headers; rely on API key restrictions and platform quota. |

Render env: `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACES_PLACE_ID`, optional `GOOGLE_PLACES_REQUEST_TIMEOUT_SECONDS`. No Redis or additional paid cache layer.

**Remaining (optional):** Further homepage copy polish; owner-confirmed hours still pending in `businessInfo.ts`.

**GSC:** Monitor impressions queries after 4–8 weeks  

### A3. Public page architecture + router migration (P1, M)

**Impact:** Multiple indexable intents  
**Work:**

- Introduce `PublicLayout` (Navbar, Footer, `EnquiryModalProvider`, `GymJsonLd` scope per page)  
- Add routes **only** for approved pages in keyword map  
- **Memberships routing:**  
  - Marketing: `/memberships` → indexable page (**shipped**)  
  - **Not planned:** public `/join` or any visitor self-registration journey  
  - `/register` remains a **legacy, noindex compatibility route** — must **not** provide public self-registration (see registration policy below)  
  - Do **not** resurrect admin `getPlanCatalog` on public marketing URLs without auth strategy  
- Extend `src/seo/site.ts` + `documentMeta.ts` for per-route title/description/canonical  
- Update `sitemap.xml` + optional `lastmod`  

**Dependencies:** Content for each URL (Track B)  
**Risks:** Breaking enquiry flows or staff/member app navigation; regression test enquiry + legacy `/register`/`/login` compatibility  

### A4. Selective static prerender (P1, M–L)

**Impact:** Meaningful HTML for crawlers; better link previews  
**Approach (lowest risk order):**

1. **Spike branch:** `vite-plugin-prerender` (or equivalent) on Vercel build with routes: `/` only  
2. Verify `dist/` contains HTML with body text; curl prod preview  
3. Expand to new public routes  
4. Confirm Vercel serves static HTML before SPA rewrite (filesystem first — already standard)  
5. **Exclude** all private routes from prerender list  

**Dependencies:** Vercel build time/memory (Puppeteer/chromium); may need `install-chrome` on CI  
**Risks:** Hydration mismatch, build failures; **do not add dependency to main until spike passes**  
**Not:** Next.js, edge SSR  

**Alternative if prerender fails on free tier:** Ship Track A2 + B first; rely on Google JS rendering short term  

### A5. Performance — homepage-first (P2, M)

**Impact:** CWV, rankings indirect  
**Work:**

- Lazy-load admin/member/trainer route trees via `React.lazy` in router (homepage visitors avoid 893 KB feature payload)  
- Hero LCP: optional `<img fetchpriority="high">` layer (preserve design)  
- Preload hero WebP in `index.html` for `/` only  
- Review Cloudflare Insights necessity  

**Dependencies:** QA all admin flows after code-split  
**Measured baseline:** Prod JS ~893 KB, hero ~164 KB (2026-11-29)  

### A6. Structured data evolution (P2, S)

**Impact:** Rich results eligibility (not guaranteed)  

**Status:** `openingHoursSpecification` and `hasMap` are **already present** in `exerciseGymJsonLd.ts`, derived from `businessInfo.ts`. Future work is **verification and correction after owner confirms hours** (and map/listing URLs), not initial implementation.

**Work:**

- After owner confirms hours: update `businessInfo.ts` only if values must change (JSON-LD follows automatically)  
- **Never** add `AggregateRating` unless tied to verified third-party source  

**Dependencies:** Owner-confirmed hours; no GBP API integration  

### A7. SEO hygiene automation (P3, S)

- `scripts/generate-sitemap.ts` from route manifest  
- CI check: sitemap URLs return 200 on preview  
- Document Cloudflare robots + origin parity in `docs/seo/README.md`  

---

## Track B — Content (owner / marketing)

| ID | Deliverable | Page | Effort |
|----|-------------|------|--------|
| B1 | Authoritative hours + access policy | `/`, location, GBP | Owner |
| B2 | 300–600 word memberships explainer | `/memberships` | Owner + dev layout |
| B3 | PT process + enquiry CTA | `/personal-training` | Reuse + short copy |
| B4 | Class types + schedule (if real) | `/group-training` | Owner schedule |
| B5 | Location/directions + parking | `/location/sushant-lok` | Owner |
| B6 | Testimonial policy | Homepage | Legal/owner |
| B7 | Privacy Policy + Terms (minimal) | Footer URLs | Owner/legal |

**Approved public pricing and joining policy (not “no prices on the site”):**

| Surface | Policy |
|---------|--------|
| **Homepage** (`/#memberships` section) | Membership cards show plan names and benefits **only** — **no prices**. Enquire + View membership → `/memberships`. |
| **`/memberships`** | **Live** base prices, GST amount/percentage, and total payable from the **anonymous read-only public membership pricing API** (implemented and deployed on backend `main`; consumed by frontend PRs #16–#18). Visitors may browse plans, view prices, and **submit membership enquiries only**. |
| **Joining** | Enquiry-led and **staff-managed** in person. **No** public checkout, online payment, visitor self-registration, or self-service member account creation. |
| **`/register`** | **Legacy, noindex** compatibility route. Stays non-indexed. Must **not** be treated or documented as a public sign-up path. **No** public `/join` registration journey is planned. |
| **`/login`** | **Existing member login** for members who receive credentials from Vyon staff. Not a public registration entry point. Stays **noindex**. |
| **`/payment`** | **Legacy, noindex** public compatibility route that displays the **enquiry-only** page. Does **not** provide online payment, checkout, or member payment functionality. Stays **noindex**. |
| **Staff** | Handle membership onboarding; create accounts for **existing active, paying members** when required; issue login credentials to eligible members. **Payment operations** are handled through existing **authenticated admin** workflows — not through the public `/payment` route. |
| **Staff / member app** | Authorised staff and issued members use existing admin/member/trainer flows unchanged. |

**Public visitors can:** browse plans, view live prices on `/memberships`, submit enquiries. **Public visitors cannot:** register themselves, create member accounts, or pay online.

---

## Track C — Google Business Profile (operations, no code)

See **PHASE_2_SEO_AUDIT.md Appendix A**.

**Sequence:**

1. Fix website NAP + hours (Track B1)  
2. Update GBP to match exactly  
3. Add photos + services  
4. Review response playbook  
5. Submit sitemap in **Search Console** after new URLs exist  

**Requires:** Owner GBP manager access, Search Console property verification (`www` prefix)

---

## Track D — Analytics & measurement

| Item | Access needed | Purpose |
|------|---------------|---------|
| Google Search Console | Owner | Queries, indexing, CWV field |
| Google Analytics 4 | Owner | Landing page engagement, enquiry events |
| Vercel Analytics | Optional (free tier) | RUM without new vendor |

**Engineering:** Add GSC verification meta tag via `index.html` when owner provides token — small change, post-approval.

**Enquiry conversion:** Track `submitEnquiry` success as GA4 event (optional, privacy review).

---

## Dependencies graph (simplified)

```
Hours confirmation (B1)
    → Correct businessInfo.ts if needed (A1)
    → JSON-LD follows (A6 — already wired)
    → GBP update (C)

Location copy (B5) + map embed (A2)
    → /location/sushant-lok (A3)
    → Sitemap entry

Prerender spike (A4)
    → Multi-page rollout (A3)
    → Sitemap growth

/memberships marketing URL (shipped, A3 partial)
    → Ongoing memberships content (B2)
```

---

## Risks register

| Risk | Mitigation |
|------|------------|
| Cloudflare robots drift | Periodic curl check; no blind DNS edits |
| ADMS subdomain conflated with www changes | **Never** touch `adms.vyonfitclub.com` in www SEO work |
| Thin duplicate pages | Gate each URL on unique word count + owner sign-off |
| Prerender breaks enquiry modal | UAT on preview; exclude interactive-only paths |
| Marketing URLs reintroduce public self-registration or checkout | `verify-no-public-onboarding`; product policy above; E2E enquiry smoke |
| Fabricated reviews/hours | Owner audit sign-off checklist |

---

## Complexity estimates (engineering-only, after approval)

| Phase slice | Effort | Impact |
|-------------|--------|--------|
| A1 + A2 | S | High trust/local on `/` |
| A3 first URL (`/location/...`) | M | High local intent |
| A4 prerender spike | M | High crawl/snippet |
| A3 full service URLs (3 pages) | M | Medium-high breadth |
| A5 code-split | M | Medium performance |
| A6 schema hours (verify after owner) | S | Low–medium |

---

## Recommended implementation sequence

1. **P0 — Owner workshop (no code):** hours, classes schedule, testimonials, pickleball, free-assessment offer.  
2. **A1 — Homepage truth fixes** — engineering pass done (PR #19); **merge after owner reviews audit**.  
3. **A2 — Map embed + local copy on `/`.**  
4. **A4 — Prerender spike on preview** ( `/` only ).  
5. **A3 + B5 — `/location/sushant-lok`** first new URL (highest local ROI).  
6. **GSC + sitemap submit** (owner).  
7. **A3 + B2/B3/B4 — Service pages** one at a time with prerender + sitemap.  
8. **C — GBP alignment** after website NAP stable.  
9. **A5 — Code-split** when bandwidth allows.  

---

## What not to do in Phase 2 implementation

- Pickleball page without facility  
- Public trainer roster without verified bios  
- Paid rank trackers / AI content farms  
- Cloudflare/WAF changes affecting ADMS  
- Expanding public membership API beyond anonymous read-only plan pricing (already deployed)  
- Public `/join` or any visitor self-registration / self-service account creation journey  
- Review schema from on-page testimonials  

---

## Approval gates before coding

- [ ] This audit + page map + plan approved  
- [ ] Hours / 24/7 / testimonials decisions documented  
- [ ] First URL chosen (recommend `/location/sushant-lok`)  
- [ ] Prerender spike go/no-go  
- [x] Memberships marketing URL + enquiry-only joining (shipped; no public registration)  