"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Same test as the motion media query in globals.css: wide screen, a mouse, motion allowed. */
const MOTION = "(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (hover: hover)";

/** Counts the first number in a [data-count] element up from zero, keeping any words around it. */
function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const m = text.match(/\d+/);
  if (!m || m.index === undefined) return;
  const target = Number(m[0]);
  const before = text.slice(0, m.index);
  const after = text.slice(m.index + m[0].length);
  const start = performance.now();
  const dur = 1400;
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = `${before}${Math.round(target * eased)}${after}`;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Laptop and desktop only. Fades and lifts [data-reveal] blocks as they scroll into view
 * (styles in globals.css), counts up [data-count] numbers, and tilts [data-tilt] cards toward
 * the mouse with a soft light. Phones and reduced motion: nothing runs, the page stays still.
 * Blocks already on screen are shown at once; ones that enter together are staggered.
 * New blocks (catalogue filters, "Show more") are picked up by a MutationObserver.
 */
export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia(MOTION).matches || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;

    const io = new IntersectionObserver(
      (entries) => {
        let i = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.style.transitionDelay = `${Math.min(i++, 5) * 70}ms`;
          el.classList.add("is-in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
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

    // Tilt: rotate a few degrees toward the mouse and move the light with it.
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tilt]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.classList.add("is-tilting");
      el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
      el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
    };
    const onLeave = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      if (!el.matches?.("[data-tilt]")) return;
      el.classList.remove("is-tilting");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave, true);

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave, true);
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      root.classList.remove("reveal-on");
      document.querySelectorAll("[data-reveal-watched]:not(.is-in)").forEach((el) => el.removeAttribute("data-reveal-watched"));
    };
  }, [pathname]);

  return null;
}
