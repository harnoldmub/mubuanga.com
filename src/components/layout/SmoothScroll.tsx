"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

// useLayoutEffect warns during server rendering; this component only matters
// in the browser anyway.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function SmoothScroll() {
  const pathname = usePathname();
  const disabled = pathname === "/contact" || pathname === "/cv";
  const lenisRef = useRef<Lenis | null>(null);

  // The browser must never restore an old scroll position on its own:
  // every page opens at the top.
  useEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    if (disabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [disabled]);

  // On every page change, land at the top. Lenis keeps its own target, so a
  // click made while the page is still gliding would otherwise carry the old
  // position into the new page (and land on the footer of a shorter page).
  // A link with an anchor (/services#ia) goes to its section instead.
  useIsoLayoutEffect(() => {
    const toTop = () => {
      const hash = window.location.hash;
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      const lenis = lenisRef.current;
      if (target) {
        if (lenis) lenis.scrollTo(target, { immediate: true, force: true, offset: -80 });
        else target.scrollIntoView();
        return;
      }
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    };
    toTop();
    // Next.js and Lenis may still apply a position on the next frames.
    const r1 = requestAnimationFrame(toTop);
    const t1 = window.setTimeout(toTop, 120);
    return () => {
      cancelAnimationFrame(r1);
      window.clearTimeout(t1);
    };
  }, [pathname]);

  return null;
}
