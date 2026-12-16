---
name: "Subagja Eric Dallan — Technical Portfolio"
description: "Monochrome dark-first zinc engineering dossier with persistent sidebar navigation, dedicated low-scroll routes, and crisp light-mode parity."
colors:
  zinc-action: "oklch(0.965 0.002 286.375)"
  charcoal-action: "oklch(0.21 0.006 285.885)"
  emerald-live: "oklch(0.723 0.175 162.48)"
  emerald-live-light: "oklch(0.596 0.145 163.225)"
  obsidian-canvas: "oklch(0.13 0.004 285.823)"
  rail-slate: "oklch(0.148 0.004 285.823)"
  carbon-surface: "oklch(0.165 0.005 285.823)"
  rail-accent-dark: "oklch(0.22 0.006 285.885)"
  zinc-recessed: "oklch(0.225 0.006 285.885)"
  chalk-ink: "oklch(0.985 0 0)"
  ash-ink: "oklch(0.71 0.012 286.067)"
  hairline-dark: "oklch(1 0 0 / 10%)"
  hairline-rail-dark: "oklch(1 0 0 / 9%)"
  stroke-input-dark: "oklch(1 0 0 / 14%)"
  focus-ring-dark: "oklch(0.556 0.014 286.067)"
  paper-canvas: "oklch(1 0 0)"
  alabaster-rail: "oklch(0.985 0.001 286.375)"
  mist-recessed: "oklch(0.967 0.001 286.375)"
  rail-accent-light: "oklch(0.945 0.003 286.375)"
  graphite-ink: "oklch(0.141 0.005 285.823)"
  pewter-ink: "oklch(0.46 0.012 285.9)"
  hairline-light: "oklch(0.91 0.004 286.32)"
  focus-ring-light: "oklch(0.65 0.015 286.067)"
typography:
  display:
    fontFamily: "\"Geist Variable\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.625rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "\"Geist Variable\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "\"Geist Variable\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.025em"
  body:
    fontFamily: "\"Geist Variable\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  body-compact:
    fontFamily: "\"Geist Variable\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "\"Geist Variable\", ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0em"
  mono-metric:
    fontFamily: "\"Geist Mono Variable\", ui-monospace, SFMono-Regular, monospace"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.025em"
    fontFeature: "\"tnum\" 1"
  mono-code:
    fontFamily: "\"Geist Mono Variable\", ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0em"
    fontFeature: "\"tnum\" 1"
rounded:
  sm: "0.3rem"
  md: "0.4rem"
  lg: "0.5rem"
  xl: "0.7rem"
  4xl: "1.3rem"
  full: "9999px"
spacing:
  2xs: "4px"
  xs: "8px"
  compact: "10px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.zinc-action}"
    textColor: "{colors.graphite-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "32px"
    padding: "0 10px"
  button-primary-hover:
    backgroundColor: "color-mix(in oklab, oklch(0.965 0.002 286.375) 80%, transparent)"
  button-outline:
    backgroundColor: "color-mix(in oklab, oklch(1 0 0 / 14%) 30%, transparent)"
    textColor: "{colors.chalk-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "32px"
    padding: "0 10px"
  button-outline-hover:
    backgroundColor: "color-mix(in oklab, oklch(1 0 0 / 14%) 50%, transparent)"
  button-secondary:
    backgroundColor: "{colors.zinc-recessed}"
    textColor: "{colors.chalk-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    height: "32px"
    padding: "0 10px"
  button-secondary-hover:
    backgroundColor: "color-mix(in oklch, oklch(0.225 0.006 285.885), oklch(0.985 0 0) 5%)"
  button-sm:
    rounded: "{rounded.md}"
    height: "28px"
    padding: "0 10px"
  badge-secondary:
    backgroundColor: "{colors.zinc-recessed}"
    textColor: "{colors.chalk-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.4xl}"
    height: "20px"
    padding: "2px 8px"
  badge-outline:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.4xl}"
    height: "20px"
    padding: "2px 8px"
  card-default:
    backgroundColor: "{colors.carbon-surface}"
    textColor: "{colors.chalk-ink}"
    rounded: "{rounded.xl}"
    padding: "16px"
  card-compact:
    backgroundColor: "{colors.carbon-surface}"
    textColor: "{colors.chalk-ink}"
    rounded: "{rounded.xl}"
    padding: "12px"
  sidebar-item:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "32px"
    padding: "8px"
  sidebar-item-active:
    backgroundColor: "{colors.rail-accent-dark}"
    textColor: "{colors.chalk-ink}"
  tabs-list:
    backgroundColor: "{colors.zinc-recessed}"
    textColor: "{colors.ash-ink}"
    rounded: "{rounded.lg}"
    padding: "4px"
  tabs-trigger-active:
    backgroundColor: "color-mix(in oklab, oklch(1 0 0 / 14%) 30%, transparent)"
    textColor: "{colors.chalk-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  flow-node:
    backgroundColor: "{colors.zinc-recessed}"
    textColor: "{colors.chalk-ink}"
    typography: "{typography.mono-code}"
    rounded: "{rounded.md}"
    padding: "2px 8px"
