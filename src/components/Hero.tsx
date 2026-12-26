"use client";

import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillReel } from "@/components/SkillReel";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-mumbai">
      <div className="site-shell hero-mumbai__frame">
        <div className="hero-mumbai__meta">
          <p className="hero-mumbai__kicker">
            {portfolio.role} · {portfolio.location}
          </p>
          <p className="hero-mumbai__coord">19.0760° N · 72.8777° E</p>
        </div>

        <h1 id="hero-heading" className="hero-mumbai__title">
          {portfolio.name}
        </h1>
        <p className="hero-mumbai__line">
          I build the systems financial teams run on.
        </p>

        <div className="hero-mumbai__actions">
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

        <SkillReel still={Boolean(prefersReducedMotion)} />
      </div>

      <div className="hero-mumbai__sea" aria-hidden>
        <p className="hero-mumbai__sea-label">Arabian Sea · Marine Drive</p>
        <svg
          className="hero-mumbai__curve"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <path d="M-20 150 C 260 150, 430 78, 760 86 C 1060 93, 1200 148, 1460 136" />
          <path d="M-20 168 C 260 168, 430 96, 760 104 C 1060 111, 1200 166, 1460 154" />
        </svg>
      </div>
    </section>
  );
}
