"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades and lifts [data-reveal] blocks as they scroll into view (styles in globals.css).
 * Blocks already on screen are shown at once; ones that enter together are staggered.
 * New blocks (catalogue filters, "Show more") are picked up by a MutationObserver.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(i++, 5) * 70}ms`;
          el.classList.add("is-in");
          io.unobserve(el);
          // Clear the delay afterwards so hover transitions are not slowed.
          window.setTimeout(() => (el.style.transitionDelay = ""), 1200);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const scan = () => {
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in):not([data-reveal-watched])").forEach((el) => {
        el.setAttribute("data-reveal-watched", "");
        const r = el.getBoundingClientRect();
        // On screen, or hidden (display:none) right now: show without animating.
        if (r.top < vh && r.bottom > 0) el.classList.add("is-in");
        else io.observe(el);
      });
    };

    scan();
    root.classList.add("reveal-on");

    let raf = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    mo.observe(document.getElementById("main") ?? document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      root.classList.remove("reveal-on");
      document.querySelectorAll("[data-reveal-watched]:not(.is-in)").forEach((el) => el.removeAttribute("data-reveal-watched"));
    };
  }, [pathname]);

  return null;
}
