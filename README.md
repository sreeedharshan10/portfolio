# Sree Dharshan — Portfolio

A portfolio with a dark terminal theme, a slowly pulsing ripple background and smooth page-to-page transitions.
Built with React + Vite. No CSS framework and no router library, so the bundle stays small.

## Run it
Needs Node.js 18 or newer.

    npm install
    npm run dev          # open http://localhost:5173

## Build for production

    npm run build        # writes static files to dist/
    npm run preview      # serve dist/ locally to check it

## Edit your content
Everything written on the site lives in **`src/content.js`**: name, bio, projects, skills,
experience, contact details and social links. Anything in `[square brackets]` is a placeholder.
Save the file and the dev server refreshes the page.

## Write a note (blog post)
Posts live in **`src/notes/`**, one Markdown file per post. The file name becomes the address:
`src/notes/my-post.md` → `#/notes/my-post`. Start each file with:

    ---
    title: My post title
    date: 2026-12-07
    summary: One sentence shown under the title on the post page.
    draft: true
    ---

    Your post in Markdown: ## headings, lists, `code`, ```code blocks```, links, images.

- `draft: true` shows the post (with a "draft" badge) in `npm run dev` only. It is left out of `npm run build`.
- When a post is ready, change it to `draft: false` (or delete the line) and rebuild.
- The four starter posts are drafts with `[bracketed]` spots for your own examples. Rewrite them in your own words before publishing.

## Files
    index.html                     entry: meta tags, fonts
    src/App.jsx                    routing (#/projects etc.), nav, footer
    src/components/Ripple.jsx      the ripple background (follows each page's anchor)
    src/components/ui.jsx          tags, project cards, page header
    src/pages/                     one file per page
    src/styles.css                 colours, type, layout, ripple
    src/content.js                 your words and links
    src/notes/                     your notes (blog posts) as Markdown
    legacy/                        the original no-build version, kept for reference

## How the transitions work
One ripple sits behind the whole site. It centres on the element marked
`data-ripple-anchor`: the about.md window on Home, the page title everywhere else.
When you change page it glides to the new spot while the page's content fades in.

## Contact form
The form opens the visitor's email app, addressed to `email` in `src/content.js`.
For a form that sends without opening email, connect it to a service such as Formspree or Netlify Forms.

## Publish
Run `npm run build`, then drag the `dist/` folder onto Netlify Drop, or deploy `dist/` to GitHub Pages.
