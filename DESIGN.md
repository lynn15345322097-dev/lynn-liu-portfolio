---
version: "DESIGN.md (verified against live site)"
name: Flowmingo Analysis
analyzedBy: getdesign.md
license: "getdesign.md License — https://getdesign.md/license"
# Third-party analysis, not affiliated with Flowmingo. Keep the analyzedBy and license lines when copying or sharing this file.
description: "Flowmingo's structure with an Academic Blue palette — a white page of light-grey framed panels, thick black outlines, browser-window mocks with traffic-light dots, pill buttons that flash sky blue on hover, stacked paper-shadow blocks and a rounded, friendly display face."
source: "https://getdesign.md/design-md/flowmingo — structure (outline widths, radii, type roles, bands, browser frames, paper shadow) verified against the live flowmingo.co Webflow stylesheets and markup (2021 build) and the getdesign.md catalog screenshot. Colour values are re-hued to the project's Academic Blue palette."
---

# Flowmingo — Design Language

Applied to the LYNN LIU academic & creative portfolio. This file is the single source of truth for
layout, color, type, spacing and components. Use its tokens through `src/styles/design-tokens.css`;
never hard-code hex, px or font values.

Content and structure come from the brief; the structural visual language is Flowmingo's, re-hued to
an Academic Blue palette. It supersedes the earlier MotherDuck restyle and the original Flowmingo
flamingo-pink values — token names are unchanged, so every page and component inherits the new look
through CSS alone.

## Colors

