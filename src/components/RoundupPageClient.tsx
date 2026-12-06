"use client";

import { motion, useReducedMotion } from "framer-motion";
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

export function RoundupPageClient({
  latest,
  archive,
}: RoundupPageClientProps) {
  const prefersReducedMotion = useReducedMotion();

  if (!latest) {
    return (
      <section className="site-section">
        <div className="site-shell max-w-3xl">
          <p className="text-muted">No editions yet. Check back soon.</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section
        aria-labelledby="latest-roundup-heading"
        className="site-section border-b border-border"
      >
        <div className="site-shell max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={calmTween(0.35)}
            className="mb-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              {formatWeekLabel(latest.weekOf)} · {latest.items.length} sources
            </p>
            <h2
              id="latest-roundup-heading"
              className="font-display mt-2 text-[clamp(1.4rem,3vw,1.85rem)] font-bold tracking-tight text-foreground"
            >
              {latest.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
              {latest.intro}
            </p>
          </motion.div>

          <RoundupStories items={latest.items} />
        </div>
      </section>

      {archive.length > 0 ? (
        <section
          aria-labelledby="archive-heading"
          className="site-section"
        >
          <div className="site-shell max-w-3xl">
            <h2
              id="archive-heading"
              className="font-display text-lg font-bold tracking-tight text-foreground"
            >
              Earlier weeks
            </h2>
            <div className="mt-8 space-y-16">
              {archive.map((edition) => (
                <article key={edition.weekOf}>
                  <header className="mb-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      {formatWeekLabel(edition.weekOf)} ·{" "}
                      {edition.items.length} sources
                    </p>
                    <h3 className="font-display mt-1 text-lg font-bold tracking-tight text-foreground">
                      {edition.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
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
        <section className="border-b border-border py-10">
          <div className="site-shell max-w-3xl">
            <p className="text-sm text-muted">
              Previous editions will collect here as new weeks go live.
            </p>
          </div>
        </section>
      )}
    </>
  );
}
