"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { SkillReel } from "@/components/SkillReel";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-frame">
      <Image
        src="/profile.jpg"
        alt={`${portfolio.name}, software engineer in Mumbai`}
        fill
        loading="eager"
        fetchPriority="high"
        className="hero-frame__photo"
        sizes="100vw"
      />
      <div className="hero-frame__shade" aria-hidden />

      <div className="hero-frame__copy">
        <p className="hero-frame__kicker">
          {portfolio.role} · {portfolio.location}
        </p>
        <h1 id="hero-heading" className="hero-frame__title">
          <span>I build the systems</span>
          <span>financial teams</span>
          <span>run on.</span>
        </h1>
        <p className="hero-frame__lede">{portfolio.headline}</p>
        <div className="hero-frame__actions">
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
    </section>
  );
}
