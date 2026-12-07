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
    <footer className="site-footer border-t border-border">
      <div className="site-shell flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <BrandWordmark />
          <p className="type-body-sm mt-1 text-muted">
            © {year ?? ""} {portfolio.name}
          </p>
        </div>
        <button
          type="button"
          onClick={backToTop}
          className="type-body-sm inline-flex h-9 items-center gap-2 text-muted hover:text-accent"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden />
        </button>
      </div>
    </footer>
  );
}
