# AdminLTE Design System

A recreation of the **AdminLTE v3** admin dashboard design system — Bootstrap 4 based, **Pretendard** typography, Font Awesome iconography, dark sidebar + light theme. Tuned for **compact Korean admin UIs**.

> **Before applying this system, read `CHECKLIST.md` first** — it is the canonical verification list for global tokens, typography, layout, and every component (buttons, tags, tables, pagination, cards, modals, forms). Apply, then verify against it item by item.

## Source

- **Figma**: `AdminLTE Admin dasboard UI Kit v3 (Community).fig` (1 page, 64 frames covering Dashboard v1/v2/v3, UI elements, Forms, Tables, Mailbox, Pages, Extras, Widgets, Calendar, Charts, etc.)
- **Origin**: imported from https://adminlte.io/themes/v3/ via the HTML→Figma plugin.

## Index

- `README.md` — this file
- `CHECKLIST.md` — **application & verification checklist (read first)**
- `styles.css` — **single entry point**: fonts + tokens + `components/ui.css`
- `colors_and_type.css` — design tokens (CSS variables for colors, compact admin type, spacing, shadows, radii, plus table/tag/form/modal/pagination/button/component token sets). The only source of values
- `components/` — **element styles and React elements** (see below). Usage table: `components/README.md` (Korean)
- `fonts/` — `fonts.css` loads Pretendard (9 weights) + Font Awesome 6 Free, all vendored locally (woff2 + CSS)
- `assets/` — logo (`AdminLTELogo.png`), sample avatar (`user2-160x160.jpg`)
- `preview/` — 36 sample cards. Each card is drawn only with `components/` elements via `preview/_card.js` (token cards add `preview/_tokens.css`)
- `ui_kits/adminlte/index.html` — full admin dashboard assembled only from `components/` elements
- `tools/build-meta.mjs` — regenerates `_ds_manifest.json` (card list read by the design-system site) and `_adherence.oxlintrc.json` (prop lint rules)
- `SKILL.md` — agent skill manifest

## Components

Element styles live in **one place**: `components/ui.css` (classes start with `c-`, values come only from tokens).
React elements live in `components/company-ui.mjs` (ES module source — apps `import` it; types `company-ui.d.mts`). `tools/build-meta.mjs` generates `components/company-ui.js` from it for build-free HTML samples (`window.CompanyUI`).

- **Layout & text** — Row, Stack, Grid, Col, Text, Icon
- **Buttons** — Button (8 colors + default + link, outline, lg·sm·xs), InspectionButton (pass·fail·pending)
- **Display** — Badge, Tag, Alert, Card, SmallBox, InfoBox, Progress, Skeleton, EmptyState, Tooltip
- **Forms** — Input, Textarea, Select, Checkbox, Radio, Toggle, SearchInput, FormField, FormGrid, FormActions
- **Lists** — Table, Descriptions, Pagination, PageHeader, Toolbar, Dropdown, Breadcrumb
- **Overlays** — Modal (≤6 fields, 480px), Drawer (≥7 fields, 720px; footer 취소 → 삭제 → 저장)
- **Admin shell** — AdminLayout, Sidebar, Navbar, Footer, ContentHeader, PageBox, Avatar

Menus, user names and copy are props — nothing is hard-coded. If a shape is missing, add a prop/element to `components/` (and its README table) instead of styling a screen, then run `node tools/build-meta.mjs`.

See `preview/view-mode.html` for the **detail ↔ edit (view-mode-first)** pattern and `preview/drawer.html` for the drawer form.

## Brand at a glance