---

# Design System: Subagja Eric Dallan Technical Portfolio

## Overview
**Creative North Star: "The Engineering Dossier"**

This portfolio behaves like an operational developer workspace rather than a marketing brochure. Built with shadcn/ui (`radix-nova`) on React and Tailwind CSS v4, it replaces long single-page scrolls with six dedicated, low-scroll routes hosted inside a persistent sidebar shell. Every screen prioritizes rapid scanning for technical recruiters and engineering managers: clear hierarchy, concrete architecture schematics, tabular metrics, and zero decorative chrome.

The visual system is dark-first with full light-mode parity, anchored by perceptual OKLCH cool-zinc surfaces (refined from raw zinc hex references into calibrated OKLCH lightness steps around hue 286). It deliberately rejects neon-terminal clichés, decorative gradients, background glows, eyebrow kickers, and lifted drop-shadow cards. Color appears in only one place: an emerald dot signaling an active current role, leaving monochrome contrast and hairline rules to carry every structural distinction.

**Key Characteristics:**
- Dark-first monochrome cool-zinc palette in perceptual OKLCH with instant, zero-smear light-mode parity.
- Persistent 256px desktop sidebar navigation rail (collapsing to a 48px icon rail and a 288px mobile sheet) paired with a 56px sticky breadcrumb header.
- Tight information density engineered so Overview, Experience, Enterprise, Commercial, System Analyst, and Contact fit cleanly within 1–2 viewports.
- Dual-face Geist typography pairing variable geometric sans-serif prose with strict functional Geist Mono for tabular metrics, codes, dates, URLs, and flow schematics.
- Flat tonal surface stepping and 1px hairline dividers in place of decorative shadows or ambient gradients.

## Colors
An austere, cool-zinc monochrome palette built in perceptual OKLCH around hue 285.8°–286.4°, punctuated solely by a single semantic emerald status signal.

### Primary
- **Zinc Action** (`oklch(0.965 0.002 286.375)`): Primary dark-mode CTA fill, sidebar monogram block, and text selection highlight (`--primary`), paired with Graphite Ink text (`oklch(0.141 0.005 285.823)`).
- **Charcoal Action** (`oklch(0.21 0.006 285.885)`): Primary light-mode CTA fill, sidebar monogram block, and secondary/accent button text (`--primary` in light mode), paired with Chalk Ink (`oklch(0.985 0 0)`).

### Secondary
- **Emerald Live** (`oklch(0.723 0.175 162.48)`): Dark-mode live status dot (`--status-live`) used exclusively on the active role badge in Overview and Experience.
- **Emerald Live Light** (`oklch(0.596 0.145 163.225)`): Deepened light-mode emerald (`--status-live` on `:root`) preserving clear legibility against white and pale zinc surfaces.

