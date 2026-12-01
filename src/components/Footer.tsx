"use client";

import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

export function Footer({ year }: { year: number }) {
  const prefersReducedMotion = useReducedMotion();

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="border-t border-border py-10">
      <div className="site-shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted">
            © {year} {portfolio.name}
          </p>
          <p className="mt-1 font-mono text-xs text-muted/80">
            Trade Finance · FinTech · AI
          </p>
        </div>
        <button
          type="button"
          onClick={backToTop}
          className="inline-flex h-10 items-center justify-center gap-2 self-start border border-border bg-elevated/60 px-4 text-sm text-muted transition hover:text-foreground sm:self-auto"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden />
        </button>
      </div>
    </footer>
  );
}
