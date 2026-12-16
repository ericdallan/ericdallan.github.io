# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite + TypeScript + shadcn/ui (Tailwind CSS v4) with client-side dedicated routes per menu item, built and deployed to GitHub Pages via GitHub Actions.

## Users

Primary audience: technical recruiters and engineering managers evaluating Subagja Eric Dallan for senior/mid-to-senior Full Stack Web Developer and enterprise systems roles. They scan career trajectory and technical stack in seconds, inspect 1–2 relevant case studies in depth without excessive vertical scrolling, and either test live commercial demos or reach out via LinkedIn, GitHub, or email.

## Product Purpose

A personal technical portfolio and interactive CV for Subagja Eric Dallan that replaces long single-page scrolling with simple, zero-confusion dedicated pages — one per navigation menu item — so visitors can move effortlessly between career overview, job history, internal enterprise engineering case studies, live commercial accounting/POS demos & deep-dives, System Analyst work, and contact channels.

## Positioning

Combines hands-on enterprise full-stack engineering (Laravel 12–13, workflow automation, GIS/Leaflet.js logistics analytics, ERP/SAP master data governance, multi-entity SOP & DVAC audit platforms, legacy IMAP automation) with rare real-world external financial auditing experience — demonstrating end-to-end systems where data integrity, auditability, and operational accuracy are engineered in from day one.

## Operating Context

- Viewed on desktop laptops/monitors in office lighting by recruiters and hiring managers, and occasionally on mobile when opened from LinkedIn/resume links.
- Needs effortless navigation across 6 dedicated pages (`Overview`, `Experience`, `Enterprise`, `Commercial Work`, `System Analyst`, `Contact`) with minimal vertical scrolling on each view.
- Supports both English (`EN`) and Indonesian (`ID`) readers, and both Dark and Light theme preferences persisted locally.

## Capabilities and Constraints

- **6 Dedicated Pages (client-side routed with clean GitHub Pages SPA fallback / hash or static routes):**
  1. `Overview` (Home): concise identity, current role (`Full Stack Web Developer` at PT Niramas Utama, May 2026–Present), brief bio, proof highlights, and direct paths to each dedicated section.
  2. `Experience`: complete LinkedIn-backed career timeline across 3 roles (`PT Niramas Utama`, `PT. Integrasindo Multi Kreasi`, `PT Jasamarga Related Business`) with deep links into relevant project pages.
  3. `Enterprise`: 5 NDA-safe PT Niramas Utama internal engineering case studies (`E1`–`E5`) accessible via fast in-page selection without long stacked scrolls.
  4. `Commercial Work`: 3 live product demo links (`inni Akun Digi`, `inni POS`, integrated full version) plus 5 engineering case studies (`01`–`05`) from PT. Integrasindo Multi Kreasi.
  5. `System Analyst`: 4 analysis & design projects (`SA 01`–`04`) plus Google Drive portfolio link.
  6. `Contact`: direct links to LinkedIn, GitHub, email (`ericsubagja66@gmail.com`), Google Drive System Analyst portfolio, and `inniakundigi.co.id`.
- **Strict NDA Confidentiality:** Internal enterprise projects (`E1`–`E5`) have no public demo URLs and must never expose internal app codenames, vendor/brand names, subsidiary codes, database/table names, ports, SOP numbers, default credentials, or internal code-audit findings.
- **Honest Scope Attribution:** `E1` credits collaboration with Data Engineers; `E2` and `E5` clearly note focused module/feature enhancements on existing internal systems.
- **Bilingual (`EN` / `ID`) & Theme (`Dark` / `Light`):** Every visible label, case study, tooltip, and navigation item must remain 100% localized in both English and natural, non-stiff Indonesian, with persisted theme and language preferences.
- **Hosting Constraint:** Deployed as static output to GitHub Pages via GitHub Actions (must handle relative base path and client-side routing cleanly on reload).

## Brand Commitments

- **Name:** Subagja Eric Dallan (`ED`)
- **Current Role:** Full Stack Web Developer — PT Niramas Utama (May 2026–Present)
- **Location:** Bekasi, Jawa Barat, Indonesia
- **Standing Visual Preference:** Clean monochrome shadcn/ui developer sidebar workspace crafted to sit alongside Linear, Vercel Dashboard, and shadcn/ui Docs (dark-first with full light-mode parity, ultra-crisp zinc surfaces, restrained precision, zero visual noise).
- **Voice:** Direct, authentic, engineering-first; natural Indonesian in `ID` mode (matching developer vocabulary rather than stiff literal translations).
- **Existing Links:** `https://www.linkedin.com/in/subagja-eric-dallan-5723811b9/`, `https://github.com/ericdallan`, `mailto:ericsubagja66@gmail.com`, `https://drive.google.com/drive/folders/1x9OoRcKJd_ROL3LBcFxqNqrdwLxVhBLb`, `https://inniakundigi.co.id`, `https://demo.inniakundigi.co.id`, `https://demo-pos.inniakundigi.co.id`.

## Evidence on Hand

- All verified bilingual copy and facts live in `js/translations.js` (to be migrated cleanly into typed TypeScript data modules):
  - 3 verified LinkedIn roles (`PT Niramas Utama`, `PT. Integrasindo Multi Kreasi`, `PT Jasamarga Related Business`).
  - 5 sanitized Enterprise Case Studies (`E1`–`E5`) with Problem, Built, Architecture Flows, Capabilities, Key Challenge, Tech Stack, and Result metrics.
  - 3 live commercial demo links + 5 Commercial Case Studies (`01`–`05`).
  - 4 System Analyst project summaries + Google Drive link.
- **Absences (do not fabricate):** No personal portrait photo, no internal app screenshots, no proprietary company metrics or revenue figures.

## Product Principles

1. **Zero-confusion navigation:** One clear menu item per dedicated page; visitors always know where they are and never hunt through a massive single scroll.
2. **Low-scroll density:** Every page fits comfortably within ~1–2 viewports by organizing multi-item case studies with instant selection controls.
3. **Proof over hype:** Show concrete architecture flows, real technical challenges solved, and honest ownership scopes instead of generic marketing claims.
4. **Clean, maintainable engineering:** Modular TypeScript data, semantic shadcn/ui components, small single-responsibility modules, and strict NDA safety.

## Accessibility & Inclusion

- Keyboard-navigable tabs, sidebar/navigation, dialogs/drawers, and focus-visible states via accessible shadcn/ui primitives.
- High readability and ≥4.5:1 text contrast in both Dark and Light themes across desktop and mobile viewports.
