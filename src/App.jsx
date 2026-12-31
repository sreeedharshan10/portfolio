import { useEffect, useLayoutEffect, useRef, useState } from "react";
import SITE from "./content.js";
import Ripple from "./components/Ripple.jsx";
import Home from "./pages/Home.jsx";
import Projects from "./pages/Projects.jsx";
import Skills from "./pages/Skills.jsx";
import Experience from "./pages/Experience.jsx";
import Contact from "./pages/Contact.jsx";
import Notes from "./pages/Notes.jsx";
import { findNote } from "./notes.js";
import { useReveal } from "./useScrollFx.js";

/* To add a page: add it here. Give its title (or another element) the
   data-ripple-anchor attribute so the background ripple centres on it. */
const PAGES = {
  home: { label: "Home", Component: Home },
  projects: { label: "Projects", Component: Projects },
  skills: { label: "Skills", Component: Skills },
  experience: { label: "Experience", Component: Experience },
  notes: { label: "Notes", title: "Sree’s Notes", Component: Notes },
  contact: { label: "Contact", Component: Contact },
};

const reducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* "#/notes/my-post" → "notes/my-post"; unknown pages fall back to "home". */
function routeFromHash() {
  const [page, ...rest] = (window.location.hash.replace(/^#\/?/, "").split("?")[0] || "home").split("/");
  if (!(page in PAGES)) return "home";
  return page === "notes" && rest[0] ? `notes/${decodeURIComponent(rest[0])}` : page;
}

function titleFor(page, slug) {
  if (page === "home") return SITE.name;
  if (slug) return `${findNote(slug)?.title || "Note"} · ${PAGES[page].title}`;
  return `${PAGES[page].title || PAGES[page].label} · ${SITE.name}`;
}

export default function App() {
  const [route, setRoute] = useState(routeFromHash); // e.g. "projects" or "notes/my-post"
  const [page, slug] = route.split(/\/(.*)/);
  const prevPage = useRef(route); // route shown before the latest navigation
  const navigated = useRef(false); // false until the first in-app navigation
  const sectionRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false); // phone menu
  if (prevPage.current !== route) navigated.current = true;
  useReveal();

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    window.addEventListener("hashchange", onHash);
    // enable CSS transitions only after the first paint
    requestAnimationFrame(() => document.body.classList.add("ready"));
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // phone menu: close on navigation, Escape, or a tap outside the header
  useEffect(() => setMenuOpen(false), [route]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setMenuOpen(false); };
    const onDown = (e) => { if (!e.target.closest(".nav")) setMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [menuOpen]);

  useLayoutEffect(() => {
    document.body.dataset.page = page;
    document.title = titleFor(page, slug);
    if (prevPage.current === route) return; // initial load: no scroll, no focus move
    prevPage.current = route;
    window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" });
    sectionRef.current?.querySelector("h1")?.focus({ preventScroll: true });
  }, [route, page, slug]);

  const { Component, label } = PAGES[page];
  const animate = navigated.current;

  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>
        Skip to content
      </a>
      <div className="site">
        <Ripple route={route} />

        <header className={`nav${menuOpen ? " nav--open" : ""}`}>
          <a className="logo" href="#/home" aria-label="Home">
            <span>~/</span><span>{SITE.logo}</span>
          </a>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? "[ close ]" : "[ menu ]"}
          </button>
          <nav className="nav__links" id="nav-links" aria-label="Primary">
            {Object.entries(PAGES).map(([key, p]) => (
              <a key={key} href={`#/${key}`} aria-current={key === page ? "page" : undefined}>
                <span aria-hidden="true">./</span>{p.label.toLowerCase()}
              </a>
            ))}
          </nav>
        </header>

        <main id="main" tabIndex={-1}>
          <section
            key={route}
            ref={sectionRef}
            className={`page${animate ? " page-in" : ""}`}
            id={`page-${page}`}
            aria-label={label}
          >
            <Component slug={slug} />
          </section>
        </main>

        <footer className="footer">
          <p>© {SITE.year} {SITE.name}</p>
          <div className="socials">
            {SITE.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener">{s.label}</a>
            ))}
          </div>
        </footer>
      </div>
    </>
  );
}
