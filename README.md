# Sree Dharshan — Portfolio

A portfolio with a dark terminal theme, a slowly pulsing ripple background and smooth page-to-page transitions.
Built with React + Vite. No CSS framework and no router library, so the bundle stays small.

## Run it
Needs Node.js 22.19 or newer.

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
The form submits to a Cloudflare Worker, which verifies Turnstile and stores the message in D1. Resend sends a notification, with failed sends retried every 30 minutes. `notification_sent_at` records acceptance by Resend, not delivery to the inbox. Messages can be reviewed in the Cloudflare D1 dashboard. The Worker stores personal data, so configure retention and backups before production use.

## Publish
1. Create a Cloudflare account, a D1 database named `portfolio-contact`, and a Turnstile widget for the deployed hostname. Replace the database ID in `wrangler.jsonc` with the ID returned by Cloudflare. Configure the recipient and verified sender in `wrangler.jsonc`.
2. Create a Resend account and a sending-only API key. Configure the Worker secrets `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` with `npx wrangler secret put <NAME>`. Never commit these values. The Resend test sender supports testing to the account owner. For production, verify a sending domain and update `NOTIFICATION_FROM`.
3. Set GitHub Actions repository variable `VITE_TURNSTILE_SITE_KEY` to the widget's public site key. Configure `CLOUDFLARE_ACCOUNT_ID` and a scoped `CLOUDFLARE_API_TOKEN` as GitHub Actions secrets. Grant the token the permissions required to deploy Workers and apply D1 migrations.
4. Once configuration is complete and committed, set repository variable `DEPLOY_ENABLED` to `true`. The deployment workflow applies migrations and deploys on pushes to `main`; it can also be run manually. CI builds on pushes and pull requests.
5. Verify the deployed form with a real submission, email delivery, retry handling and D1 access. Configure the custom domain and its DNS when available.

`npm run dev` serves the frontend only. To test the complete stack locally, build the site with `VITE_TURNSTILE_SITE_KEY` set, configure a local D1 database and `.dev.vars`, then use `npx wrangler dev`. Use Cloudflare's Turnstile test keys for local testing. Keep `.dev.vars` private.

## Branch workflow

1. Start a feature branch from the latest `dev`: `git switch dev`, `git pull`, then `git switch -c feature/my-change`.
2. Commit and push the feature branch, then open a pull request into `dev`. Wait for CI to pass before merging.
3. Open a pull request from `dev` into `main` when the changes are ready for production. CI checks that `dev` is the source branch.
4. Merge the pull request into `main`. The deploy workflow publishes `main` to the live website; `dev` does not have a separate deployed environment. Manual deployments are also limited to `main`.

Branch protection on GitHub requires a pull request and passing CI for `dev` and `main`. Do not bypass those protections for ordinary changes.
