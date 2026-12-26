"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { BrandWordmark } from "@/components/BrandMark";
import { useTheme } from "@/components/ThemeProvider";
import { calmTween } from "@/lib/motion";
import { getScrollY, smoothScrollTo } from "@/components/SmoothScroll";

const sectionIds = [
  "hero",
  "about",
  "experience",
  "projects",
  "certificates",
  "blog",
  "roundup",
  "contact",
];

function isPageLink(href: string) {
  return href.startsWith("/") && !href.startsWith("/#");
}

function resolveHref(href: string, onHome: boolean) {
  if (isPageLink(href)) return href;
  return onHome ? href : `/${href}`;
}

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [overVoid, setOverVoid] = useState(onHome);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    type LenisLike = {
      on: (e: string, cb: () => void) => void;
      off: (e: string, cb: () => void) => void;
    };

    const onScroll = () => {
      setScrolled(getScrollY() > 12);
      const hero = document.getElementById("hero");
      setOverVoid(
        onHome && Boolean(hero && hero.getBoundingClientRect().bottom > 72),
      );

      if (!onHome) return;

      const probe = 100;
      let current = "hero";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probe) current = id;
      }
      setActive(current);
    };

    let lenis: LenisLike | undefined;

    const bindLenis = () => {
      lenis?.off("scroll", onScroll);
      lenis = (window as Window & { __lenis?: LenisLike }).__lenis;
      lenis?.on("scroll", onScroll);
      onScroll();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("lenis-ready", bindLenis);
    bindLenis();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("lenis-ready", bindLenis);
      lenis?.off("scroll", onScroll);
    };
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (href: string) => {
    const wasOpen = open;
    setOpen(false);

    if (isPageLink(href)) {
      router.push(href);
      return;
    }

    const id = href.replace("#", "");

    if (!onHome) {
      window.location.assign(`/#${id}`);
      return;
    }

    // Wait a frame so mobile menu unlock doesn't steal scroll position
    const go = () => smoothScrollTo(id, Boolean(prefersReducedMotion));
    if (wasOpen) {
      requestAnimationFrame(() => requestAnimationFrame(go));
    } else {
      go();
    }
  };

  const linkIsActive = (href: string) => {
    if (isPageLink(href)) {
      return pathname === href || pathname.startsWith(`${href}/`);
    }
    return onHome && active === href.replace("#", "");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`nav-dock transition-[background,border-color,box-shadow] duration-200 ${
          scrolled || open ? "is-scrolled" : ""
        }${overVoid && theme === "dark" && !open ? " is-void" : ""}`}
      >
        <nav
          className="site-shell flex h-[var(--nav-h)] items-center justify-between"
          aria-label="Primary"
        >
          <a
            href={onHome ? "#hero" : "/#hero"}
            onClick={(e) => {
              e.preventDefault();
              handleNav("#hero");
            }}
            className="hover:opacity-85"
            aria-label={portfolio.name}
          >
            <BrandWordmark />
          </a>

          <ul className="hidden items-center gap-0.5 md:flex">
            {portfolio.navLinks.map((link) => {
              const isActive = linkIsActive(link.href);
              const href = resolveHref(link.href, onHome);
              return (
                <li key={link.href}>
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className={`type-body-sm block px-3 py-2 transition ${
                      isActive
                        ? "font-semibold text-foreground"
                        : "font-medium text-muted hover:text-accent"
                    }`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex size-9 items-center justify-center rounded-soft border border-border text-foreground hover:text-accent"
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
            >
              {theme === "dark" ? (
                <Sun className="size-4" aria-hidden />
              ) : (
                <Moon className="size-4" aria-hidden />
              )}
            </button>

            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-soft border border-border text-foreground md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={calmTween(0.25)}
            className={`nav-dock mt-2 md:hidden${overVoid && theme === "dark" ? " is-void" : ""}`}
          >
            <ul className="site-shell flex flex-col gap-0.5 py-3">
              {portfolio.navLinks.map((link) => {
                const isActive = linkIsActive(link.href);
                const href = resolveHref(link.href, onHome);
                return (
                  <li key={link.href}>
                    <a
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(link.href);
                      }}
                      className={`type-body block rounded-soft px-3 py-2.5 ${
                        isActive
                          ? "font-semibold text-foreground"
                          : "font-medium text-muted hover:text-foreground"
                      }`}
                      aria-current={isActive ? "true" : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
