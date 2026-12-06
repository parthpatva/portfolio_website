"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { calmTween } from "@/lib/motion";
import { stickerWash } from "@/lib/stickers";

export function Certificates() {
  const prefersReducedMotion = useReducedMotion();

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

        <ul className="grid gap-3 sm:grid-cols-2">
          {portfolio.certifications.map((item, index) => (
            <motion.li
              key={item}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                ...calmTween(0.35),
                delay: prefersReducedMotion ? 0 : index * 0.02,
              }}
              className="rounded-soft-lg px-5 py-4 text-base font-medium leading-snug text-foreground sm:text-[1.05rem]"
              style={{ background: stickerWash(index) }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