### Neutral
- **Obsidian Canvas** (`oklch(0.13 0.004 285.823)`): Primary dark workspace background (`--background`).
- **Rail Slate** (`oklch(0.148 0.004 285.823)`): Dark sidebar navigation background (`--sidebar`), stepping +0.018 lightness above the canvas.
- **Carbon Surface** (`oklch(0.165 0.005 285.823)`): Dark card, divided list shell, alert, and popover surface (`--card`), stepping +0.035 lightness above the canvas.
- **Rail Accent Dark** (`oklch(0.22 0.006 285.885)`): Active and hover highlight for dark sidebar menu buttons (`--sidebar-accent`).
- **Zinc Recessed** (`oklch(0.225 0.006 285.885)`): Dark muted fill for secondary buttons, badges, tab trays, flow nodes, and icon wells (`--secondary`, `--muted`, `--accent`).
- **Chalk Ink** (`oklch(0.985 0 0)`): Primary dark-mode foreground text and light-mode primary button text (`--foreground` dark / `--primary-foreground` light).
- **Ash Ink** (`oklch(0.71 0.012 286.067)`): Dark-mode secondary prose, subtitles, captions, and inactive icons (`--muted-foreground`).
- **Hairline Dark** (`oklch(1 0 0 / 10%)`): Dark-mode structural dividers, list borders, separators, and scrollbar thumbs (`--border`).
- **Hairline Rail Dark** (`oklch(1 0 0 / 9%)`): Subtle vertical seam separating the dark sidebar rail from the main workspace (`--sidebar-border`).
- **Stroke Input Dark** (`oklch(1 0 0 / 14%)`): Dark-mode outline button strokes, toggle group borders, and active tab surfaces at 30%–50% opacity (`--input`).
- **Focus Ring Dark** (`oklch(0.556 0.014 286.067)`): Dark-mode keyboard focus outline and halo base (`--ring`, `--sidebar-ring`).
- **Paper Canvas** (`oklch(1 0 0)`): Pure white light-mode workspace, card, and popover surface (`--background`, `--card`).
- **Alabaster Rail** (`oklch(0.985 0.001 286.375)`): Light-mode sidebar surface (`--sidebar`), gently tinted below white.
- **Mist Recessed** (`oklch(0.967 0.001 286.375)`): Light-mode secondary button, badge, tab tray, footer band, and flow node fill (`--secondary`, `--muted`, `--accent`).
- **Rail Accent Light** (`oklch(0.945 0.003 286.375)`): Light-mode active and hover state for sidebar navigation buttons (`--sidebar-accent`).
- **Graphite Ink** (`oklch(0.141 0.005 285.823)`): Primary light-mode foreground ink and dark-mode primary button ink (`--foreground` light / `--primary-foreground` dark).
- **Pewter Ink** (`oklch(0.46 0.012 285.9)`): Light-mode secondary prose and metadata maintaining ≥4.5:1 contrast on Paper Canvas and Mist Recessed (`--muted-foreground`).
- **Hairline Light** (`oklch(0.91 0.004 286.32)`): Light-mode structural borders, dividers, input strokes, and sidebar seam (`--border`, `--input`, `--sidebar-border`).
- **Focus Ring Light** (`oklch(0.65 0.015 286.067)`): Light-mode keyboard focus outline and halo base (`--ring`, `--sidebar-ring`).

### Named Rules
**The Single-Chroma Status Rule.** Chromatic color is prohibited across layout chrome, buttons, headings, and badges; only the 8px live status dot (`--status-live`) may carry non-neutral hue, making active employment status immediately scannable without competing with technical proof.

**The Perceptual Zinc Parity Rule.** Every semantic CSS custom property (`--background`, `--card`, `--muted`, `--foreground`, `--muted-foreground`, `--border`, `--status-live`) must ship calibrated OKLCH values in both `.dark` and `:root` so switching themes preserves exact contrast hierarchy without per-component color overrides.

