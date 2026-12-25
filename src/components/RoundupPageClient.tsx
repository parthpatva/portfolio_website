"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { calmTween } from "@/lib/motion";
import {
  formatWeekLabel,
  formatWeekShort,
  type RoundupEdition,
} from "@/data/roundups";
import { RoundupBoard } from "@/components/RoundupBoard";

interface RoundupPageClientProps {
  latest: RoundupEdition | undefined;
  archive: RoundupEdition[];
}

/**
 * Scalable week timeline + research wall for the active edition.
 * Publish: prepend in data/roundups.ts; chips/URL ?week= grow with the archive.
 */
export function RoundupPageClient({
  latest,
  archive,
}: RoundupPageClientProps) {
  const editions = useMemo(
    () => (latest ? [latest, ...archive] : archive),
    [latest, archive],
  );
  const prefersReducedMotion = useReducedMotion();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const weekParam = searchParams.get("week");

  const initialWeek =
    (weekParam &&
      editions.find((edition) => edition.weekOf === weekParam)?.weekOf) ||
    editions[0]?.weekOf ||
    "";

  const [selectedWeek, setSelectedWeek] = useState(initialWeek);

  useEffect(() => {
    if (
      weekParam &&
      editions.some((edition) => edition.weekOf === weekParam) &&
      weekParam !== selectedWeek
    ) {
      setSelectedWeek(weekParam);
    }
  }, [weekParam, editions, selectedWeek]);

  const active =
    editions.find((edition) => edition.weekOf === selectedWeek) ?? editions[0];

  const selectWeek = (weekOf: string) => {
    setSelectedWeek(weekOf);
    const params = new URLSearchParams(searchParams.toString());
    if (weekOf === editions[0]?.weekOf) {
      params.delete("week");
    } else {
      params.set("week", weekOf);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  if (!active) {
    return (
      <div className="roundup-shell">
        <p className="type-body text-muted">No editions yet. Check back soon.</p>
      </div>
    );
  }

  return (
    <div className="roundup-shell">
      <header className="roundup-hero">
        <div className="roundup-hero__copy">
          <p className="roundup-hero__kicker">Weekly research wall</p>
          <h1 className="roundup-hero__title">Tech roundup</h1>
          <p className="roundup-hero__lede">
            Stories grouped by theme — scan the glance strip, open a rail, expand
            Why when you want the note. New weeks stack on the timeline.
          </p>
        </div>
        <div className="roundup-hero__stat">
          <p className="roundup-hero__date">{formatWeekLabel(active.weekOf)}</p>
          <p className="roundup-hero__count">
            {active.items.length} sources this week
          </p>
        </div>
      </header>

      {editions.length > 0 ? (
        <div className="roundup-timeline" aria-label="Edition timeline">
          <p className="roundup-timeline__label">Weeks</p>
          <div className="roundup-timeline__track" role="tablist">
            {editions.map((edition, index) => {
              const isActive = edition.weekOf === active.weekOf;
              return (
                <button
                  key={edition.weekOf}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`roundup-timeline__tick${isActive ? " is-active" : ""}`}
                  onClick={() => selectWeek(edition.weekOf)}
                >
                  <span className="roundup-timeline__mark" aria-hidden />
                  <span className="roundup-timeline__week">
                    {formatWeekShort(edition.weekOf)}
                  </span>
                  <span className="roundup-timeline__n">
                    {edition.items.length}
                    {index === 0 ? " · latest" : ""}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.weekOf}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={calmTween(0.2)}
        >
          <RoundupBoard
            items={active.items}
            weekKey={active.weekOf}
            intro={active.intro}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
