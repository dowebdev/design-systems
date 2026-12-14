---
name: SnowUI Design System
description: Calm, modern dashboard / admin design system. Off-white surfaces, near-black ink, soft pastel accents (periwinkle, mint, pale blue). Pretendard for type. Use when building admin/SaaS dashboards, settings, list-and-table-heavy product surfaces, CRM screens, or anything that wants a friendly, professional, low-chrome aesthetic — *not* for marketing pages, brutalist designs, or anything needing strong color or heavy gradients.
---

# Using SnowUI

SnowUI is a low-contrast, flat, friendly dashboard system. Two modes — light (default) and dark — controlled by `[data-theme="light|dark"]` on `<html>`. **Brand color flips with mode**: pure black `#000000` in light, indigo `#9F9FF8` in dark. Use `--color-brand` (or `rgb(var(--brand))`), never a hard-coded hex, so it tracks the mode. The visual system is built on **alpha-on-black** (and alpha-on-white in dark) — `black/4` active, `/5` hover, `/10` border, `/20` placeholder, `/40` secondary text, `/80` body, `/100` primary — not a separate gray scale.

## Setup

Always import `colors_and_type.css` first — it defines every token. Then import any kit-specific stylesheet (e.g. `ui_kits/dashboard/dashboard.css`).

```html
<link rel="stylesheet" href="colors_and_type.css">
<link rel="stylesheet" href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css">
```

Pretendard is self-hosted from `fonts/` (9 weights). It is wired through `--font-sans` / `--font-display`.

## Tokens — quick reference

```
THEMED (flip with --data-theme):
  --brand / --color-brand              #000 light · #9F9FF8 dark
  --brand-hover / --color-brand-hover  #666 light · #5F5F95 dark
  --bg1 / --color-bg1                  page bg
  --bg2 / --color-bg2                  sub bg, sidebar, content well
  --bg5 / --color-bg5                  secondary bg
  --color-bg4                          #EDEEFC (Primary/Light tint)

FIXED COLOR STYLES (do NOT flip):
  --color-purple #C9B3ED   --color-indigo #9F9FF8
  --color-cyan   #A1E3CB   --color-mint   #95A4FC
  --color-blue-soft #CBDDFF  --color-green-soft #BAEDBD
  --color-orange-soft #FFE5A0  --color-red-soft #FFA5A5
  --color-yellow #F1B44C   --color-hero   #E5ECF6

ALPHA RAMP (the core semantic ramp):
  black-4   active bg          black-40   secondary text
  black-5   hover bg            black-70/80  body text
  black-10  border, divider     black-100  primary text
  black-20  placeholder, strong border

SYSTEM:  --color-error #EF4444  --color-info #1E40AF  --color-border #E5E7EB
STATUS:  --status-info/success/pending/warning/error

TYPE:  Pretendard (400/500/600/700). 9 styles via .t-display .t-h1 .t-h1-regular
       .t-h2 .t-h2-regular .t-body-strong .t-body .t-caption-strong .t-caption

SPACING:  --space-1..12, --space-20  (4 8 12 16 20 24 28 32 40 48 80)
ICONS:    --icon-16/20/24/28/32/48/80
RADII:    --radius-sm/md/lg/xl/2xl/full  (4/8/12/16/24/9999)
EFFECTS:  --blur-20  --blur-40   --shadow-sm  --shadow-lg
MOTION:   --ease-in-out / --ease-snap   --duration-fast/normal/slow
```

Status colors: `In Progress` `#8A8CD9`, `Complete` `#4AA785`, `Pending` `#59A8D4`, `Approved` `#FFC555`, `Rejected` muted text. Always pair with a 6px dot.

## Visual rules to follow

- **Flat, not glossy.** No gradients in product. Hover/press use overlays, not new colors.
- **Border before shadow.** Default 1px `--border-default`; reserve shadows for popovers and overlays only.
- **Card = radius 16–20, padding 24, background F7F9FB on white page**, or white-on-color when sitting on a colored hero.
- **Type weights are 400 and 600 only.** No 500. No italics in product chrome.
- **Numbers tabular, signs explicit.** `+11.01%` `−0.03%` with up/down chevron icons.
- **Avatars are circles** (radius 80) with optional 1.5px white inner border when stacked.
- **Icons are Phosphor regular** at 16/20/24 px. Never use emoji as icons in product.
- **Page padding = 28; card gutter = 28.** App shell = `Sidebar 212 | Main flex | Right rail 280` with a 68px top bar.

## Voice

Terse, neutral, sentence-case for body and Title Case for section headers. No exclamation marks. Time is relative when fresh ("Just now", "59 minutes ago") then absolute ("Feb 2, 2026").

## Tailwind

- v3 config at `tailwind.config.js` (uses `rgb(var(--brand) / <alpha-value>)` so `bg-brand/40` works).
- v4 `@theme` shim at `tailwind.v4.css`.

The alpha pattern (`bg-black/5`, `text-black/40`, etc.) is core — use it instead of inventing gray tokens.

## Don'ts

- Don't sprinkle the pastel data palette into UI chrome; it's for chart fills, dots, and chips.
- Don't add the pale steel-blue (`#E5ECF6` / `--color-hero`) as a body background; it's a *hero KPI* fill.
- Don't change the type family. Italics aren't used in product chrome.
- Don't reach for hard hex codes for brand — use `var(--color-brand)` so dark mode tracks.
- Default to `--color-bg2` panel surface or 1px hairline borders before you reach for `box-shadow`. Reserve shadows for popovers and overlays.

## Reference UI

`ui_kits/dashboard/index.html` is a clickable hi-fi recreation: Default dashboard, eCommerce, and Order List. Use its components as the canonical pattern for shells, KPI cards, charts, tables, the right-rail notifications panel, and the order list.

When recreating other surfaces (settings, profile, blog, social — these exist in the source Figma), keep the same shell + tokens; the visual language is consistent across all of them.
