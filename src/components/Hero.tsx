"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowDownRight, MapPin, Sparkles } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { HeroSkillOrbit } from "@/components/HeroSkillOrbit";

const ROTATING = ["FinTech platforms", "event-driven systems", "trade workflows", "AI-backed products"] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const first = portfolio.name.split(" ")[0] ?? portfolio.name;
  const last = portfolio.name.split(" ").slice(1).join(" ");

  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setWordIndex((i) => (i + 1) % ROTATING.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="hero-landing relative overflow-x-clip"
    >
      <div className="hero-landing__glow hero-landing__glow--a" aria-hidden />
      <div className="hero-landing__glow hero-landing__glow--b" aria-hidden />
      <div className="hero-landing__glow hero-landing__glow--c" aria-hidden />
      <p className="hero-landing__watermark" aria-hidden>
        ENGINEER
      </p>

      <div className="site-shell relative z-10 flex h-full flex-col">
        <div className="hero-stage">
          <motion.div
            variants={fadeUpStagger}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="show"
            style={prefersReducedMotion ? undefined : { y: textY, opacity: fadeOut }}
            className="hero-stage__copy"
          >
            <motion.div variants={fadeUp} className="hero-status">
              <span className="hero-status__pulse" aria-hidden />
              Open to sharp product work
              <span className="hero-status__sep" aria-hidden />
              <MapPin className="size-3.5" aria-hidden />
              {portfolio.location}
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-[length:var(--text-sm)] font-semibold tracking-wide text-muted"
            >
              {portfolio.role}
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              className="font-display mt-2 text-[length:var(--text-hero)] font-bold leading-[0.94] tracking-tightest text-foreground"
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
              className="mt-4 max-w-[24rem] text-[length:var(--text-xl)] font-medium leading-snug text-foreground"
            >
              Builds the rails{" "}
              <span className="hero-rotate">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={ROTATING[wordIndex]}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, y: 8, filter: "blur(4px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: -8, filter: "blur(4px)" }
                    }
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="hero-rotate__word"
                  >
                    {ROTATING[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>{" "}
              run on.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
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
              <button
                type="button"
                onClick={() =>
                  smoothScrollTo("contact", Boolean(prefersReducedMotion))
                }
                className="btn-secondary"
              >
                Get in touch
              </button>
            </motion.div>

            <motion.ul variants={fadeUp} className="hero-metrics">
              <li>
                <Sparkles className="size-3.5" aria-hidden />
                Spring · Angular · Flutter
              </li>
              <li>Kafka · AI/ML</li>
              <li>Veefin · OneThrive</li>
            </motion.ul>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.06,
            }}
            style={prefersReducedMotion ? undefined : { y: visualY }}
            className="hero-stage__visual"
          >
            <HeroSkillOrbit />
          </motion.div>
        </div>

        <motion.button
          type="button"
          className="hero-scroll"
          style={prefersReducedMotion ? undefined : { opacity: fadeOut }}
          onClick={() => smoothScrollTo("about", Boolean(prefersReducedMotion))}
          aria-label="Scroll to about"
        >
          <span>Scroll</span>
          <ArrowDown className="size-3.5" aria-hidden />
        </motion.button>
      </div>
    </section>
  );
}
