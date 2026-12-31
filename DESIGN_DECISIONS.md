# Design decisions and handoff — Sree Dharshan portfolio

This records what was decided, what was tried and dropped, and what is still open.
It was produced after a long design session (Figma wireframe → design canvas → built site).

## 0. Current theme: Terminal + Ripple (Dec 2026) — READ FIRST
The GTA look (sections 3–8 below) was **retired**: the owner found it "a bit too much now and not professional".
Sections 3–8 are kept as history only. What is live now:
- **Chosen from** four options on the design canvas (Dusk, Terminal, Editorial, Pipeline) → **Terminal**. Backgrounds compared: faint grid, contour (2e, liked), then more abstract patterns → **Ripple**.
- **Ripple:** concentric rings every 29px (`rgba(255,255,255,.075)` 1px lines) with a soft accent glow, faded out slowly (owner asked to "prolong it"). Centred **behind the about.md window** on Home (owner's call), behind the page title on other pages; glides 1.1s between pages. **Slow pulse:** one faint accent band travels all the way out to the edge of the rings (11s); the next pulse starts only after it finishes (owner asked for this instead of overlapping pulses), transform+opacity only, off under reduced motion. Code: `src/components/Ripple.jsx` + `.ripple*` in CSS.
- **Palette:** bg `#0D0B12`, surface `#14111B`, card `#121019`, bar `#1A1622`, borders `#2A2435` / `#241F2E`, ghost `#3A3346`, text `#EDE7F3` / `#CFC6DA` / `#A99FB6`, muted `#8E849C`, single accent `#FF5FA2` (pink kept from the old theme). Primary button: dark text on the accent.
- **Type:** JetBrains Mono (name, titles, nav, labels, buttons) + Inter (body). The GTA fonts were removed.
- **Home:** `$ whoami`, mono name with blinking accent `_`, roles, intro, buttons on the left; the about.md window (bio, status, location, focus, stack) on the right; then `# featured_projects` and `# latest_notes`.
- **Kept from before:** all content, notes, scroll reveals, centred `--maxw` column, the 90% default scale.
- **Mobile:** `[ menu ]` toggle under 760px (full-width dropdown, 48px rows); hero buttons go full width; the experience timeline becomes a left rule with dots; contact labels sit above values.
- Project cards no longer have gradient thumbnails (an optional `image` field in content.js shows a real screenshot).

## 1. Brief
- **Owner:** Sree Dharshan. Roles: data engineer, data scientist, AI engineer.
- **Goal:** a portfolio website. First minimal/neat/simple, then restyled to a **GTA VI–inspired** look.
- **Process the owner prefers:** decide layout and look first, then build. Likes seeing several options as separate copies, then choosing. Said "try it now, decide later" about the name font.
- **Boundary:** the owner shared the official GTA VI site art as a mood reference. We take mood only (pink→orange sunsets, palms, pale skyline, soft sun, wide bold type). Do **not** reproduce its characters, car, logo or artwork. All art here is original SVG/CSS.

## 2. Information architecture (decided)
Multi-page with a minimal top nav:
Home · Projects · Skills · Experience · Contact.
- Chosen sections: projects/case studies, skills & stack, experience timeline, contact.
- **Blog/writing:** originally not selected; **added later (Dec 2026)** as "Sree's Notes" (nav label "Notes", `#/notes`). Posts are Markdown files in the site (owner had no external blog). List of titles + dates styled as `ls -lt ./notes`, grouped by year; a "Latest notes" strip on Home. Not added (offered, declined for now): tags/filters, summaries/reading time on the list. Sky for Notes: late dusk `#12051C → #1E0A2E 30% → #36104A 55% → #A13DD2 80% → #FF5FA2`, sun low at 82%/400px.
- Original hero choice was "terminal / code-inspired intro". In the GTA theme the terminal moved out of the hero into the **About** card on Home; the hero became a poster-style sunset scene with the name.

## 3. Palette
### Original wireframe palette (superseded)
Mirage #121226 (bg), Ebony Clay #21213B, Martinique #363659, Comet #505077, Scampi #6868A6. Used for the first Figma wireframe, later recoloured in Figma by remapping variables.

### Current palette (provided by the owner)
`#E2AAFD` light lilac · `#A13DD2` violet · `#CA10D0` magenta · `#C006D3` primary magenta · `#781384` deep purple (borders)

### Added by us
These were needed because the owner's five colours have no dark base or near-white:
| Token | Hex | Role |
|---|---|---|
| --bg | #12051C | page background |
| --surface | #1E0A2E | terminal body, tag fill, inputs' surround |
| --card | #36104A | cards, fact panels |
| (extra) | #2A0B3D | sky top / ground / side palm fill |
| --text | #FFF0FE | primary text |
| --text-2 | #D4B2EA | secondary text |
| --text-3 | #E9D0F5 | text over the sky |
Warm accents mixed in from the reference mood (owner asked to "mix and match" oranges and pinks):
`--pink #FF5FA2`, `--coral #FF6B8B`, `--orange #FF8A4C`, `--peach #FFB07A`; gradient-only helpers `#FFD2A0`, `#FFE9C4`, `#FFD2E6`, `#FF8FC0`.

### Colour rules decided
- Primary buttons: gradient `pink → peach` with **dark** text (`--bg`). White on `#C006D3` was ~5:1 but dark-on-pink gives ~7.7:1 and looks better with the warm gradient.
- Active nav link and small accents: peach. Links default to light lilac, hover peach.
- Tag borders: pink; tag text `#FFD2E6`.
- Earlier experiments in the cooler palette (lifting surfaces, brighter secondary text, accent bars on cards, "Scampi" first-word highlights, alternating ebony section bands): the lifted surfaces and brighter text were **kept** (now as --card and --text-2); **section bands were tried then removed** at the owner's request; accent bars/first-word highlights existed only in the Figma wireframe and were not carried into the site.

## 4. Typography
| Use | Font | Notes |
|---|---|---|
| Hero name only | **Bungee Shade** (fallback Bungee) | hollow faces + 3D shade; `clamp(30px, 8.4vw, 124px)`, uppercase, gradient `#FFF0FE → #FF8FC0 → #FFB07A` via background-clip. Owner: "try it, can change later". Made bigger once on request. |
| Page titles (Projects, Skills & stack, Experience, Let's build something) | Anton | uppercase, `clamp(64px, 9vw, 128px)`, light gradient |
| Section headings (Featured projects) | Barlow Condensed 800 | uppercase, `clamp(44px, 5vw, 64px)` |
| Body | Inter 400/500/600 | |
| Labels, nav, terminal, tags, buttons | JetBrains Mono | |
Ten heading fonts were compared on a specimen board: Anton, Bebas Neue, Archivo Expanded Black, Syncopate, Unbounded, Michroma, Orbitron, Righteous, Bungee, Rubik Mono One. Closest to the reference's wide caps would be Archivo Expanded / Syncopate. Only the hero name was switched (to Bungee Shade); everything else stayed.
- **Name:** displayed as "Sree Dharshan" (with a space, owner request). Nav logo `> sree_dharshan`. A 12-letter name in Bungee Shade is wide: check it fits on one line at common widths.

## 5. Page layouts (1440px reference, side padding `--px = clamp(20px, 11.1vw, 160px)`)
**Home**
1. Hero, fixed height 800px: roles line above the name; name centred; intro paragraph + two buttons ("View projects", "Get in touch") sit lower (top 620px) over the grid floor.
2. About: terminal card (`$ cat about.md`, `$ ls ./stack` + tags) at flex 1.6, and a column of three fact panels (status, location, focus) at flex 1.
3. Featured projects: heading + "View all projects" + 3 project cards.
**Projects** — header, filter chips (All / Data Engineering / Data Science / AI / LLM; functional), 3-column auto-fit grid of cards (6 placeholders).
**Skills** — 2×2 groups (data_engineering, data_science, ai_engineering, cloud_&_tooling) with tags, plus a "currently --learning" strip.
**Experience** — one bordered timeline panel (max 960px): date column, dot+line track, role/org/bullets/tags. Four entries (3 jobs + education).
**Contact** — left: bordered list of contact rows; right: form (name, email, message, "Send message"). Form opens the visitor's email app (mailto) addressed to `SITE.email`.
**Footer** — © year name, social links (github, linkedin, kaggle, email).

## 6. The scene (the signature feature)
One persistent background behind every page, 880px tall at the top, plus a full-length side layer. The `<body data-page>` attribute drives everything in CSS.

**Sky (5 layers cross-faded, opacity 1s):**
- home: `#12051C 0 → #36104A 38% → #781384 72% → #CA10D0`
- projects: `#2A0B3D → #36104A 30% → #A13DD2 62% → #FF5FA2 82% → #FFB07A`
- skills: `#12051C → #2A0B3D 35% → #781384 60% → #A13DD2 85% → #E2AAFD`
- experience: `#2A0B3D → #36104A 28% → #781384 52% → #FF5FA2 80% → #FF8A4C`
- contact: `#1E0A2E → #36104A 30% → #A13DD2 58% → #FF8A4C 85% → #FFD2A0`
Stops keep the top ~45% dark so heading/intro text stays readable.

**Sun:** a soft radial disc that glides (left/top/opacity, 1.1s): projects 72%/300px, skills 28%/360px (0.8), experience 60%/280px, contact 46%/340px; hidden on home. Home instead shows a **striped sun** (400px circle, orange→magenta→deep purple, horizontal stripe mask) and a **perspective grid floor** (pink lines, rotateX 66°, fades toward the bottom via mask) with a glowing horizon line at y=640. Horizon glow band at y≈590.

**Skyline:** two rows of random rectangles (peach 36% and deep purple 50%, each row as ONE group with group opacity so overlaps don't show seams). Added after the owner noted harsh overlaps over the sun: a **vertical mask** fades building tops (transparent ≈ y400 → opaque y645) and a peach **haze** gradient rises from the horizon (y470–648) so buildings melt into the sun. Opacity per page: home .3, projects .55, skills .5, experience .6, contact .55; shifts left progressively (-40 … -160px).

**Palms:** original SVG palm (`<g id="palm">`: curved trunk + 6 fronds + 1 upright frond). Far pair (#36104A), left and right near palms (#1E0A2E). Each group slides horizontally by a different amount per page (parallax).

**Side layer (below the hero to the footer):** palm fronds that peek in from both screen edges at staggered heights (left x=-60, right mirrored at x=360 in a 300px-wide SVG; trunks stay off-screen), neon rim light (pink left, peach right), soft radial glow behind each cluster, and a faint colour fade along each edge. The layer drifts vertically on page change (home 0, projects −40, skills +30, experience −60, contact +20 px). Built for page height ≤ ~3200px.

**Transitions:** sky 1s opacity; sun/skyline/palms 1.1s; content `pageIn` .75s (opacity + 22px rise, cubic-bezier(.2,.7,.2,1)); router scrolls to top and focuses the page `<h1>`. `body:not(.ready)` disables transitions on first paint. `prefers-reduced-motion` disables all animation/transition.

## 7. Components (spec)
- **Card:** 1px `#781384` border, radius 10, padding 24, bg `--card` (Home) or `rgba(30,10,46,.88)` on inner pages so the scene shows faintly. Thumbnail 168px with one of six warm gradients (placeholder label). Hover: border → orange, rise 3px.
- **Tag:** pink border, `--surface` fill, mono 12px.
- **Chip (filter):** pill; pressed state = pink→peach gradient with dark text.
- **Terminal card:** radius 12, title bar `--card` with three dots (pink, peach, violet), body `--surface`.
- **Inputs:** 48px high, bg `--bg`, border `#781384`, real `<label>`s.
- **Ghost button:** 1px peach border, hover tint.

## 8. Things tried and dropped (don't redo without asking)
- **Hero background options explored on the Home page** (cool palette): fading dot grid, dot grid + mesh glow, blueprint grid, two-tone mesh glow, pipeline/DAG motif, ghost code, edge light, flat. The owner liked the **ghost code** (faint SQL/Python/binary in the margins), used it in the GTA hero and side columns, then asked to **remove it entirely** once the palms/skyline were in. Currently there is **no code text layer**.
- Alternating section bands: removed.
- Original cool-blue Mirage palette: replaced by the purple/pink/orange palette above.

## 9. Content decisions
- No invented stats or claims. Planned "5+ years / 40+ pipelines" stat cards were dropped in favour of status/location/focus panels with placeholders.
- Placeholder convention: `[Square brackets]`. Everything is in `js/content.js`.
- Still placeholder: bio, location, availability status, all 6 project titles/descriptions, 4 experience entries (company/city/university), email, GitHub/LinkedIn/Kaggle handles.

## 10. Accessibility decisions
Skip link; visible peach focus ring; `aria-current="page"` on active nav; real buttons/links/labels; `aria-pressed` on filter chips; decorative SVG/scene `aria-hidden`; form status `role="status"`; reduced-motion support; text over bright sky kept to dark-to-mid gradient zones with a soft text shadow.

## 11. Where the design lives (for reference)
- **Figma wireframe** (cool original palette, later recoloured; GTA layout was **not** built in Figma because the Figma MCP call limit on the Starter plan ran out): file key `aVRiLqdu6lOO9u7da3O15K`. It holds the 5 wireframe pages, 8 background-option copies, and local variables.
- **Design canvas** (interactive, the source of truth for the GTA look, plus the font specimen board): https://claude.ai/artifact/D8E2rZ2ihzLwtjw8cuCSnf
- **Built site:** this folder.
The built site is a port of the canvas; where they differ, the site wins unless the owner says otherwise.

## 12. Open items / suggestions for Claude Code
1. **Verify in a real browser** (the build was only smoke-tested in jsdom): all 5 pages at 1440px and 390px, transitions, the skyline mask/haze, Bungee Shade name fit, side palms.
2. Name fit: "Sree Dharshan" at up to 124px may wrap or touch the edges at some widths; tune `.hero__name` clamp.
3. Palms/skyline are simple hand-made shapes; they can be refined or replaced with owner-supplied original artwork.
4. Project cards link to `#/projects` only. Add real case-study pages (new sections or separate HTML) when content exists.
5. Contact form uses `mailto:`. Swap for Formspree/Netlify Forms if a real send is wanted.
6. Fixed heights: scene 880px, hero 800px, side SVG 3200px. Revisit if pages get much longer or on very small phones.
7. Fonts are loaded from Google Fonts at runtime; self-host them if offline use or privacy matters.
8. Add real favicon/OG image, `<meta>` social tags, and deploy (Netlify Drop or GitHub Pages).
9. Pending owner decisions: keep Bungee Shade for the name or revisit; whether to use it for page titles too; whether to add a case-study layout.
