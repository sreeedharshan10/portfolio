import { useEffect } from "react";

const reducedMotion = () =>
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Adds .is-in to every [data-reveal] element as it scrolls into view.
   A MutationObserver picks up elements added later (page change, project filter). */
export function useReveal() {
  useEffect(() => {
    const pending = () => Array.from(document.querySelectorAll("[data-reveal]:not(.is-in)"));
    if (reducedMotion() || !("IntersectionObserver" in window)) {
      const showAll = () => pending().forEach((el) => el.classList.add("is-in"));
      showAll();
      const mo = new MutationObserver(showAll);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    const watched = new WeakSet();
    const observeNew = () => {
      for (const el of pending()) {
        if (!watched.has(el)) { watched.add(el); io.observe(el); }
      }
    };
    observeNew();
    const mo = new MutationObserver(observeNew);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}
