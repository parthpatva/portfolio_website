"use client";

import { useEffect, useMemo, useState } from "react";
import {
  formatWeekLabel,
  type RoundupEdition,
} from "@/data/roundups";
import { RoundupBoard } from "@/components/RoundupBoard";
import {
  lockPageScroll,
  unlockPageScroll,
} from "@/components/SmoothScroll";

interface RoundupPageClientProps {
  latest: RoundupEdition | undefined;
  archive: RoundupEdition[];
}

/** Single-viewport roundup — every story on stage, no page scroll. */
export function RoundupPageClient({
  latest,
  archive,
}: RoundupPageClientProps) {
  const editions = useMemo(
    () => (latest ? [latest, ...archive] : archive),
    [latest, archive],
  );
  const [selectedWeek, setSelectedWeek] = useState(
    () => editions[0]?.weekOf ?? "",
  );

  const active =
    editions.find((edition) => edition.weekOf === selectedWeek) ?? editions[0];

  useEffect(() => {
    lockPageScroll();
    document.documentElement.classList.add("roundup-lock");
    return () => {
      unlockPageScroll();
      document.documentElement.classList.remove("roundup-lock");
    };
  }, []);

  if (!active) {
    return (
      <div className="roundup-stage">
        <p className="type-body text-muted">No editions yet. Check back soon.</p>
      </div>
    );
  }

  const multiWeek = editions.length > 1;

  return (
    <div className="roundup-stage">
      <header className="roundup-stage__chrome">
        <div className="roundup-stage__brand">
          <p className="roundup-stage__kicker">Weekly briefing</p>
          <h1 className="roundup-stage__title">Tech roundup</h1>
        </div>

        <div className="roundup-stage__meta">
          <p className="roundup-stage__week">
            {formatWeekLabel(active.weekOf)}
            <span aria-hidden> · </span>
            {active.items.length} sources
          </p>
          {multiWeek ? (
            <div
              className="roundup-stage__weeks"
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
                    className={`roundup-stage__chip${isActive ? " is-active" : ""}`}
                    onClick={() => setSelectedWeek(edition.weekOf)}
                  >
                    {formatWeekLabel(edition.weekOf)}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </header>

      <RoundupBoard items={active.items} weekKey={active.weekOf} />
    </div>
  );
}