## Typography
**Display & Body Font:** `"Geist Variable", ui-sans-serif, system-ui, sans-serif` (self-hosted via `@fontsource-variable/geist`, aliased to both `--font-sans` and `--font-heading`). Crisp geometric neutrality with tight negative tracking at display sizes and generous readability at dense 13px–14px engineering copy.

**Monospace Font:** `"Geist Mono Variable", ui-monospace, SFMono-Regular, monospace` (self-hosted via `@fontsource-variable/geist-mono`). Clean, tabular technical face paired at matching x-height with Geist Variable.

### Hierarchy
- **Display** (`700`, `2.625rem` / 42px desktop and `2.25rem` / 36px mobile, line-height `1.08`, tracking `-0.03em`): Reserved strictly for the Overview identity `<h1>`.
- **Headline** (`600`, `1.875rem` / 30px desktop and `1.5rem` / 24px mobile, line-height `1.2`, tracking `-0.025em`): Dedicated page `<h1>` headers across Experience, Commercial Work, System Analyst, and Contact.
- **Title** (`600`, `1.125rem` / 18px desktop and `1rem` / 16px mobile, line-height `1.35`, tracking `-0.025em`): Active case study titles, commercial demo row headings, analyst project titles, and card headers (standard `CardTitle` sets 16px medium; compact `CardTitle` steps to 14px medium).
- **Body** (`400`, `0.875rem` / 14px, line-height `1.625`, tracking `0em`): Default prose, experience highlights, card descriptions, and demo summaries (Overview bio steps up to 15px on `md+` with a `max-w-3xl` measure).
- **Body Compact** (`400`, `0.8125rem` / 13px, line-height `1.45`, tracking `0em`): High-density case study Problem, Built, and Key Challenge descriptions designed to fit complete technical dossiers without long scrolling.
- **Label** (`500`, `0.75rem` / 12px, line-height `1.4`, tracking `0em`): Badges, spec-strip field names, metadata captions, sidebar subtitles, and toggle labels (micro case badges and metric labels tighten to 11px).
- **Mono Metric** (`600`, `1rem` / 16px, line-height `1.3`, tracking `-0.025em`, `tnum` enabled): Case study Result KPI values inside the 3-column metric strip.
- **Mono Code** (`400`, `0.75rem` / 12px, line-height `1.4`, tracking `0em`, `tnum` enabled): Case identifiers (`E1`–`E5`, `01`–`05`), architecture flow chips and operators, employment date ranges, demo URLs, pagination counters, and sidebar item counts (`11px`).

### Named Rules
**The Functional Mono Rule.** Geist Mono is reserved exclusively for machine-like data — case codes, KPI metrics, date ranges, URLs, architecture flow nodes, and tabular counts — and is never used as a decorative heading or prose typeface. Audit test: removing `font-mono` from any non-data heading should leave zero matches across `src/pages/`.

## Layout
The application uses a fixed workspace shell composed of a collapsible left sidebar and a centered, low-scroll main canvas:

- **Sidebar Rail:** Expanded desktop width of `256px` (`16rem`), collapsing to a `48px` (`3rem`) icon rail via the header toggle button or `Ctrl/Cmd+B`. Below `768px` (`md`), the sidebar becomes an off-canvas `288px` (`18rem`) sheet drawer while language and theme controls surface inside the top bar.
- **Sticky Workspace Header:** Fixed `56px` (`3.5rem`) height, pinned to `top: 0` at `z-20`, horizontally padded `16px` mobile / `24px` desktop (`md+`), containing the sidebar trigger, a `16px` vertical hairline separator, route breadcrumb, and right-aligned current role context (`lg+`).
- **Main Content Canvas:** Centered single column capped at `1152px` (`max-w-6xl`), padded `16px` horizontally on mobile and `32px` on `md+`, with a consistent `20px` top and bottom padding. Route changes reset scroll position instantaneously (`behavior: "instant"`).
- **Responsive Breakpoints:** `sm` (`640px` — breadcrumb parent link, 2-column spec strip, inline contact row actions, compact tab list wrapping), `md` (`768px` — desktop sidebar mount threshold, 3-column Overview entry grid, horizontal Commercial/Analyst list rows), and `lg` (`1024px` — 4-column Overview spec strip, 12-column `7/5` Case Study split, 12-column `4/8` Experience timeline split).
- **Spacing Rhythm:** Built on a 4px grid (`4px`, `8px`, `10px`, `12px`, `16px`, `20px`, `24px`, `32px`). Page-level vertical flow uses `16px`–`20px` section gaps (`gap-4` / `gap-5`), tightening to `10px`–`12px` (`gap-2.5` / `gap-3`) inside dense multi-panel case studies.

