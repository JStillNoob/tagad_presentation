# TAGAD Research Website Design Direction

Design Read: Capstone research defense website for University of Mindanao BSIT panel members and Senior High School educators, grounded in TAGAD's flat editorial white, lavender, indigo, and midnight-navy identity.
Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

## Brand Identity & Source
Derived directly from the live TAGAD web application (`C:\Users\MSI Katana 15\Desktop\TAGAD\TAGAD\frontend\src\assets\landing.css`, `main.css`, and `jessie/GRADIENT_REMOVAL_REPORT.md`) combined with the user's flat geometric website mockup and UM BSIT capstone narrative structure.

## Palette (Zero Gradients)
- Core neutrals: `#FFFFFF` (light canvas), `#F4F6FA` (alt canvas), `#08112F` (midnight navy keynote bands & light-mode ink), `#0B1120` / `#111827` / `#131C31` (dark mode surfaces).
- Brand indigo scale (1 core color family with strict WCAG AA pairings):
  - `#3E53A0` (Deep Indigo) for text-carrying indigo bands, active tabs, badges, and accent text on light/lavender surfaces (`7.12:1` with white, `5.99:1` on `#E7EBFA`).
  - `#5A77DF` (TAGAD Primary Indigo) reserved strictly for graphical marks, chart bars, progress fills, large non-text geometry, and large display numerals over white (`4.09:1` passes 3:1 large text).
  - `#92A6FF` (Periwinkle) for accent labels and icons on Midnight Navy `#08112F` (`8.06:1`) and `#111B36` (`7.39:1`).
  - Borderless lavender mats: `#E7EBFA`, `#DCE6F9`, `#E3E8F6`, `#EDF1FA` (light) and `#1A2444`–`#1F2D52` (dark).
- Semantic status: `#C73448` / `#FDECEF` (alert), `#8A4F00` / `#FEF3C7` (warning), `#065F46` / `#D1FAE5` (success).
- Zero CSS or SVG gradients anywhere, matching TAGAD's automated gradient-removal rule.

## Typography
- Display: `Outfit` (500–700) for tight, geometric editorial headlines matching TAGAD's live `index.html` and `landing.css`.
- Body & UI: `Inter` (400–600) with tabular numerals (`font-variant-numeric: tabular-nums`) matching TAGAD's dashboard and analytics interface.
- Section kickers use TAGAD's sentence-case weight-600 style (no wide-tracked ALL-CAPS boilerplate).

## Identity Motifs & Rhythm (RHYTHM 3)
- Flat TAGAD pixel-mosaic corner anchor (from the user's editorial mockup, rendered in solid TAGAD tiles only).
- Two-tone editorial split anchor bar (`#3E53A0` + `#08112F`).
- TAGAD's borderless lavender media mats and scroll-scrubbed 7-arch closing fan (`LandingCtaBanner.vue`).
- Deliberately varied section compositions: asymmetric hero split, full-bleed deep-indigo team roster, asymmetric navy root-cause + open hairline gaps, borderless 2-column motivation + open matrix, asymmetric tonal objectives, full-bleed navy horizontal Spiral timeline, interactive 7-stage pipeline + dark 3-column hairline architecture, overlapping live app captures + clean product tour, open hairline KPIs + Chart.js evidence + dark endurance band + ceremony validation, and dark 2-column closing synthesis.
