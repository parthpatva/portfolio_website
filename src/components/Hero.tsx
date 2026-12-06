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

  const textY = useTransform(scrollYProgress, [0, 1], [0, 16]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -10]);

  const first = portfolio.name.split(" ")[0] ?? portfolio.name;
  const last = portfolio.name.split(" ").slice(1).join(" ");

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip"
    >
      <div className="site-shell relative z-10 pt-[calc(var(--nav-h)+var(--space-5))] pb-[var(--space-6)] sm:pb-[var(--space-7)]">
        <div className="site-grid items-center gap-y-8 lg:gap-y-0">
          <motion.div
            variants={fadeUpStagger}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="show"
            style={prefersReducedMotion ? undefined : { y: textY }}
            className="col-span-12 flex flex-col justify-center lg:col-span-5"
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
              className="font-display mt-3 text-[length:var(--text-hero)] font-semibold leading-[1.02] tracking-tightest text-foreground"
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
              className="mt-4 max-w-[22rem] text-[length:var(--text-xl)] font-medium leading-snug text-foreground"
            >
              Builds the rails financial products run on.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-6">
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
            className="col-span-12 flex justify-center lg:col-span-7 lg:justify-end"
          >
            <HeroSkillOrbit />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
