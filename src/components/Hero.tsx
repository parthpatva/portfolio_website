"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillStars, VoidStars } from "@/components/SkillVoid";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-void">
      <VoidStars still={Boolean(prefersReducedMotion)} />
      <div className="hero-void__stage">
        <motion.div
          className="hero-void__copy"
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
        >
          <motion.p variants={fadeUp} className="hero-void__kicker">
            <span>{portfolio.name}</span>
            {portfolio.role} · {portfolio.location}
          </motion.p>
          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="hero-void__title"
          >
            I build the systems{" "}
            <span className="hero-void__hit">financial teams</span> run on.
          </motion.h1>
          <motion.p variants={fadeUp} className="hero-void__lede">
            {portfolio.headline}
          </motion.p>
          <motion.div variants={fadeUp} className="hero-void__actions">
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("contact", Boolean(prefersReducedMotion))
              }
              className="btn-primary"
            >
              Let’s talk
              <ArrowUpRight className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() =>
                smoothScrollTo("projects", Boolean(prefersReducedMotion))
              }
              className="btn-secondary"
            >
              See the work
            </button>
          </motion.div>
        </motion.div>

        <motion.figure
          className="hero-void__portrait"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/profile.jpg"
            alt={`${portfolio.name}, software engineer in Mumbai`}
            fill
            loading="eager"
            fetchPriority="high"
            className="hero-void__photo"
            sizes="(max-width: 900px) 12rem, 16rem"
          />
        </motion.figure>
      </div>

      <SkillStars />
    </section>
  );
}
