# Portfolio website — Sree Dharshan

Personal portfolio for a data engineer / data scientist / AI engineer.
Visual theme: **Terminal** (dark, JetBrains Mono + Inter, one pink accent) with a slowly pulsing **ripple** background. It replaced the earlier GTA-inspired sunset look in Dec 2026.
Full design history and reasoning: `DESIGN_DECISIONS.md` — read it before changing the look.

## Stack and rules
- React 18 + Vite (owner asked for React for speed). Plain CSS, no UI/CSS framework, no router library.
- `legacy/` holds the original vanilla GTA-theme build, for reference only (the theme is no longer live).
- Fonts come from Google Fonts: JetBrains Mono (400/500/700) and Inter (400/500/600).
- Keep dependencies minimal (react, react-dom; dev: vite, @vitejs/plugin-react, marked). `marked` runs only at build time; no Markdown code ships to the browser.

## Files
- `index.html` — Vite entry: meta tags, fonts, `#root`.
- `src/App.jsx` — hash routing (`#/projects`), nav, footer; sets `body[data-page]`, page title, focus and scroll.
- `src/components/Ripple.jsx` — the persistent ripple background; centres on the page's `[data-ripple-anchor]`.
- `src/components/ui.jsx` — Tags, ProjectCard, PageHead.
- `src/pages/*.jsx` — one component per page.
- `src/styles.css` — tokens (`:root`), components, ripple.
- `src/content.js` — ALL copy and links. Placeholders are in `[square brackets]`.
- `src/notes/*.md` — blog posts ("Sree's Notes"), one Markdown file each with front matter: `title`, `date` (YYYY-MM-DD), `summary`, `draft`.
- `src/notes.js` — loads posts (sorted newest first), date formatting. `vite.config.js` holds `notesPlugin`, which turns `.md` into `?meta` (bundled) and `?html` (lazy chunk per post).
- `legacy/` — the original no-build vanilla version, for reference only.

## How pages and transitions work
- Only the current page is rendered, inside `<section id="page-…">` keyed by page so `pageIn` replays. `App.jsx` sets `document.body.dataset.page`.
- The ripple is one persistent element inside `.site`. `Ripple.jsx` measures the current page's `[data-ripple-anchor]` (the about.md window on Home; the title text in `PageHead` and `NotePost`) using offsetLeft/Top (ignores the page fade transform and the root zoom) and moves there with a 1.1s transform transition. It re-measures on resize (ResizeObserver) and when fonts load. Rings and glow are static. The pulse is ONE element looping (11s): it travels out to where the rings fade, and the next starts only when it finishes (owner's request). It animates transform + opacity only. Content fades up (`pageIn`, .7s).
- Scroll effects, in `src/useScrollFx.js`: elements with `{...reveal(i)}` (from `ui.jsx`) fade up when scrolled into view; animate with `translate`, not `transform`, so card hover still works.
- Phones: below 760px the nav collapses into a `[ menu ]` toggle (state in `App.jsx`; closes on navigation, Escape or a tap outside). Phone rules live in the `max-width:760px` / `640px` blocks near the end of `styles.css`. Inputs are 16px on phones (stops iOS zoom-on-focus); card hover lift only applies on devices that can hover.
- Notes routes: `#/notes` (list, grouped by year) and `#/notes/<slug>` (post; slug = file name). Home shows the 3 newest under "Latest notes" (hidden when there are none).
- Drafts (`draft: true`) appear in `npm run dev` with a dashed "draft" badge and are excluded from `npm run build`. Starter drafts were written by Claude with `[bracketed]` spots for the owner's own examples; never publish them unedited.
- Zoom / wide screens: content lives in a centred column, max `--maxw` (1280px). `--px` is the side padding that enforces it, so every full-width container must use `padding-inline: var(--px)` rather than its own max-width. The ripple layers are fixed-size (rings 3200px), so they cover wide/zoomed-out windows. Check 50% zoom (2880px wide) and 200% zoom (720px) after layout changes.
- Default scale: the owner prefers the look at 90% browser zoom, so `html{zoom:.9}` applies on screens ≥1024px (bottom of `styles.css`). Phones and tablets stay at 1. Any `100vh`/`100dvh` inside that media query must be divided by .9 (see `.site`). Design values stay at 100% in the CSS; don't shrink them by hand.
- To add a page: add a component in `src/pages`, an entry in `PAGES` in `App.jsx`, and use `PageHead` (or put `data-ripple-anchor` on the element the ripple should centre on).

## Conventions
- Colors only from the tokens in `:root` (see decisions doc for the palette and why each exists).
- One accent colour (`--accent`). Primary buttons use dark text (`--bg`) on it.
- Respect `prefers-reduced-motion` (already global in CSS). Keep keyboard focus visible.
- No invented stats or fake content. Unknown facts stay as `[placeholders]`.

## Run / check
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # static output in dist/
Check each page at ~1440px and ~390px wide, keyboard-tab through the nav, and test with reduced motion on.

## Known open items
See "Open items" at the end of `DESIGN_DECISIONS.md`.
