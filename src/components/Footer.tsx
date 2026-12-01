"use client";

import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { MagneticButton } from "@/components/MagneticButton";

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
          <p className="font-display text-sm font-semibold tracking-tight text-foreground">
            {portfolio.name}
          </p>
          <p className="mt-1 text-sm text-muted">
            © {year} · Trade Finance · FinTech · AI
          </p>
        </div>
        <MagneticButton
          onClick={backToTop}
          className="glass-panel inline-flex h-11 items-center justify-center gap-2 self-start rounded-full px-5 text-sm text-muted hover:text-foreground sm:self-auto"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden />
        </MagneticButton>
      </div>
    </footer>
  );
}
