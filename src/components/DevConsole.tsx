"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useToast } from "@/components/Toast";
import { portfolio } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

const SECTIONS: Record<string, string> = {
  work: "projects",
  projects: "projects",
  experience: "experience",
  skills: "skills",
  contact: "contact",
  top: "hero",
  home: "hero",
  hero: "hero",
};

export function DevConsole() {
  const { toast } = useToast();
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<string[]>([
    "parthpatva.com · developer console",
    "Type help for available commands.",
  ]);
  const [input, setInput] = useState("");
  const logoClicks = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const termId = useId();
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const append = useCallback((entries: string[]) => {
    setLines((prev) => [...prev, ...entries].slice(-48));
  }, []);

  const close = useCallback(() => setOpen(false), []);

  const runCommand = useCallback(
    async (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      const [head, ...rest] = trimmed.split(/\s+/);
      const cmd = head.toLowerCase();
      const arg = rest.join(" ").toLowerCase();
      const out: string[] = [`› ${trimmed}`];

      switch (cmd) {
        case "help":
        case "?":
          out.push(
            "whoami · stack · systems · experience · email · theme · goto <section> · status · clear · exit",
          );
          break;
        case "whoami":
          out.push(
            `${portfolio.name}`,
            `${portfolio.role} · ${portfolio.location}`,
            portfolio.focusLine,
          );
          break;
        case "stack":
          out.push(
            "Platform: Java 21, Spring Boot, Angular, NestJS, Kafka, MySQL, Redis",
            "Clients: Flutter / Dart",
            "Analytics & ML: Python, SQL, CV / YOLO",
          );
          break;
        case "systems":
        case "trade":
          out.push(
            "Trade instrument path: LC issuance → lodgement → examination → retirement → SWIFT",
            "Controls: maker–checker · rule engine · correspondence · audit trail",
          );
          break;
        case "experience":
        case "exp":
          portfolio.experience.slice(0, 3).forEach((role) => {
            out.push(
              `${role.role} @ ${role.company} (${role.startDate} – ${role.endDate})`,
            );
          });
          break;
        case "email":
        case "contact":
          try {
            await navigator.clipboard.writeText(portfolio.email);
            out.push(`Copied ${portfolio.email}`);
            toast("Email copied");
          } catch {
            out.push(portfolio.email);
            toast("Could not copy — address shown in console");
          }
          break;
        case "theme":
          toggleTheme();
          out.push(`Theme toggled · was ${theme}`);
          break;
        case "goto":
        case "open": {
          const target = SECTIONS[arg];
          if (!target) {
            out.push("Usage: goto work | experience | skills | contact");
            break;
          }
          document
            .getElementById(target)
            ?.scrollIntoView({
              behavior: prefersReducedMotion ? "auto" : "smooth",
            });
          out.push(`Navigating to #${target}`);
          setOpen(false);
          break;
        }
        case "status":
          out.push(
            `env: production`,
            `theme: ${theme}`,
            `uptime: ${Math.max(1, Math.round((Date.now() - openedAt.current) / 1000))}s session`,
            `projects: ${portfolio.projects.length} · roles: ${portfolio.experience.length}`,
          );
          break;
        case "clear":
          setLines(["Console cleared."]);
          setInput("");
          return;
        case "exit":
        case "close":
        case "q":
          setOpen(false);
          out.push("Console closed.");
          break;
        default:
          out.push(`Unknown command: ${cmd}. Try help.`);
      }

      append(out);
      setInput("");
    },
    [append, prefersReducedMotion, theme, toast, toggleTheme],
  );

  useEffect(() => {
    const onLogo = () => {
      logoClicks.current += 1;
      if (logoClicks.current >= 5) {
        logoClicks.current = 0;
        setOpen(true);
        toast("Developer console");
      }
    };

    const onPhoto = () => {
      toast(`${portfolio.role} · ${portfolio.focusLine}`);
    };

    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const typing =
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        (e.target as HTMLElement)?.isContentEditable;

      if (e.key === "Escape" && open) {
        close();
        return;
      }

      const metaK =
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k" &&
        !e.altKey &&
        !e.shiftKey;
      const backtick =
        e.key === "`" && !e.metaKey && !e.ctrlKey && !e.altKey && !typing;

      if (metaK || backtick) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };

    window.addEventListener("dev:logo", onLogo);
    window.addEventListener("dev:photo", onPhoto);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("dev:logo", onLogo);
      window.removeEventListener("dev:photo", onPhoto);
      window.removeEventListener("keydown", onKey);
    };
  }, [close, open, toast]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runCommand(input);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Developer console"
          aria-describedby={termId}
          initial={
            prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 8, scale: 0.99 }
          }
          transition={{ type: "spring", stiffness: 420, damping: 36 }}
          className="fixed inset-x-4 bottom-4 z-[75] mx-auto w-auto max-w-xl overflow-hidden rounded-2xl border border-border bg-elevated/95 text-foreground shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:inset-x-auto sm:right-6"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
            <p id={termId} className="font-mono text-[11px] text-muted">
              console · ⌘/Ctrl+K or `
            </p>
            <button
              type="button"
              onClick={close}
              className="font-mono text-[11px] text-muted hover:text-foreground"
            >
              esc
            </button>
          </div>
          <div className="max-h-52 space-y-1 overflow-y-auto px-4 py-3 font-mono text-[12px] leading-relaxed text-muted">
            {lines.map((line, i) => (
              <p
                key={`${i}-${line.slice(0, 24)}`}
                className={
                  line.startsWith("›")
                    ? "text-foreground"
                    : "text-muted"
                }
              >
                {line}
              </p>
            ))}
          </div>
          <form
            onSubmit={onSubmit}
            className="flex items-center gap-2 border-t border-border px-4 py-2.5"
          >
            <span className="font-mono text-xs text-accent">›</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-transparent font-mono text-xs text-foreground outline-none placeholder:text-muted/50"
              placeholder="help"
              autoComplete="off"
              spellCheck={false}
              aria-label="Console command"
            />
          </form>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
