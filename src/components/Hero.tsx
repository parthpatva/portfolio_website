"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillReel } from "@/components/SkillReel";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-index">
      <div className="site-shell">
        <div className="hero-index__meta">
          <p>{portfolio.role}</p>
          <p>{portfolio.location}</p>
        </div>

        <h1 id="hero-heading" className="hero-index__title">
          {portfolio.name}
        </h1>

        <div className="hero-index__intro">
          <p className="hero-index__line">
            I build the systems financial teams run on.
          </p>
          <div className="hero-index__aside">
            <p className="hero-index__lede">{portfolio.headline}</p>
            <div className="hero-index__actions">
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
        </div>

        <SkillReel />
      </div>
    </section>
  );
}