AdminLTE is a **utilitarian admin template** — clean, dense, information-rich. The aesthetic is *Bootstrap 4 done well*: subtle elevation, semantic color coding, no decorative flourishes. The dark sidebar (#343a40) anchored against a light content area (#f4f6f9) is the most recognizable visual signature.

---

## Content Fundamentals

**Voice**: neutral, technical, second-person where users are addressed (“you”), but most copy is **labels and data** — not prose. AdminLTE is a framework template, so most strings are functional placeholders.

**Tone**: matter-of-fact. No marketing flourish. Examples lifted directly from the Figma:
- *“New Orders”* / *“Bounce Rate”* / *“User Registrations”* / *“Unique Visitors”* — KPI labels (noun phrases, Title Case, no articles).
- *“More info →”* — call-to-action footer on KPI tiles.
- *“Is this template really for free? That's unbelievable!”* — even the demo chat copy is friendly but blunt.
- *“Design a nice theme”*, *“Make the theme responsive”* — to-do items: imperative, short.
- *“Copyright © 2014-2021 AdminLTE.io. All rights reserved.”* — footer; legal/factual.

**Casing**:
- **Title Case** for navigation labels (*Dashboard*, *Layout Options*, *Charts*, *Mailbox*).
- **UPPERCASE** for sidebar section dividers (*EXAMPLES*, *MISCELLANEOUS*) and info-box labels (*BOOKMARKS*, *LIKES*).
- **Sentence case** for body content and to-do lists.

**Person**: rarely uses *I* or *you*; mostly nominal labels. When it does address the user, it's neutral (“Search”, “Type Message …”).

**Emoji**: never. Iconography is exclusively **Font Awesome**.

**Numbers**: large numbers are bold and prominent (the small-box KPI is the loudest type on a dashboard). Percentages get a smaller `<sup>` for the `%` symbol.

---

## Visual Foundations

### Colors
- **Bootstrap 4 semantic 8** (primary/secondary/success/info/warning/danger/light/dark) drive almost every component variant.
- **Extended palette** (16 colors incl. navy, olive, lime, fuchsia, maroon, lightblue) is reserved for tags, badges, and decorative accents.
- The signature contrast: **dark sidebar (#343a40)** against **light content bg (#f4f6f9)**.
- **Active nav state is white** `rgba(255,255,255,0.9)` with dark `#343a40` text — the customized admin theme inverts AdminLTE's original blue active for a calmer, higher-legibility sidebar. Stays active on child/detail routes via prefix matching.
- **Inspection-status buttons** use their own signal palette — pass `#52c41a`, fail `#ff4d4f`, pending `#8c8c8c` — outlined by default and filling solid with white text on hover.
- Status colors are bold and saturated; AdminLTE does not soften them.

### Typography
- **Pretendard** throughout (9 weights, Korean + Latin). Headings use **SemiBold (600)** on a **compact admin scale**: h1 24px / h2 20px / h3 18px / h4 16px / h5 14px / h6 13px. KPI numbers and badges use **Bold (700)**.
- **Two body sizes:** `--fs-ui` 14px for UI components (forms, tables, sidebar, buttons — the admin default) and `--fs-base` 16px for long-form body text only.
- Sidebar text sits at #c2c7d0 (low-contrast intentional — receding chrome).
- Line-height 1.5 for body; 1.2 for headings.

### Spacing
- Bootstrap 4 spacers: 0 / 4 / 8 / 16 / 24 / 48 px. Card padding is consistently **0.75rem 1.25rem** (header/footer) and **1.25rem** (body). Form-control padding is **0.375rem 0.75rem**.

### Backgrounds
- Flat colors only. **No gradients**, **no textures**, **no hand-drawn illustration**. Imagery is photographic (avatars, product shots) or chart graphics. Full-bleed images are reserved for login backgrounds.

### Animation
- Minimal. Sidebar collapse uses a CSS transition; cards have a subtle fade on appearance; progress bars animate width change with `transition: width .6s ease`. **No bouncy easings**. Hover states are color-only — no scale or translate.

### Hover & press
- **Hover**: darken background ~7.5–10% (Bootstrap default). Outline buttons fill on hover with the variant color.
- **Press / active**: darken ~10%. No scale-down.
- Sidebar items: hover swaps to `#494e53` (one step lighter than the bg). **Active is white `rgba(255,255,255,0.9)` with dark `#343a40` text** (and stays active on child/detail routes via prefix matching).
- **Danger buttons keep white text on hover** (`#dc3545` → `#c82333`) — never shift to blue. Verify all button hovers in-browser (see CHECKLIST.md).

### Borders & shadows
- Default border: **1px solid #dee2e6**. Inputs use **#ced4da**.
- Cards layer two shadows: a hairline (`0 0 1px rgba(0,0,0,.125)`) plus a small drop (`0 1px 3px rgba(0,0,0,.2)`). Elevated chrome (sidebar, modal) uses the larger Material-style stack (`0 14px 28px / 0 10px 10px`).
- Inputs gain a `0 0 0 0.2rem rgba(0,123,255,.25)` ring on focus — the unmistakable Bootstrap 4 focus.

### Corner radii
- Default `0.25rem` (4px) for buttons, cards, alerts, inputs.
- `0.2rem` for small variant; `0.3rem` for large.
- `50%` for avatars; `50rem` (pill) for badges and progress where applicable.

### Layout
- **1920px desktop only.** Sidebar is fixed at 250px (or 4.6rem collapsed). Navbar is 57px tall, footer is 50px. Content fills remaining width with `padding: 0 0.5rem` and inner cards stacking in a 12-col grid.
- Whitespace is restrained — AdminLTE is information-dense by design.

### Transparency & blur
- Almost none. The sidebar's active item uses `rgba(255,255,255,0.9)` (the one intentional translucency). **No backdrop-filter**, no glassmorphism.

### Imagery vibe
- Neutral photographic stock (sample avatars, charts). Cool-leaning. No grain, no warm filter.

### Cards
- White background, hairline + soft drop shadow, 4px radius. Optional **3px solid top border** in the variant color (`.card-primary`, `.card-success`, etc.) — this is AdminLTE's most recognizable card pattern.

---

## Form & Interaction Patterns

The admin theme standardizes how records are viewed and edited — see `CHECKLIST.md` for the verifiable list.

- **View-mode-first**: detail pages render read-only first (`Descriptions column={2} bordered size="small"`), switching to a `Form` only when the user hits edit (and only when the record's state allows editing).
- **Form container by field count**: ≤6 fields → **modal** (480px); ≥7 fields → **drawer** (720px, `embedded`, `destroyOnClose`); page-level forms use a **2–3 column `Row/Col`** layout with `Form style={{ maxWidth: 'none' }}`.
- **Page-level form layout**: breadcrumb title `메뉴명(#999) / 페이지명`, `labelCol={{ flex: '120px' }}` with `labelAlign="left"`, full-width fields (attachments, notes) at `Col span={24}`, and no duplicate inner `Card` (use `.page-box` only).
- **Button order & placement**: 취소/목록으로 → 삭제 → 저장, with 저장 always rightmost; page-level form buttons are right-aligned (`justify-content: flex-end`).

---

## Iconography

- **Font Awesome 5 Free (Solid + Brands)** is the canonical icon set. The Figma file uses FA 5 throughout (1562 Solid uses, 588 Regular, 8 Brands).
- We ship **FA 6 Free** vendored locally in `fonts/` (`fontawesome.css` + `fa-solid-900.woff2` / `fa-regular-400.woff2` / `fa-brands-400.woff2` / `fa-v4compatibility.woff2`) — drop-in superset, all v5 class names still work, no CDN dependency, works offline.
- **Pattern**: `<i class="fas fa-tachometer-alt"></i>` — always inline `<i>`, never `<svg>`.
- **No emoji**, **no Unicode glyph icons**, **no PNG icon sets**. The only PNG asset in the brand is the AdminLTE logo itself.
- Icon sizes follow type — usually **16px** body-aligned, **17.6px** in sidebar nav, **30–32px** in info-box and small-box widgets.