## Elevation & Depth
This is a flat, hairline-contained system that separates layers through calibrated tonal stepping rather than drop shadows.

In dark mode, hierarchy climbs subtly in OKLCH lightness: Obsidian Canvas (`0.13` L) → Rail Slate (`0.148` L) → Carbon Surface (`0.165` L) → Zinc Recessed (`0.225` L). In light mode, cards and canvas share pure white (`1.0` L) and rely on crisp `1px` Hairline Light (`oklch(0.91 0.004 286.32)`) boundaries plus Alabaster Rail (`0.985` L) and Mist Recessed (`0.967` L) tonal panels to establish structure. The sticky workspace header uses translucent surface blur (`backdrop-filter: blur(8px)` over `bg-background/80`) with a 1px bottom hairline rather than an elevation shadow.

**Shadow Vocabulary**
- **Card Hairline Ring (`card-ring`):** `0 0 0 1px color-mix(in oklab, var(--foreground) 10%, transparent)` — default perimeter boundary on every `Card` component, with zero drop shadow.
- **Active Selector Micro-Lift (`selector-xs`):** `0 1px 2px 0 rgb(0 0 0 / 0.05)` — subtle grounding on the selected Experience role selector button alongside a strengthened border (`foreground/30`).
- **Active Tab Pill Lift (`tab-active-sm`):** `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` — slight separation for the active `TabsTrigger` inside a recessed `TabsList` tray.
- **Interactive Focus Halo (`focus-ring`):** `0 0 0 3px color-mix(in oklab, var(--ring) 50%, transparent)` paired with `border-color: var(--ring)` — keyboard focus ring on buttons, badges, tabs, and toggles.
- **Compact Focus Ring (`focus-ring-compact`):** `0 0 0 2px var(--ring)` — tighter 2px keyboard focus ring on sidebar menu buttons and experience tab selectors.

### Named Rules
**The Flat Tonal Step Rule.** Structural cards, divided lists, and alerts never carry ambient drop shadows; depth comes exclusively from 1px hairlines and deliberate OKLCH lightness increments (`0.13` → `0.148` → `0.165` → `0.225` in dark mode). Subtle elevation shadows (`shadow-xs`, `shadow-sm`) are permitted only on active segmented tab/selector states.

## Shapes
All radii derive proportionally from a single `--radius: 0.5rem` (`8px`) base token to maintain nested concentric harmony:

- **Outer Containers (`xl` — `0.7rem` / `11.2px`):** Cards, Experience role selector tabs, and divided list shells on Commercial, System Analyst, and Contact pages.
- **Controls & Trays (`lg` — `0.5rem` / `8px`):** Standard buttons, `TabsList` trays, `ToggleGroup` rails, and `Alert` callouts.
- **Nested Elements (`md` — `0.4rem` / `6.4px`):** Active `TabsTrigger` pills inside `TabsList`, small buttons (`size="sm"`), sidebar menu buttons, monogram avatar (`32px × 32px`), contact channel icon wells (`32px × 32px`), and architecture `FlowSchematic` step chips.
- **Small Utility Radius (`sm` — `0.3rem` / `4.8px`):** Tightest corner token in the scale (`--radius-sm`), reserved for small nested surfaces.
- **Pills (`4xl` — `1.3rem` / `20.8px`):** All `Badge` chips (category tags, stack tags, live role badge, NDA badges).
- **Circles (`full` — `9999px`):** The `8px` live status dot, `5px` capability list dots, and custom `8px` scrollbar thumbs.

