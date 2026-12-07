"use client";

import {
  formatWeekLabel,
  type RoundupEdition,
} from "@/data/roundups";
import { RoundupStories } from "@/components/RoundupStories";

interface RoundupPageClientProps {
  latest: RoundupEdition | undefined;
  archive: RoundupEdition[];
}

export function RoundupPageClient({
  latest,
  archive,
}: RoundupPageClientProps) {
  if (!latest) {
    return (
      <section className="site-section site-section--dense">
        <div className="site-shell">
          <p className="text-muted">No editions yet. Check back soon.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        aria-labelledby="latest-roundup-heading"
        className="site-section site-section--dense border-b border-border"
      >
        <div className="site-shell">
          <h2 id="latest-roundup-heading" className="sr-only">
            {latest.title}
          </h2>
          <RoundupStories items={latest.items} />
        </div>
      </section>

      {archive.length > 0 ? (
        <section
          aria-labelledby="archive-heading"
          className="site-section site-section--dense"
        >
          <div className="site-shell">
            <h2 id="archive-heading" className="type-card text-foreground">
              Earlier weeks
            </h2>
            <div className="mt-3 space-y-6">
              {archive.map((edition) => (
                <article key={edition.weekOf}>
                  <header className="mb-3 flex flex-wrap items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="type-meta tracking-wide">
                        {formatWeekLabel(edition.weekOf)} ·{" "}
                        {edition.items.length} sources
                      </p>
                      <h3 className="type-card mt-0.5 text-foreground">
                        {edition.title}
                      </h3>
                    </div>
                    <p className="type-body-sm max-w-md text-muted">
                      {edition.intro}
                    </p>
                  </header>
                  <RoundupStories items={edition.items} compact />
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="border-b border-border py-5">
          <div className="site-shell">
            <p className="type-body-sm text-muted">
              Previous editions will collect here as new weeks go live.
            </p>
          </div>
        </section>
      )}
    </>
  );
}
