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
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted">
            © {year} {portfolio.name}. All rights reserved.
          </p>
          <p className="mt-1 font-mono text-xs text-muted/80">
            Built with Next.js, Tailwind CSS, and Framer Motion.
          </p>
        </div>
        <button
          type="button"
          onClick={backToTop}
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-border bg-elevated px-4 text-sm text-muted transition hover:text-foreground sm:self-auto"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden />
        </button>
      </div>
    </footer>
  );
}
