"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "framer-motion";

/**
 * Apple-style momentum scrolling via Lenis.
 * Disabled when the user prefers reduced motion.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
      wheelMultiplier: 0.9,
      autoRaf: true,
    });

    document.documentElement.classList.add("lenis");

    // Expose for nav / CTA scroll helpers
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    return () => {
      delete (window as Window & { __lenis?: Lenis }).__lenis;
      document.documentElement.classList.remove("lenis");
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return children;
}

export function smoothScrollTo(id: string, instant = false) {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
  if (lenis && !instant) {
    lenis.scrollTo(el, { offset: -72, duration: 1.25 });
    return;
  }

  el.scrollIntoView({ behavior: instant ? "auto" : "smooth" });
}
