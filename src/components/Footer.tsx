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
      <div className="site-shell">
        <div className="geo-row-main grid items-center gap-4">
          <div>
            <BrandWordmark className="text-sm" />
            <p className="geo-meta mt-2">
              © {year ?? ""} {portfolio.name}
            </p>
          </div>
          <button
            type="button"
            onClick={backToTop}
            className="geo-meta inline-flex h-9 items-center gap-2 hover:text-accent sm:justify-self-end"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
