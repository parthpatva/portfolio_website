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
            {portfolio.siteName}
          </p>
          <p className="mt-1 text-sm text-muted">
            © {year} {portfolio.name}
            <span className="mx-2 text-border">·</span>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("vibe:logo"))}
              className="text-muted transition hover:text-accent"
              title="curiosity is a skill"
            >
              built with vibes
            </button>
          </p>
          <p className="mt-2 font-mono text-[10px] text-muted/50">
            tip: press ` or click ~/
          </p>
        </div>
        <MagneticButton
          onClick={backToTop}
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-full border border-border px-4 text-sm text-muted hover:text-foreground sm:self-auto"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden />
        </MagneticButton>
      </div>
    </footer>
  );
}
