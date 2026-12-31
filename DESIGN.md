# VITA Web Design System

<!-- impeccable:design-schema 1 -->

## Visual World

**Closed-Loop Physiology Folio** — alternating matte obsidian-pine stages (`#080C0B` / `#0F1614`) and honed mineral-chalk specification bands (`#EDF2EF` / `#FFFFFF`), joined by VITA's interlocking emerald spectrum (`#10B981` / `#34D399`). Designed for European clarity, clinical honesty, and zero decorative clutter.

## Color Tokens

| Token | Value | Role |
|---|---|---|
| `--ink-ground` | `#080c0b` | Primary dark stage ground (hero, cinema, biomechanics studio, footer) |
| `--ink-surface` | `#0f1614` | Raised dark surfaces, interactive instruments, specification tables |
| `--ink-text` | `#f3f7f5` | Primary ink on dark surfaces |
| `--ink-muted` | `#a6b7b1` | Secondary body copy on dark surfaces (WCAG AA compliant) |
| `--chalk-ground` | `#edf2ef` | Full-bleed light specification bands (food ledger, limits, pricing, contact, privacy, blog) |
| `--chalk-surface` | `#ffffff` | Cards, rule tester, pricing tiers, and tables on chalk ground |
| `--chalk-text` | `#0a1411` | Primary deep-pine ink on light surfaces |
| `--chalk-muted` | `#394d46` | Secondary copy on light surfaces |
| `--emerald-deep` | `#10b981` | Interlock logo primary stroke & hover accents |
| `--emerald-mint` | `#34d399` | Primary CTA fill on dark ground, active circuit state, active tab indicators |
| `--emerald-on-chalk` | `#047857` | AA-compliant emerald link, figure, and icon ink on light mineral-chalk ground |
| `--amber` | `#f59e0b` | Clinical upper-limit & security warning cues on dark ground (`#92400e` on chalk) |

## Typography (Self-Hosted Variable WOFF2 — Zero External Font CDNs)

- **Display:** `Bricolage Grotesque` (`assets/fonts/bricolage-grotesque-*.woff2`, weights 200–800), tight display tracking `-0.03em`, `text-wrap: balance`.
- **Body:** `Public Sans` (`assets/fonts/public-sans-*.woff2`, weights 300–800), `17px / 1.65`, line measure `60ch–68ch`.
- **Tabular Measurements:** `JetBrains Mono` (`assets/fonts/jetbrains-mono-*.woff2`, `font-variant-numeric: tabular-nums`) reserved strictly for real kcal, gram macros, CIQUAL counts, € pricing, percentages, and video durations.

## The design book (30 December 2026)

- Corners: 12 for buttons and fields, 18 for cards, 24 for big panels, full round for chips.
- Buttons: 48 high. One full green button on a screen; every other button has a border, also `Get access` in the bar at the top.
- Chosen chips and tabs: light green, green border, green text. Full green is only for the main button.
- Spaces: 4, 8, 12, 16, 24, 32.
- Icons: only our own, from `Vita_device/assets/icons/svg`. Links to other websites get `assets/external_link.svg` by themselves.
- Start page: 8 parts, the last one holds the questions and "Get access". The prices there are those of `pricing.html`: change both together.
- Website effects: the rules are in the design book, "Website effects". One big effect per page. In use: letters with a film (start page), sideways day (How it works), film that follows the scroll (Food, a roll of sushi), stack and line of words (Say it or snap it), leaning cards in many places (app pictures, exercise films, single photos, card pairs; never prices).
- App pictures: always the newest app, always a pair `assets/app/NAME-dark.webp` and `NAME-light.webp` of the same moment, inside `<div class="look" data-look>`. The visitor moves the line. The report is paper and has one picture.
- Voice and photo: working name "Say it or snap it", always "Coming next" until it is open. Token amounts and prices stand in `say-it-snap-it.html` and `pricing.html`: change both together.

## Structural & Interaction Conventions

- **Unified Chrome:** 72px sticky header with official VITA Interlock logo (`assets/logo.svg`), 5 primary links, `Log in` (opens `app.vitadevices.com/login/`, where the account lives) next to the single `Get access` CTA, and accessible mobile drawer (`#mobileDrawer`, Escape dismiss, 44px touch targets) shared identically across all 7 pages.
- **Signature Interactions (`assets/site.js`):**
  1. Hero Closed-Loop Live Instrument (`#closedLoopDemo`): switches `Rest day` / `Upper body` / `Leg day` / `60 min run` and updates daily kcal, delta, macros, and meal portions in real time.
  2. Deterministic Food Rule Tester (`#foodRuleTester`): tests allergy, halal, coeliac, and air-fryer rules on a sample dish.
  3. Male & Female Biomechanics Studio (`#exerciseStudio`): live looping Blender MP4 pairs across 4 compound lifts with `prefers-reduced-motion` compliance and play/pause control.
  4. Professional Role Permission Inspector (`#roleInspector` on `pro.html`): toggles `Coach` / `Nutritionist` / `Cook` shared vs. hidden fields.
- **Verification:** Passed `impeccable detect` with 0 warnings across all 7 HTML pages + CSS/JS, and passed `impeccable first-viewport` across `1440×900` desktop (`100%` thesis visible) and `390×844` mobile (`68%` thesis visible, primary CTA wholly inside fold).
