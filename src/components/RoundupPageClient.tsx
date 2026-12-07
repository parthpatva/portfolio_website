"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  formatWeekLabel,
  type RoundupEdition,
} from "@/data/roundups";
import { RoundupStories } from "@/components/RoundupStories";
import { calmTween } from "@/lib/motion";

interface RoundupPageClientProps {
  latest: RoundupEdition | undefined;
  archive: RoundupEdition[];
}

/** Week chips + one dense list — no orphan sidebar, scales with archive. */
export function RoundupPageClient({
  latest,
  archive,
}: RoundupPageClientProps) {
  const prefersReducedMotion = useReducedMotion();
  const editions = useMemo(
    () => (latest ? [latest, ...archive] : archive),
    [latest, archive],
  );
  const [selectedWeek, setSelectedWeek] = useState(
    () => editions[0]?.weekOf ?? "",
  );

  const active =
    editions.find((edition) => edition.weekOf === selectedWeek) ?? editions[0];

  if (!active) {
    return (
      <section className="site-section site-section--dense">
        <div className="site-shell">
          <p className="text-muted">No editions yet. Check back soon.</p>
        </div>
      </section>
    );
  }

  const multiWeek = editions.length > 1;

  return (
    <section
      aria-labelledby="latest-roundup-heading"
      className="site-section site-section--dense border-b border-border"
    >
      <div className="site-shell">
        <div className="roundup-toolbar">
          {multiWeek ? (
            <div
              className="roundup-weeks-scroll"
              role="tablist"
              aria-label="Editions"
            >
              {editions.map((edition) => {
                const isActive = edition.weekOf === active.weekOf;
                return (
                  <button
                    key={edition.weekOf}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`roundup-week-chip${isActive ? " is-active" : ""}`}
                    onClick={() => setSelectedWeek(edition.weekOf)}
                  >
                    {formatWeekLabel(edition.weekOf)}
                    <span className="roundup-week-chip__count">
                      {edition.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <header className="roundup-active-head">
            <div className="min-w-0">
              <p className="type-meta tracking-wide">
                {formatWeekLabel(active.weekOf)}
                <span aria-hidden> · </span>
                {active.items.length} sources
              </p>
              <h2
                id="latest-roundup-heading"
                className="type-card mt-0.5 text-foreground"
              >
                {active.title}
              </h2>
            </div>
            <p className="type-body-sm max-w-2xl text-muted">{active.intro}</p>
          </header>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.weekOf}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={calmTween(0.2)}
            className="mt-4"
          >
            <RoundupStories items={active.items} dense />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
