"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  formatWeekLabel,
  type RoundupEdition,
} from "@/data/roundups";
import { RoundupStories } from "@/components/RoundupStories";
import { appleTween } from "@/lib/motion";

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
        <div className="site-shell max-w-4xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={appleTween(0.4)}
            className="mb-10 max-w-2xl"
          >
            <p className="text-sm font-medium text-accent">
              {formatWeekLabel(latest.weekOf)}
            </p>
            <h2
              id="latest-roundup-heading"
              className="font-display mt-2 text-[clamp(1.5rem,3.2vw,2.15rem)] font-semibold tracking-tight text-foreground"
            >
              {latest.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {latest.intro}
            </p>
          </motion.div>

          <RoundupStories items={latest.items} featured />
        </div>
      </section>

      {archive.length > 0 ? (
        <section
          aria-labelledby="archive-heading"
          className="site-section"
        >
          <div className="site-shell max-w-4xl">
            <h2
              id="archive-heading"
              className="font-display text-xl font-semibold tracking-tight text-foreground"
            >
              Earlier weeks
            </h2>
            <div className="mt-10 space-y-14">
              {archive.map((edition, index) => (
                <motion.article
                  key={edition.weekOf}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 12 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-32px" }}
                  transition={{
                    ...appleTween(0.4),
                    delay: prefersReducedMotion ? 0 : index * 0.04,
                  }}
                >
                  <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-border pb-4">
                    <p className="text-sm font-medium text-accent">
                      {formatWeekLabel(edition.weekOf)}
                    </p>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                      {edition.title}
                    </h3>
                  </div>
                  <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted">
                    {edition.intro}
                  </p>
                  <RoundupStories items={edition.items} compact />
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className="border-b border-border py-12">
          <div className="site-shell max-w-4xl">
            <p className="text-sm text-muted">
              Archive starts here — new editions land every week.
            </p>
          </div>
        </section>
      )}
    </>
  );
}
