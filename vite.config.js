import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync } from "node:fs";
import { marked } from "marked";

/* Notes (blog) posts are Markdown files in src/notes/. This plugin turns
   them into HTML at build time, so no Markdown library ships to the browser.
   Each file can be imported two ways:
     post.md?meta → { slug, title, date, summary, draft }   (small, loaded eagerly for lists)
     post.md?html → "<p>…</p>"                              (loaded only when the post opens)
   Posts with `draft: true` show in `npm run dev` but are left out of `npm run build`. */
function notesPlugin() {
  let isBuild = false;

  function parse(file) {
    const raw = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
    const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    const front = {};
    if (m) {
      for (const line of m[1].split("\n")) {
        const kv = line.match(/^(\w+):\s*(.*)$/);
        if (!kv) continue;
        let v = kv[2].trim().replace(/^["']|["']$/g, "");
        front[kv[1]] = v === "true" ? true : v === "false" ? false : v;
      }
    }
    const body = m ? m[2] : raw;
    const slug = file.split(/[\\/]/).pop().replace(/\.md$/, "");
    const words = body.split(/\s+/).filter(Boolean).length;
    return {
      meta: {
        slug,
        title: front.title || slug,
        date: front.date || "",
        summary: front.summary || "",
        draft: front.draft === true,
        minutes: Math.max(1, Math.round(words / 220)),
      },
      body,
    };
  }

  return {
    name: "notes-markdown",
    configResolved(config) { isBuild = config.command === "build"; },
    load(id) {
      const [file, query] = id.split("?");
      if (!file.endsWith(".md") || (query !== "meta" && query !== "html")) return null;
      this.addWatchFile(file);
      const { meta, body } = parse(file);
      const hidden = isBuild && meta.draft;
      if (query === "meta") return `export default ${JSON.stringify(hidden ? null : meta)};`;
      return `export default ${JSON.stringify(hidden ? "" : marked.parse(body))};`;
    },
  };
}

// base "./" keeps asset paths relative, so the build works on GitHub Pages
// sub-paths and Netlify Drop without extra settings.
export default defineConfig({
  base: "./",
  plugins: [notesPlugin(), react()],
});
