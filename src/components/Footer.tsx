"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { BrandWordmark } from "@/components/BrandMark";

const subscribeNoop = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = (): number | null => null;

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const year = useSyncExternalStore(
    subscribeNoop,
    getClientYear,
    getServerYear,
  );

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
          <BrandWordmark className="text-sm" />
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            © {year ?? ""} {portfolio.name}
          </p>
        </div>
        <button
          type="button"
          onClick={backToTop}
          className="inline-flex h-9 items-center justify-center gap-2 self-start font-mono text-[11px] uppercase tracking-[0.12em] text-muted hover:text-accent sm:self-auto"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden />
        </button>
      </div>
    </footer>
  );
}
