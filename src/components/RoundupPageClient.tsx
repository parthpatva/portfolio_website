"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  formatWeekLabel,
  formatWeekShort,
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

/**
 * One edition per screen. New weeks: prepend in data/roundups.ts.
 * Archive chips + ?week= scale as the year grows.
 */
export function RoundupPageClient({
  latest,
  archive,
}: RoundupPageClientProps) {
  const editions = useMemo(
    () => (latest ? [latest, ...archive] : archive),
    [latest, archive],
  );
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

  useEffect(() => {
    lockPageScroll();
    document.documentElement.classList.add("roundup-lock");
    return () => {
      unlockPageScroll();
      document.documentElement.classList.remove("roundup-lock");
    };
  }, []);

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
      <div className="roundup-stage">
        <p className="type-body text-muted">No editions yet. Check back soon.</p>
      </div>
    );
  }

  const multiWeek = editions.length > 1;

  return (
    <div className="roundup-stage">
      <header className="roundup-mast">
        <div className="roundup-mast__brand">
          <p className="roundup-mast__kicker">Weekly briefing</p>
          <h1 className="roundup-mast__title">Tech roundup</h1>
        </div>
        <div className="roundup-mast__rule" aria-hidden />
        <div className="roundup-mast__meta">
          <p className="roundup-mast__date">{formatWeekLabel(active.weekOf)}</p>
          <p className="roundup-mast__count">
            {active.items.length} sources · curated
          </p>
        </div>
      </header>

      {multiWeek ? (
        <div
          className="roundup-stage__weeks"
          role="tablist"
          aria-label="Past editions"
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
                onClick={() => selectWeek(edition.weekOf)}
              >
                {formatWeekShort(edition.weekOf)}
                <span className="roundup-stage__chip-count">
                  {edition.items.length}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      <RoundupBoard items={active.items} weekKey={active.weekOf} />
    </div>
  );
}
