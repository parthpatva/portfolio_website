"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useReducedMotion } from "framer-motion";

type LenisWindow = Window & { __lenis?: Lenis; __lenisLocks?: number };

function getLenis() {
  if (typeof window === "undefined") return undefined;
  return (window as LenisWindow).__lenis;
}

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
      // Nested modal / drawer scroll areas keep native scrolling
      prevent: (node) =>
        Boolean(
          node.closest("[data-lenis-prevent]") ||
            node.closest(".sheet-scroll"),
        ),
    });

    document.documentElement.classList.add("lenis");
    (window as LenisWindow).__lenis = lenis;
    (window as LenisWindow).__lenisLocks = 0;

    return () => {
      delete (window as LenisWindow).__lenis;
      delete (window as LenisWindow).__lenisLocks;
      document.documentElement.classList.remove("lenis");
      lenis.destroy();
    };
  }, [prefersReducedMotion]);

  return children;
}

export function smoothScrollTo(id: string, instant = false) {
  const el = document.getElementById(id);
  if (!el) return;

  const lenis = getLenis();
  if (lenis && !instant) {
    lenis.scrollTo(el, { offset: -72, duration: 1.25 });
    return;
  }

  el.scrollIntoView({ behavior: instant ? "auto" : "smooth" });
}

/** Freeze page + Lenis while a modal/drawer owns the wheel. */
export function lockPageScroll() {
  if (typeof window === "undefined") return;

  const win = window as LenisWindow;
  win.__lenisLocks = (win.__lenisLocks ?? 0) + 1;

  if (win.__lenisLocks === 1) {
    win.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }
}

export function unlockPageScroll() {
  if (typeof window === "undefined") return;

  const win = window as LenisWindow;
  win.__lenisLocks = Math.max(0, (win.__lenisLocks ?? 1) - 1);

  if (win.__lenisLocks === 0) {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
    win.__lenis?.start();
  }
}
