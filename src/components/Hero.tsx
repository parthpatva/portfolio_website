"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillReel } from "@/components/SkillReel";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-pace">
      <div className="hero-pace__stage">
        <div className="hero-pace__copy">
          <p className="hero-pace__kicker">
            {portfolio.role} · {portfolio.location}
          </p>
          <h1 id="hero-heading" className="hero-pace__title">
            {portfolio.name}
          </h1>
          <p className="hero-pace__line">
            I build the systems financial teams run on.
          </p>
          <p className="hero-pace__lede">{portfolio.headline}</p>
          <div className="hero-pace__actions">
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
          </div>
        </div>

        <SkillReel still={Boolean(prefersReducedMotion)} />
      </div>
    </section>
  );
}
