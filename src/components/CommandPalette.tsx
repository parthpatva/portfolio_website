"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Copy,
  FolderKanban,
  Mail,
  Moon,
  Newspaper,
  Sun,
  UserRound,
} from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { useToast } from "@/components/Toast";
import { lockPageScroll, unlockPageScroll } from "@/components/SmoothScroll";

type Action = {
  id: string;
  label: string;
  hint?: string;
  group: string;
  keywords?: string;
  run: () => void | Promise<void>;
};

export function CommandPalette() {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const pathname = usePathname();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const go = useCallback(
    (id: string) => {
      close();
      if (pathname !== "/") {
        window.location.assign(`/#${id}`);
        return;
      }
      document
        .getElementById(id)
        ?.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    },
    [close, pathname, prefersReducedMotion],
  );

  const actions = useMemo<Action[]>(() => {
    const navigate = (id: string) => () => go(id);
    return [
      {
        id: "about",
        label: "Go to About",
        group: "Navigate",
        keywords: "bio profile",
        run: navigate("about"),
      },
      {
        id: "experience",
        label: "Go to Experience",
        group: "Navigate",
        keywords: "career roles",
        run: navigate("experience"),
      },
      {
        id: "work",
        label: "Go to Work",
        hint: "Projects",
        group: "Navigate",
        keywords: "projects portfolio",
        run: navigate("projects"),
      },
      {
        id: "certificates",
        label: "Go to Certificates",
        group: "Navigate",
        keywords: "credentials courses certs",
        run: navigate("certificates"),
      },
      {
        id: "blog",
        label: "Go to Blog",
        hint: "Writing",
        group: "Navigate",
        keywords: "blog posts writing articles fintech spring ai",
        run: () => {
          close();
          router.push("/blog");
        },
      },
      {
        id: "roundup",
        label: "Go to Roundup",
        hint: "Weekly tech",
        group: "Navigate",
        keywords: "news tech weekly roundup",
        run: () => {
          close();
          router.push("/roundup");
        },
      },
      {
        id: "contact",
        label: "Go to Contact",
        group: "Navigate",
        keywords: "message form",
        run: navigate("contact"),
      },
      {
        id: "arcade",
        label: "Brain break",
        hint: "Arcade",
        group: "Actions",
        keywords: "games play arcade cipher stack binary fun puzzle",
        run: async () => {
          const { openArcade } = await import("@/components/games/scores");
          openArcade();
        },
      },
      {
        id: "lab",
        label: "Open Lab",
        hint: "Konami toys",
        group: "Actions",
        keywords: "lab konami terminal hash ping secret experiment",
        run: () => {
          try {
            sessionStorage.setItem("lab-unlocked", "1");
          } catch {
            /* ignore */
          }
          close();
          router.push("/lab");
        },
      },
      {
        id: "email",
        label: "Copy email",
        hint: portfolio.email,
        group: "Actions",
        keywords: "mail contact clipboard",
        run: async () => {
          try {
            await navigator.clipboard.writeText(portfolio.email);
            toast("Email copied");
          } catch {
            toast("Could not copy email");
          }
          close();
        },
      },
      {
        id: "theme",
        label: theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
        group: "Actions",
        keywords: "theme appearance",
        run: () => {
          toggleTheme();
          close();
        },
      },
      {
        id: "resume",
        label: "Open resume",
        hint: "PDF",
        group: "Actions",
        keywords: "cv download",
        run: () => {
          window.open(portfolio.resumeUrl, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "github",
        label: "Open GitHub",
        group: "Links",
        keywords: "code repository",
        run: () => {
          const href = portfolio.socials.find((s) => s.icon === "github")?.href;
          if (href) window.open(href, "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "Links",
        keywords: "profile network",
        run: () => {
          const href = portfolio.socials.find(
            (s) => s.icon === "linkedin",
          )?.href;
          if (href) window.open(href, "_blank", "noopener,noreferrer");
          close();
        },
      },
    ];
  }, [close, go, router, theme, toast, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((action) =>
      `${action.label} ${action.hint ?? ""} ${action.keywords ?? ""} ${action.group}`
        .toLowerCase()
        .includes(q),
    );
  }, [actions, query]);

  // Clamp instead of resetting in an effect: the highlight always
  // points at a real row even after the filter narrows the list.
  const activeIndex = Math.min(active, Math.max(filtered.length - 1, 0));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const metaK =
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k" &&
        !e.altKey &&
        !e.shiftKey;

      if (metaK) {
        e.preventDefault();
        setOpen((v) => !v);
        return;
      }

      if (!open) return;

      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)));
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((i) => Math.max(i - 1, 0));
        return;
      }

      if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        void filtered[activeIndex].run();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, close, filtered, open]);

  useEffect(() => {
    if (!open) return;
    lockPageScroll();
    window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => unlockPageScroll();
  }, [open]);

  const iconFor = (id: string) => {
    switch (id) {
      case "email":
        return Copy;
      case "theme":
        return theme === "dark" ? Sun : Moon;
      case "resume":
        return FolderKanban;
      case "github":
      case "linkedin":
        return ArrowUpRight;
      case "contact":
        return Mail;
      case "blog":
        return BookOpen;
      case "roundup":
        return Newspaper;
      default:
        return UserRound;
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[14vh] sm:pt-[18vh]">
          <motion.button
            type="button"
            aria-label="Close command palette"
            className="absolute inset-0 bg-black/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
            onClick={close}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 10, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.99 }
            }
            transition={{ type: "spring", stiffness: 420, damping: 36 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-sm border border-border bg-elevated shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
          >
            <div className="border-b border-border px-4 py-3">
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search actions…"
                className="w-full bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted"
                aria-label="Search commands"
              />
            </div>
            <ul className="max-h-72 overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-muted">
                  No matching actions
                </li>
              ) : (
                filtered.map((action, index) => {
                  const Icon = iconFor(action.id);
                  const selected = index === activeIndex;
                  return (
                    <li key={action.id}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => void action.run()}
                        className={`flex w-full items-center gap-3 rounded-soft px-3 py-2.5 text-left text-sm ${
                          selected
                            ? "bg-foreground/[0.06] text-foreground"
                            : "text-muted hover:text-foreground"
                        }`}
                      >
                        <Icon className="size-4 shrink-0 opacity-70" aria-hidden />
                        <span className="min-w-0 flex-1 truncate font-medium text-foreground">
                          {action.label}
                        </span>
                        {action.hint ? (
                          <span className="truncate text-xs text-muted">
                            {action.hint}
                          </span>
                        ) : null}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
            <div className="flex items-center justify-between border-t border-border px-4 py-2 text-[11px] text-muted">
              <span>Navigate ↑↓ · Open ↵</span>
              <span>esc</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
