/* All posts in src/notes/*.md, newest first. Post info is bundled (it's tiny);
   each post's HTML is a separate chunk fetched only when that post is opened.
   See notesPlugin in vite.config.js. */

const metas = import.meta.glob("./notes/*.md", { query: "?meta", import: "default", eager: true });
const bodies = import.meta.glob("./notes/*.md", { query: "?html", import: "default" });

const slugOf = (path) => path.split("/").pop().replace(/\.md$/, "");

export const NOTES = Object.values(metas)
  .filter(Boolean) // drafts are null in production builds
  .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));

const loaders = Object.fromEntries(Object.entries(bodies).map(([p, load]) => [slugOf(p), load]));

export const findNote = (slug) => NOTES.find((n) => n.slug === slug);

/** Resolves to the post's HTML (built from your own Markdown files). */
export const loadNoteHtml = (slug) => (loaders[slug] ? loaders[slug]() : Promise.resolve(""));

const fmt = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
/** "2026-12-07" → "07 Dec 2026" */
export const formatDate = (iso) => (iso ? fmt.format(new Date(`${iso}T00:00:00Z`)) : "");
