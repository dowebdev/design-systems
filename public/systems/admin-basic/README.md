# SnowUI Design System

A minimal, modern dashboard / admin design system. Two flavors: **Light** (off‑white surfaces, near‑black ink) and **Dark** (near‑black surfaces, off‑white ink). The system is built around **Inter**, soft **near‑neutrals** (off‑white #F7F9FB, ink #1C1C1C) and a small set of **soft pastel accents** — a periwinkle/lavender brand color (#95A4FC), a pale‑blue (#A8C5DA), a mint (#A1E3CB), plus muted pastel data colors. The mood is calm, friendly, professional. No heavy gradients, no neon, no chrome.

This system was reconstructed from a Figma file and is intended to be used to mock up admin/SaaS dashboards, settings pages, charts, lists, and CRM‑style screens.

## Source

- **Figma file:** "Dashboard Design System (Community)" — *SnowUI* by Vishaal — mounted as a read‑only virtual filesystem in this project. 6 pages, 56 top‑level frames covering Cover, Design system, Components, Design resources, Page examples, and a "Made with SnowUI" page.
- Top fonts in the source: **Inter Regular** (354×), **Inter Semi Bold** (92×), Manrope Regular (2×, decorative).
- Top colors in the source: black `#000000`, ink `#1C1C1C`, white `#FFFFFF`, periwinkle `#95A4FC`, off‑white surface `#F7F9FB`, light lavender `#C6C7F8`.

## Index

```
README.md                       ← you are here
SKILL.md                        ← Agent SKILL spec (also works in Claude Code)
colors_and_type.css             ← all design tokens (colors, type, spacing, radii, shadows)
fonts/                          ← Pretendard, 9 weights (.otf, self-hosted)
assets/
  snowui-mark.svg               ← brand mark
  avatars/*.png                 ← 16 sample avatars
preview/                        ← design system cards (one per concept)
  colors-ink.html               ← ink + white opacity scale
  colors-pastel.html            ← pastel data palette
  colors-status.html            ← status colors
  type-display.html             ← display type ramp (Pretendard 600/700)
  type-body.html                ← body type roles (primary/secondary/muted/dim)
  components-buttons.html       ← buttons (primary/secondary/outline/ghost)
  components-forms.html         ← inputs, focus, toggle, checkboxes
  components-badges.html        ← tags, status pills, count chips
  components-metric-cards.html  ← hero KPI cards
  components-avatars.html       ← avatar sizes, stacks, inline name+avatar
  components-table.html         ← order list row treatment
  spacing-radii.html            ← spacing scale + radius ramp
  spacing-elevation.html        ← card / rim / popover
  brand-logo.html               ← SnowUI mark + wordmark variants
ui_kits/
  dashboard/                    ← clickable hi‑fi recreation of the SnowUI dashboard
    index.html                  ← Default → eCommerce → Order list (toggle in-page)
    dashboard.css               ← page-specific styles built on the tokens
    components/                 ← Sidebar, Topbar, MetricCards, RevenueChart,
                                  ProjectionsChart, SalesDonut, TopProducts,
                                  RevenueByLocation, NotificationsPanel, OrderTable
```

## Content fundamentals

The voice is a **product UI voice**, not a marketing voice. It's terse, descriptive, neutral.

- **Casing.** Section headers are Title Case (`Total Users`, `Traffic by Website`, `Top Selling Products`, `Revenue by Location`). Body labels and inline metadata are sentence case (`This year`, `Last year`, `Just now`, `1 minute ago`).
- **Voice & person.** Mostly third‑person / object‑first ("Andi Lane subscribed to you", "You fixed a bug"). The "you" is the operator looking at their dashboard.
- **Tone.** Calm, factual, no exclamation marks in the product surface itself. The only friendly flourish is **one emoji** in design notes ("Change the branding of this page to yours 😊"). Don't sprinkle emoji into the actual product UI.
- **Numbers.** Compact human numbers with thin commas (`7,265`, `2,318`, `30K`, `20K`). Currency uses `$` and two decimals on table rows (`$6,518.18`), or whole‑dollar for hero metrics (`$695`). Deltas are signed and percent: `+11.01%`, `−0.03%`, `+15.03%`.
- **Time.** Relative when fresh (`Just now`, `59 minutes ago`, `12 hours ago`), then `Today, 11:59 AM`, then absolute (`Feb 2, 2026`). Always abbreviated month + comma + year.
- **Status copy.** Single word lowercase‑ish: `In Progress`, `Complete`, `Pending`, `Approved`, `Rejected`. Always paired with a colored dot.
- **Empty / placeholder copy.** Generic and short: `Search`, `Title`, `Pick a date`, `Select`, `Text`. No clever placeholder copy.
- **Names.** People are `First Last` (`Natali Craig`, `Drew Cano`, `Andi Lane`, `Koray Okumus`, `Kate Morrison`, `Melody Macy`, `ByeWind`). Order IDs follow `#CM9801` (prefix + 4 digits).

## Visual foundations

**Color.** The system has two layers: **Theme variables** that flip between light and dark (`--brand`, `--bg1/2/5`, `--black`, `--white`) and **fixed Color Styles** that don't (Purple, Indigo, Cyan, Mint, soft blue/green/orange/red). Brand color in **light mode is pure black `#000000`**; in **dark mode it switches to indigo `#9F9FF8`**. Text and surfaces are driven primarily by **alpha on black/white**, not separate gray tokens — `black/4` for active, `/5` for hover, `/10` for borders, `/20` for placeholder, `/40` for secondary text, `/80` for body, `/100` for primary.

- **Light surface stack.** Page `#FFFFFF` → card/panel `#F7F9FB` → inset/well `#F7F9FB` with `rgba(28,28,28,0.05)` border. Strokes are mostly `rgba(28,28,28,0.10)`.
- **Ink scale (text & icons).** `#1C1C1C` (primary), `rgba(28,28,28,0.6)` (secondary), `rgba(28,28,28,0.4)` (muted/placeholder), `rgba(28,28,28,0.2)` (disabled).
- **Brand accent.** Periwinkle `#95A4FC` is used for *links and brand marks only* — the source documents this explicitly: "Brand color, I used black, you can change to your brand color." So the **default brand is black/ink**; periwinkle is the *secondary brand identifier*.
- **Pastel data palette** (used for chart fills, bar tops, donut slices, soft chips): Purple A `#95A4FC`, Purple B `#C6C7F8`, Blue A `#A8C5DA`, Blue B `#B1E3FF`, Green A `#A1E3CB`, Green B `#BAEDBD`, Yellow `#FFE993`, Red `#FF4747`.
- **Neutral backgrounds.** `#E5ECF6` (the iconic pale steel‑blue used on hero metric cards), `#F7F9FB` (panel), `#E3F5FF` (chip/tag pale).

**Type.**

- **Family.** Pretendard (uploaded by user) is the primary brand family. Inter is the spec's reference family and our system fallback. Manrope appears twice in the source (24px) for incidental sample text; not used in product chrome.

**The 9 official text styles** (use the helper classes from `colors_and_type.css`):

| Style | Class | Size / Weight / LH | Use |
|---|---|---|---|
| Display | `.t-display` | 48 / 600 / 1.0, tracking −0.025em | hero numbers, large titles |
| H1 | `.t-h1` | 24 / 600 / 1.33 | page titles |
| H1 Regular | `.t-h1-regular` | 24 / 400 / 1.33 | soft section headers |
| H2 | `.t-h2` | 18 / 600 / 1.55 | section headers |
| H2 Regular | `.t-h2-regular` | 18 / 400 / 1.55 | soft section headers |
| Body Strong | `.t-body-strong` | 14 / 600 / 1.43 | emphasized body, labels |
| Body | `.t-body` | 14 / 400 / 1.43 | default body, table cells |
| Caption Strong | `.t-caption-strong` | 12 / 600 / 1.5 | strong captions, deltas |
| Caption | `.t-caption` | 12 / 400 / 1.5 | captions, meta |

Weights: **400 Regular, 500 Medium, 600 Semibold, 700 Bold.** Medium 500 is reserved for active menu items.
- **Scale (px / line‑height).** 12/18, 14/20 (body & most UI), 18/26, 24/30, 40/48, 48/58 (page titles), 64+ for marketing display.
- **Weights.** Regular 400 and Semi Bold 600 only. No 500. Section titles inside the dashboard use 14 Semibold; page titles 14–18 Semibold; KPI numbers use 24 Semibold.

**Spacing.** Multiples of 4. Common steps: `4 / 8 / 12 / 16 / 20 / 24 / 28 / 32`. Page padding is `28`. Card padding is `24`. Inline gap inside controls is `4–8`.

**Radii.** `4 / 8 / 16 / 20 / 24 / 40 / 80(pill)`.
- 8 — buttons, inputs, small chips.
- 16 — pills, color swatches in the color guidance frame.
- 20 — content cards.
- 24 — outer surfaces (the app shell).
- 40 — guideline frames in Figma (specimen pages).
- 80 — fully circular (avatars).

**Shadows / elevation.** The system is mostly *flat* with borders. The few real shadows it uses are subtle:
- `rgba(0,0,0,0.10)` — popovers / dropdown menus.
- `rgba(0,0,0,0.05)` — hairline rim on light cards.
- `rgba(0,0,0,0.25)` — the "Sign in with Apple" button has a noticeable inner separator stroke; otherwise reserve this for emphasized affordances.

**Borders.** Used more than shadows. Hairline `1px solid rgba(28,28,28,0.10)`. Inputs / cells: `1px solid rgba(28,28,28,0.10)` becoming `1px solid rgba(28,28,28,0.40)` on focus. Dashed magenta `#9747FF` is *only* a Figma frame guide — never ship it.

**Backgrounds & imagery.** No gradients in product. No texture. No full‑bleed photography. Avatars are square‑cropped photos masked to circles (radius 80). The brand mark uses a pale lavender fill. A subtle "noise" pattern occasionally appears on hero surfaces but it's optional. The world map under "Revenue by Location" is a flat low‑saturation outline.

**Animation.** Source is static, but the implied motion language is **reduced and snappy**:
- Hovers tint by overlaying `rgba(255,255,255,0.20)` on dark fills, or `rgba(28,28,28,0.06)` on light. The Button page literally uses `linear-gradient(rgba(255,255,255,0.2),...)` on top of the base color for hover.
- Press states darken by `rgba(0,0,0,0.10)` or shift to a Hover‑equivalent pressed value. No scale shrink.
- Suggested durations: 120ms (tint), 180ms (panel open), `cubic-bezier(0.2, 0.8, 0.2, 1)` for everything.
- Fades over slides; never bounces.

**Transparency / blur.** Used twice intentionally: the "Layer style" pill (`#FFFFFF` 100% with `backdrop-filter: blur(20px)`) and the hover overlay technique above. Don't sprinkle it elsewhere.

**Layout rules.** App shell = three columns: `Sidebar (212–240) | Main (flex) | Right rail (280)`. Top bar 64–68. Outer corners of the canvas radius 24. Content lives on a 12‑column implicit grid with 28px gaps. Cards never touch the canvas edge; min 28px gutter.

**Cards.** Flat. Rounded 20. Padded 24. Background `#F7F9FB` over white page; or `#FFFFFF` over a colored hero (e.g. `#E5ECF6`). No inner shadow. Title 14 Semibold, body content 12–14 Regular.

## Iconography

- The Figma file uses a **Phosphor Icons**–style set ("WeightRegular", "WeightDuotone", "Weight Fill" — these are Phosphor's exact weight names). Hundreds of glyphs; line, duotone, and fill variants.
- Stroke style: **regular weight = ~1.5px**, generous corners, friendly geometry.
- Sizes: **12, 16, 20, 24** (badge/chip uses 12, controls use 16, metric/title uses 20, hero icons use 24).
- The dashboard *never* uses emoji as an icon. Emoji exist only as an illustration set (FluentUI emoji style) on a separate Design Resources page.
- The file ships ~104 brand logos (Adobe, Airbnb, Atlassian, …) in flat color and a "Type=SnowUI" outline variant.

**Substitution flag.** This kit links Phosphor Icons from CDN to substitute for the Figma icon set (matching weight & geometry). The original `.fig` icon SVGs are vector‑duplicates of Phosphor — visually identical at 1.5px stroke. If you need the exact Figma SVGs, copy them from the Figma source.

## Caveats / known substitutions

- **Fonts.** Pretendard is shipped in `fonts/` (9 weights, OTF) and wired up via `@font-face` in `colors_and_type.css`. Inter is kept as a system fallback only.
- **Icons.** Phosphor Icons via CDN.
- **Avatars.** A representative set of 13 sample avatar PNGs from the source has been copied into `assets/avatars/`. Mapping inside the dashboard kit uses these as stand‑ins for the named people.
- **Charts.** Real charts use Chart.js loaded from CDN; the line + bar + donut visuals match the Figma layouts but use real data.
