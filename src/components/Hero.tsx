"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { stickerDot } from "@/lib/stickers";
import { HeroSkillOrbit } from "@/components/HeroSkillOrbit";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 12]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -8]);

  const first = portfolio.name.split(" ")[0] ?? portfolio.name;
  const last = portfolio.name.split(" ").slice(1).join(" ");

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip"
    >
      <div className="site-shell relative z-10 pt-[calc(var(--nav-h)+var(--space-4))] pb-[var(--space-5)] sm:pb-[var(--space-6)]">
        <div className="hero-layout">
          <motion.div
            variants={fadeUpStagger}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="show"
            style={prefersReducedMotion ? undefined : { y: textY }}
            className="hero-layout__copy"
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2 text-[length:var(--text-sm)] font-medium text-muted"
            >
              <span
                className="size-1.5 rounded-full"
                style={{ background: stickerDot(0) }}
                aria-hidden
              />
              {portfolio.role}
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              className="font-display mt-2.5 text-[length:var(--text-hero)] font-semibold leading-[1.02] tracking-tightest text-foreground"
            >
              {first}
              {last ? (
                <>
                  <br />
                  {last}
                </>
              ) : null}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-[22rem] text-[length:var(--text-lg)] font-medium leading-snug text-foreground sm:text-[length:var(--text-xl)]"
            >
              Builds the rails financial products run on.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-5">
              <button
                type="button"
                onClick={() =>
                  smoothScrollTo("projects", Boolean(prefersReducedMotion))
                }
                className="btn-primary"
              >
                View work
                <ArrowDownRight className="size-4" aria-hidden />
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.32,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.05,
            }}
            style={prefersReducedMotion ? undefined : { y: visualY }}
            className="hero-layout__visual"
          >
            <HeroSkillOrbit />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
