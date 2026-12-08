# LearnifyOps — Executive DBA Google Ads Landing Page (`apply.learnifyops.com`)

Production-ready Next.js 15 (App Router, TypeScript, Tailwind CSS) landing page engineered specifically for high-intent Doctor of Business Administration (DBA) Google Ads traffic, combining the conversion architecture of Golden Gate University's Online DBA layout with the **LearnifyOps.com** visual design system.

## Visual Brand System (Extracted from LearnifyOps.com)
- **Primary Emerald Teal:** `#065242` (`brand-teal`) / Deep `#043D31` (`brand-teal-deep`)
- **Deep Forest Footer:** `#042B23` (`brand-forest`)
- **Obsidian Charcoal:** `#0E1418` / `#11181C` (`brand-obsidian`, `brand-charcoal`)
- **Conversion Amber CTA:** `#F5A623` / Hover `#E09112` (`brand-amber`)
- **Warm Sand Metric Band:** `#F5F2EB` (`brand-sand`)
- **Soft Mist Surface & Mint Icon Tint:** `#F5F7F7` (`brand-mist`), `#E8F3F0` (`brand-mint`)
- **Typography:** `Plus Jakarta Sans` (display/headings) + `Inter` (UI/body) via `next/font/google`.

## Quick Start
```bash
npm install
cp .env.example .env.local
npm run dev
# Opens on http://localhost:3005
```

> **Zero-Setup Dev Persistence:** If `DATABASE_URL` is left empty locally, enquiries are automatically saved to `./.data/leads.jsonl` with full idempotency and 24-hour duplicate lead checks. When `DATABASE_URL` is configured (PostgreSQL), Prisma automatically persists records into the `dba_leads` table.

## Centralized Maintenance (`src/config/siteConfig.ts`)
Update pricing, legal entity details, social links, partner institutions, A/B-testable headlines, and FAQ content from a single file: `src/config/siteConfig.ts`.

## Unresolved Production Launch Blockers
Before pointing live paid Google Ads traffic to `apply.learnifyops.com`, resolve these items in `src/config/siteConfig.ts` and `.env.production`:
1. **Verified Pricing:** Populate `SITE_CONFIG.pricing` (`startingFee`, `monthlyInstalment`, `depositAmount`, `instalmentDurationMonths`) and set `isVerified: true`.
2. **Corporate Registration & Registered Office:** Populate `companyRegistrationNumber` and `registeredAddress`.
3. **Legal Documents:** Replace placeholder copy in `src/app/privacy-policy/page.tsx` and `src/app/terms/page.tsx` with approved company legal text.
4. **Official Social URLs:** Populate `linkedinUrl` and `instagramUrl` in `SITE_CONFIG.contact`.
5. **Tracking & QA Inspector:** Set `NEXT_PUBLIC_GTM_ID` in `.env.production` and set `NEXT_PUBLIC_SHOW_QA_INSPECTOR=false`.