Hairline separators (`1px` horizontal or vertical rules via `Separator` or `divide-y` / `divide-x`) partition multi-field cards, spec strips, and list tables instead of stacking nested bordered boxes inside cards.

## Components

### Buttons
Crisp, compact action triggers (`32px` default height, `28px` small height) built for dense workspace ergonomics with a 1px downward press feedback on click.
- **Shape & Padding:** `8px` radius (`6.4px` for `sm`), `10px` horizontal padding (tightening to `8px` / `6px` on icon edge), `6px` gap (`4px` for `sm`) with `16px` (`14px` for `sm`) inline Lucide icons.
- **Primary (`default`):** High-contrast monochrome fill (`--primary`) with inverted ink (`--primary-foreground`). Hover reduces fill to 80% opacity; active translates `1px` downward; focus-visible adds a `3px` translucent ring (`--ring` at 50%); disabled drops to 50% opacity.
- **Outline (`outline`):** `1px` border (`--input` dark / `--border` light) over subtle dark translucent fill (`--input` at 30%) or white light canvas. Hover shifts to `--input` at 50% (dark) or `--muted` (light).
- **Secondary (`secondary`):** Recessed tonal fill (`--secondary`) with primary foreground text; hover mixes 5% foreground ink in OKLCH (`color-mix(in oklch, var(--secondary), var(--foreground) 5%)`).
- **Ghost (`ghost`):** Transparent at rest for inline card footer links (such as Overview quick entries); hover reveals `--muted` at 50% dark / 100% light.

### Badges
Compact pill metadata indicators (`20px` standard height, `20.8px` radius, `2px 8px` padding, `12px` medium type or `11px` inside dense case studies).
- **Secondary (`secondary`):** Recessed fill (`--secondary`) for tech stack chips, project categories, and the live current-role pill (which expands to auto height and prepends an `8px` circular `--status-live` emerald dot plus mono date range).
- **Outline (`outline`):** Transparent fill with `1px` `--border` hairline for mono case codes (`E1`–`E5`), scope attribution tags, employment types, and lock-badged NDA internal indicators.

### Cards & Divided List Shells
Quiet, hairline-framed containers organizing case studies, overview entries, career details, and directory lists without drop shadows.
- **Standard & Compact Card (`Card`):** `11.2px` radius, `--card` fill, `ring-1` (`foreground` at 10%), `16px` padding and internal gap by default (`12px` on `size="sm"`). Optional `CardFooter` attaches flush at the bottom with a `1px` top border and muted tint (`--muted` at 50%).
- **Divided List Shell:** `11.2px` radius, `1px` solid `--border`, `--card` fill, and internal `1px` horizontal `divide-y` rules (used on Live Demos, System Analyst projects, and Contact channels) with optional `bg-muted/30` callout footer rows.

### Tabs & Segmented Controls
Instant view switchers keeping multi-item portfolios inside a single viewport.
- **Case & Section Tabs (`TabsList` / `TabsTrigger`):** `8px` outer tray filled with `--muted` (`4px` padding) housing `6.4px`-radius triggers (`6px 10px` padding). Resting triggers display muted ink (`foreground/60` light, `--muted-foreground` dark) brightening on hover; active triggers gain a translucent `--input/30` fill + `--input` border (dark) or `--background` fill (light) with `shadow-sm`.
- **Preference Toggle Groups (`ToggleGroup`):** Connected `spacing={0}` `outline` segmented toggles (`28px` height, `1px` `--input` border) for `EN`/`ID` locale and Dark/Light theme switching, highlighting the selected option with `--muted`.

