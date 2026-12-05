"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { BrandWordmark } from "@/components/BrandMark";
import { useTheme } from "@/components/ThemeProvider";
import { appleSpringSnappy } from "@/lib/motion";

const sectionIds = [
  "hero",
  "about",
  "projects",
  "experience",
  "skills",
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
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      if (!onHome) return;

      const offset = window.scrollY + 120;
      let current = "hero";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (href: string) => {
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

    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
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
        className={`transition-[background,border-color,backdrop-filter] duration-200 ${
          scrolled || open
            ? "glass-panel border-b"
            : "border-b border-transparent bg-transparent"
        }`}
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
            className="text-[15px] hover:opacity-85"
            aria-label={portfolio.name}
          >
            <BrandWordmark />
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {portfolio.navLinks.map((link) => {
              const isActive = linkIsActive(link.href);
              const href = resolveHref(link.href, onHome);
              return (
                <li key={link.href} className="relative">
                  <a
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.href);
                    }}
                    className={`relative block px-3.5 py-2 text-sm font-medium transition ${
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    }`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {link.label}
                    {isActive ? (
                      <motion.span
                        layoutId={
                          prefersReducedMotion ? undefined : "nav-underline"
                        }
                        className="absolute inset-x-3.5 -bottom-0.5 h-px bg-accent"
                        transition={appleSpringSnappy}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground hover:text-accent"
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
              className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground md:hidden"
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
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={appleSpringSnappy}
            className="glass-panel border-b md:hidden"
          >
            <ul className="site-shell flex flex-col gap-1 py-4">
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
                      className={`block rounded-xl px-3 py-3 text-base font-medium ${
                        isActive
                          ? "bg-foreground/[0.05] text-foreground"
                          : "text-muted hover:text-foreground"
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