### Brand & Accent
- **Black** (`--color-primary` / `--color-border` — #000000): every outline, primary button fill, and the rules that fence each band.
- **Sky Blue** (`--color-primary-tint` — #7fb3e8): the signature hover fill for buttons, chips and nav; also a text accent.
- **Academic Blue** (`--color-feature-blue` — #1d4ed8): links, focus rings and inline accents (a deeper blue for legibility).
- **White Smoke** (`--color-secondary-tint` — #ececec): button rest fill, grey section band, tag background.
- **Pale Blue** (`--color-nav-active` — #bcd5ef): active nav block.
- **Cool Silver** (`--color-silver` — #c3d5e8): browser-window bars and the first layer of the paper shadow.
- **Yellow** (`--color-sun` — #ffc500): numbered discs and the second traffic-light dot.
- **Browser dots** (`--color-watermelon` #ee4b46 red, `--color-sun` #ffc500 yellow, `--color-garden` #00e98a green): the three circles on every window frame.
- **Pale Blue** (`--color-sky` — #dbe7f6): the light hero panel.
- **Blue Tints** (`--color-sky-soft` #cfe1f7, `--color-sky-pale` #eef4fc): tag fills and placeholder check.

### Surface
- **Canvas** (`--color-canvas` — #ffffff): white page ground (Flowmingo is a light comic UI on white).
- **White Smoke** (`--color-surface-subtle` — #ececec): the grey band that alternates with white.
- **Panel** (`--color-surface-soft` — #ffffff): cards and inputs sitting on grey or pale blue.
- **Hairline** (`--color-hairline` — #000000): Flowmingo uses thin **black** internal rules, never grey ones.
- **Top Bar / Footer** — white ground, separated from the page by a thick black rule.

### Text
- **Ink** (`--color-ink` — #111111): headings and body.
- **Ink Muted** (`--color-ink-muted` — #757575): lead copy, teasers, metadata.
- **Steel** (`--color-steel` — #86847e): tertiary labels.

## Typography

- Display and nav type is set in a **rounded, friendly face** (Gliker on the live site → **Fredoka**
  as the web substitute), sentence case, tight tracking. It is playful, not corporate.
- Body copy is **Sofia Pro Soft → Nunito**, a soft humanist sans, at generous 1.5 line height.
- Headings are heavy (700–800) and tightly led; buttons and chips are the display face at 600.

| Token | Size | Weight | Face | Use |
|---|---|---|---|---|
| `--text-display` | 72px | 600 | Display | Hero "LYNN LIU" |
| `--text-heading-1` | 52px | 800 | Body | Page titles |
| `--text-heading-2` | 40px | 800 | Body | Section headings |
| `--text-heading-3` | 28px | 800 | Body | Sub-section headings |
| `--text-card-title` | 26px | 800 | Body | Project card titles |
| `--text-lead` | 20px | 400 | Body | Intro / lead copy |
| `--text-body` | 17px | 400 | Body | Body copy |
| `--text-teaser` | 16px | 400 | Body | Teasers, list rows |
| `--text-button` | 17px | 600 | Display | Button labels |
| `--text-nav-link` | 17px | 600 | Display | Top-bar links |
| `--text-caption` | 13px | 600 | Body | Metadata, tags, captions |

## Layout

- 4px-based spacing scale: `--spacing-xs` 8, `--spacing-sm` 16, `--spacing-md` 24, `--spacing-lg` 32,
  `--spacing-xl` 48, `--spacing-xxl` 64. Sections use `--spacing-section` 96.
- Container max-width 1240px; steps down at 992px and 768px.
- **Bands**: alternate **white** and **white-smoke** (`#ececec`), each closed by a 1px black rule;
  the hero is a full-bleed **pale-blue** panel (`#dbe7f6`) fenced by a thick black rule. Alternating
  text / visual halves in course-like sections, exactly as Flowmingo does.
- Section labels are **pill tags** (`border-radius: 9999px`, black outline) like Flowmingo's boxed
  level / price labels.

## Shapes

- **Pill** for buttons, chips, tags, kickers, number discs and nav links (`--radius-pill` 9999px).
- **Near-square** for framed panels, cards and figures (`--radius-sm` / `--radius-md` 2px), so the
  windows read as crisp browser mocks rather than soft app cards.

## Elevation

- Depth comes from **thick black outlines**, not blur. Interaction adds Flowmingo's **stacked paper
  shadow** — a silver slab edged in black, offset down-right:
  `--shadow-card: 6px 6px 0 0 silver, 9px 9px 0 0 black`, paired with a −2px translate.

## Components

### Buttons
- **btn** — 48px tall, **3px black outline**, pill radius, white-smoke fill, display-face label.
- **btn--primary** — black fill, white label.
- **btn--secondary** — white fill, black outline.
- Hover: every button flips to **sky blue** `#7fb3e8`; active nudges down.

### Navigation
- **topbar** — white ground, **3px black bottom rule**, winsome display links, fixed, 68px tall.
- **active nav** — a filled **pale-blue pill** (Flowmingo's current-page block), not an underline.
- **lang-toggle** — small outlined pill.
- **footer** — white ground, black top rule, friendly left-aligned columns, dotted wordmark.

### Cards & features
- **card** — white box with a **3px outline** and a browser-window top bar: three traffic-light
  dots sit over the preview image. Hover lifts it with the stacked paper shadow.
- **feature-item** — outlined panel led by a **yellow pill number**.
- **stat** — outlined panel, rounded display number.

### Imagery
- Every image sits in a **browser-window frame** with a thick outline and rounded corners. Missing
  images render a **blue checkerboard** placeholder with a pill label — deliberately obvious so each
  slot is easy to swap. Real imagery should be playful and graphic where illustrated.

## Do's and Don'ts

### Do
- Outline every button, card, chip, input and image in **3px black**.
- Use pill shapes for anything you click; keep framed panels near-square.
- Let buttons flash sky blue `#7fb3e8` on hover.
- Alternate white and white-smoke `#ececec` bands, each closed by a thin black rule.
- Frame imagery as browser windows with red/yellow/green dots.
- Use the stacked silver-on-black paper shadow for lift.

### Don't
- Don't use blurred drop shadows or soft grey borders — the depth is drawn, not lit.
- Don't round framed panels into capsules; only interactive elements are pills.
- Don't set long body copy in the rounded display face.
- Don't introduce a second hover accent; sky blue is the only one (browser-dot red/yellow/green and the yellow number discs are structural, not hover).
- Don't space the layout tightly — Flowmingo is airy: 96px sections, 1.5 line height.
