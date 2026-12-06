"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween, instantTween } from "@/lib/motion";
import { stickerWash } from "@/lib/stickers";

const PREVIEW_COUNT = 6;

export function Certificates() {
  const prefersReducedMotion = useReducedMotion();
  const [showAll, setShowAll] = useState(false);
  const items = showAll
    ? portfolio.certifications
    : portfolio.certifications.slice(0, PREVIEW_COUNT);
  const hidden = portfolio.certifications.length - PREVIEW_COUNT;

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="site-section"
    >
      <div className="site-shell">
        <SectionHeading
          eyebrow="Credentials"
          title="Certificates"
          description="Courses and programs I’ve completed."
          headingId="certificates-heading"
          tone={4}
        />

        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {items.map((item, index) => (
              <motion.li
                key={item}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                transition={
                  prefersReducedMotion
                    ? instantTween
                    : {
                        ...calmTween(0.18),
                        delay: prefersReducedMotion ? 0 : index * 0.01,
                      }
                }
                className="rounded-soft-md px-4 py-3 text-[length:var(--text-sm)] font-medium leading-snug text-foreground sm:text-[0.95rem]"
                style={{ background: stickerWash(index) }}
              >
                {item}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {hidden > 0 ? (
          <button
            type="button"
            className="link-quiet mt-4"
            onClick={() => setShowAll((v) => !v)}
          >
            {showAll ? "Show fewer" : `Show ${hidden} more`}
          </button>
        ) : null}
      </div>
    </section>
  );
}
