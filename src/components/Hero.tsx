"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillOrbit } from "@/components/SkillOrbit";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-void">
      <div className="hero-void__stage">
        <div className="hero-void__copy">
          <p className="hero-void__kicker">
            <span className="hero-void__index">01</span>
            <span>{portfolio.name}</span>
            {portfolio.role} · {portfolio.location}
          </p>
          <h1 id="hero-heading" className="hero-void__title">
            <span>I build the systems</span>
            <span className="hero-void__hit">financial teams</span>
            <span>run on.</span>
          </h1>
          <p className="hero-void__lede">{portfolio.headline}</p>
          <div className="hero-void__actions">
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
          <dl className="hero-void__specs">
            <div>
              <dt>Base</dt>
              <dd>Veefin</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>FinTech platforms</dd>
            </div>
            <div>
              <dt>Edge</dt>
              <dd>AI / ML</dd>
            </div>
          </dl>
        </div>

        <SkillOrbit still={Boolean(prefersReducedMotion)}>
          <figure className="hero-void__portrait">
            <Image
              src="/profile.jpg"
              alt={`${portfolio.name}, software engineer in Mumbai`}
              fill
              loading="eager"
              fetchPriority="high"
              className="hero-void__photo"
              sizes="(max-width: 900px) 9rem, 12rem"
            />
          </figure>
        </SkillOrbit>
      </div>
    </section>
  );
}
