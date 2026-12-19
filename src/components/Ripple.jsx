import { memo, useLayoutEffect, useRef } from "react";

/* One persistent ripple behind the whole site.
   It centres on the current page's [data-ripple-anchor] element (the about.md
   window on Home, the page title elsewhere) and glides there when the page
   changes (CSS transition on transform). Positions come from offsetLeft/Top,
   so they ignore transforms (page fade-in) and the root zoom.
   The rings are static; the "pulse" is one soft band of accent light that
   travels out to the edge of the rings, then the next one starts
   (transform + opacity only, so it's cheap to animate). */
function Ripple({ route }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const site = el && el.parentElement;
    if (!site) return undefined;

    const place = () => {
      const anchor = site.querySelector("[data-ripple-anchor]");
      if (!anchor) return;
      let x = anchor.offsetWidth / 2;
      let y = anchor.offsetHeight / 2;
      for (let n = anchor; n && n !== site; n = n.offsetParent) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0)`;
    };

    place();
    const ro = new ResizeObserver(place); // layout changes: resize, fonts, lazy content
    ro.observe(site);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    return () => ro.disconnect();
  }, [route]);

  return (
    <div className="ripple" ref={ref} aria-hidden="true">
      <div className="ripple__rings" />
      <div className="ripple__glow" />
      <div className="ripple__pulse" />
    </div>
  );
}

export default memo(Ripple);
