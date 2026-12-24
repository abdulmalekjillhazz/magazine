# The Marrow: Literary Journal

An independent quarterly print and digital literary journal published from Dhaka and London—built as a fast, zero-dependency static web application with deeply researched long-form content, an interactive Bound Folio volume archive, dedicated contributor and masthead pages, reader bookmarks, live search, and a passphrase-gated Editorial Desk CMS.

## Features
- **9 Researched Long-Form Pieces across 4 Bound Volumes (`Vol. I–IV`)**: Grounded essays, craft studies, field reportage, and epistolary letters covering Bengal's Rocket Steamers (*PS Ostrich*), Padma Bridge transit shifts, Muzharul Islam's monsoon modernism, Kolkata's Radha Bazar watchmakers, Banglabazar letterpress history, Dhakai Jamdani weaving along the Shitalakshya (UNESCO 2013 & GI 2016), Nilkhet's second-hand book market, and Beauty Boarding's literary courtyard.
- **Form-Specific Reading Layouts**: Classic serif essay column with crimson drop-cap (`Essays`, `Craft`), two-column field dispatch rail with coordinates and sources (`Reportage`), and epistolary paper sheet with dateline, salutation, sign-off, and postscript (`Letters`).
- **Interactive Bound Folio**: 3D clothbound volume shelf on midnight navy (`Vol. IV` crimson, `Vol. III` oxford, `Vol. II` slate, `Vol. I` forest) with keyboard arrow support and live table of contents.
- **Reader Utilities**: Calculated reading time, live search across title/author/body, category filters, persistent Reading List bookmarks (`localStorage`), copy link, scholarly copy-citation, source notes, contributor bio box, related reading strip, and dynamic reading progress ribbon.
- **Journal Pages**: Editor's Note from the Masthead, **Contributors Directory** (`#contributors`), **About, Editorial Standards & Submissions** (`#about`), and a validated **Quarterly Dispatch** newsletter band.
- **Editorial Desk CMS (`#admin`)**: Passphrase-gated workspace with KPI metrics, live ledger filter, rich editor (volume selector, plate picker, caption, featured toggle, `##` subheads, pull quotes, sources), live page proof preview, JSON archive export, and reset-to-default confirmation.
- **Responsive & Accessible**: Mobile thumb-zone bottom bar, 44–48px touch targets, 16px mobile inputs (preventing iOS auto-zoom), skip link, WCAG AAA contrast, and `prefers-reduced-motion` support.

## Files
- `index.html`: Semantic document shell, SEO/Open Graph metadata, inline SVG favicon, and Google Fonts (`Newsreader`, `Plus Jakarta Sans`)
- `styles.css`: Swiss-editorial grid, typography, Bound Folio shelf, article layouts, journal pages, CMS styles, and responsive breakpoints
- `data.js`: Volumes, contributors, masthead standards, Editor's Note, and full researched seed articles
- `app.js`: Hash router, search/filter, bookmark manager, newsletter validation, reading ribbon, and Editorial Desk CMS
- `assets/`: 6 bespoke documentary editorial photographs (no external hotlinks)

## Quick Start
Open `index.html` directly in a modern browser, or serve locally:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`.

## Editorial Desk Demo Passphrase
`marrow2026`

*(All CMS edits, bookmarks, and newsletter registrations persist locally in browser storage.)*
