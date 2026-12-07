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

/** One week at a time — scales to a year of editions without endless scroll. */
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

  return (
    <section
      aria-labelledby="latest-roundup-heading"
      className="site-section site-section--dense border-b border-border"
    >
      <div className="site-shell">
        <div className="roundup-layout">
          <aside className="roundup-weeks" aria-label="Editions">
            <p className="roundup-weeks__label">Editions</p>
            <ul className="roundup-weeks__list">
              {editions.map((edition) => {
                const isActive = edition.weekOf === active.weekOf;
                return (
                  <li key={edition.weekOf}>
                    <button
                      type="button"
                      className={`roundup-week${isActive ? " is-active" : ""}`}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => setSelectedWeek(edition.weekOf)}
                    >
                      <span className="roundup-week__date">
                        {formatWeekLabel(edition.weekOf)}
                      </span>
                      <span className="roundup-week__meta">
                        {edition.items.length} sources
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="roundup-weeks__hint">
              Pick a week — only one edition loads at a time.
            </p>
          </aside>

          <div className="roundup-week-panel">
            <header className="roundup-week-panel__head">
              <div className="min-w-0">
                <p className="type-meta tracking-wide">
                  {formatWeekLabel(active.weekOf)} · {active.items.length}{" "}
                  sources
                </p>
                <h2
                  id="latest-roundup-heading"
                  className="type-feature mt-0.5 text-foreground"
                >
                  {active.title}
                </h2>
              </div>
              <p className="type-body-sm max-w-xl text-muted">{active.intro}</p>
            </header>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.weekOf}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? undefined : { opacity: 0, y: -6 }
                }
                transition={calmTween(0.24)}
              >
                <RoundupStories items={active.items} dense />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
