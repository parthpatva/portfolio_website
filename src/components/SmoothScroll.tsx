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

function navScrollOffset() {
  const header = document.querySelector<HTMLElement>("header");
  const headerH = header?.getBoundingClientRect().height ?? 56;
  return -(headerH + 12);
}

/** Snappy premium scroll — short lerp, no syrupy duration on wheel. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.6,
      autoRaf: true,
      prevent: (node) =>
        Boolean(
          node.closest("[data-lenis-prevent]") ||
            node.closest(".sheet-scroll"),
        ),
    });

    document.documentElement.classList.add("lenis");
    (window as LenisWindow).__lenis = lenis;
    (window as LenisWindow).__lenisLocks = 0;
    window.dispatchEvent(new Event("lenis-ready"));

    // Catch in-page hash on load / back-forward (e.g. /#projects)
    const hash = window.location.hash.replace("#", "");
    if (hash) {
      requestAnimationFrame(() => {
        const target = document.getElementById(hash);
        if (target) {
          void target.offsetHeight;
          lenis.scrollTo(target, {
            offset: navScrollOffset(),
            immediate: true,
          });
        }
      });
    }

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

  // content-visibility skips layout until a section is near the viewport
  document.querySelectorAll<HTMLElement>(".site-section").forEach((section) => {
    section.style.contentVisibility = "visible";
  });
  void el.offsetHeight;

  const offset = navScrollOffset();
  const lenis = getLenis();
  const intendedTop = -offset;

  const scrollNow = (immediate: boolean) => {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    if (lenis) {
      lenis.scrollTo(top, {
        immediate,
        duration: immediate ? 0 : 0.85,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
      return;
    }
    window.scrollTo({
      top,
      behavior: immediate ? "auto" : "smooth",
    });
  };

  scrollNow(instant);

  window.setTimeout(() => {
    const drift = el.getBoundingClientRect().top - intendedTop;
    if (Math.abs(drift) > 18) scrollNow(true);
  }, instant ? 40 : 920);
}

export function getScrollY() {
  return getLenis()?.scroll ?? window.scrollY;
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