### Persistent Sidebar Navigation & Breadcrumb Header
Always-visible wayfinding rail pairing six dedicated route links with workspace utilities.
- **Header Monogram:** `32px × 32px` `6.4px`-radius monochrome block (`--primary` / `--primary-foreground`) carrying `ED` in `12px` semibold Geist Mono beside name and subtitle.
- **Nav Items (`SidebarMenuButton` + `SidebarMenuBadge`):** `32px` height, `6.4px` radius, `8px` padding, `16px` Lucide icon, primary label, and right-aligned `11px` tabular count badge (mono when numeric/coded). Hover and active states fill with `--sidebar-accent` and set medium weight.
- **Sticky Breadcrumb Header:** `56px` height, translucent blurred canvas, sidebar toggle trigger, vertical `16px` separator, and two-level `Portfolio > Active Page` breadcrumb.

### Signature Component: Architecture Flow Schematic (`FlowSchematic`)
Inline process-flow visualization translating enterprise system pipelines into scannable monospace tokens without external diagram assets.
- **Anatomy:** Optional `12px` medium muted label above a wrapping flex row (`6px` horizontal, `4px` vertical gap) of `6.4px`-radius recessed chips (`--muted` fill, `2px 8px` padding, `12px` Geist Mono) separated by muted inline mono operators (`→`, or formula sequences `+`, `÷`, `=`). Multiple flows inside one card divide via `1px` `Separator` rules.

### Signature Component: Case Study Metric Strip & Challenge Callout
High-signal proof column anchoring the right 5 columns of every enterprise and commercial case study.
- **Metric Strip:** Compact `Card` (`py-0`) with a `1px` bottom-bordered header (`py-2`) and a 3-column `divide-x` grid where each cell pairs a `16px` semibold tabular Geist Mono value with an `11px` muted label (`12px 8px` cell padding).
- **Challenge Callout (`Alert`):** `8px`-radius, `1px`-bordered `--card` container (`10px 8px` padding) pairing a `16px` `AlertTriangle` icon on the left with a `12px` semibold title and `13px` (`1.42` leading) muted narrative.

## Do's and Don'ts

### Do:
- **Do** use the calibrated OKLCH semantic tokens in `src/index.css` (`--background`, `--card`, `--muted`, `--border`, `--foreground`, `--muted-foreground`, `--status-live`) for all surfaces, borders, and text so Dark and Light themes stay in exact parity.
- **Do** restrict Geist Mono (`font-mono tabular-nums`) to structured data: case codes (`E1`–`E5`, `01`–`05`), KPI metrics, employment dates, URLs, architecture flow chips, and sidebar counts.
- **Do** separate dense multi-item content inside cards using `1px` `Separator` or `divide-y` / `divide-x` hairlines rather than nesting bordered cards inside cards.
- **Do** size primary workspace containers with `max-w-6xl` (`1152px`) and organize multi-case pages through instant `Tabs` plus keyboard `ArrowLeft`/`ArrowRight` navigation to keep views within 1–2 viewports.
- **Do** preserve `prefers-reduced-motion` fallbacks (`animation: none` on `.page-enter`) and maintain `focus-visible` ring styles (`3px` halo or `2px` compact ring) on every interactive element.
- **Do** maintain full `EN` and `ID` localization across every new label, badge, tooltip, and breadcrumb added to the workspace.

### Don't:
- **Don't** introduce chromatic accents (blue links, purple gradients, neon highlights, or colored badges) outside the single `8px` emerald `--status-live` dot.
- **Don't** add drop shadows (`shadow-md`, `shadow-lg`, or colored glows) to structural cards, list shells, or the sticky header; keep shadows limited to `shadow-xs` / `shadow-sm` on active selector and tab states.
- **Don't** place uppercase eyebrow kickers above page `<h1>` headings or decorate prose headings with Geist Mono.
- **Don't** replace Lucide SVG icons with Unicode glyphs or emoji, and don't add decorative stock imagery or placeholder illustrations where verified project artifacts are absent.
- **Don't** stack all case studies vertically in a long single-page scroll; route each top-level section to its own dedicated page in the sidebar shell.
