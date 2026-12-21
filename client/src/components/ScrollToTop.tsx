import { useEffect, useRef } from "react";
import { useLocation } from "wouter";

/** On every internal page change, show the new page from the top (or at its #anchor, if the link has one).
 *  Back/forward keeps the browser's own scroll position, so returning to a long page lands where you were. */
export function ScrollToTop() {
  const [location] = useLocation();
  const popped = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    const onPop = () => { popped.current = true; };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (popped.current) { popped.current = false; return; }
    const hash = window.location.hash.slice(1);
    if (hash) {
      // The target section may render a moment later (lazy pages): try for up to ~1.5 s.
      let tries = 0;
      const seek = () => {
        const el = document.getElementById(decodeURIComponent(hash));
        if (el) el.scrollIntoView();
        else if (tries++ < 15) setTimeout(seek, 100);
        else window.scrollTo(0, 0);
      };
      seek();
      return;
    }
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}
