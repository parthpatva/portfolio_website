"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { MagneticButton } from "@/components/MagneticButton";

const subscribeNoop = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = (): number | null => null;

export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  // Read on the client at visit time — never hard-coded, never stale,
  // and no server/client markup mismatch (server renders no year).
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
          <p className="font-display text-sm font-semibold tracking-tight text-foreground">
            {portfolio.siteName}
          </p>
          <p className="mt-1 text-sm text-muted">
            © {year ?? ""} {portfolio.name}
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
