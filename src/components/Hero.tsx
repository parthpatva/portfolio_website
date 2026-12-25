"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";
import { HeroSkillOrbit } from "@/components/HeroSkillOrbit";

const socialLinks = portfolio.socials.filter((s) => s.icon !== "email");

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${portfolio.email}`;
    }
  };

  return (
    <section id="hero" aria-labelledby="hero-heading" className="hero-panel">
      <div className="hero-panel__utility">
        <div className="hero-panel__contact">
          <a href={`mailto:${portfolio.email}`} className="hero-panel__email">
            {portfolio.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="pill-chip"
            aria-label={copied ? "Email copied" : "Copy email address"}
          >
            {copied ? <Check className="size-3.5" aria-hidden /> : null}
            {copied ? "Copied" : "Copy"}
          </button>
          <a
            href={portfolio.resumeUrl}
            className="pill-chip"
            target="_blank"
            rel="noopener noreferrer"
          >
            CV
          </a>
        </div>
        <ul className="hero-panel__socials" aria-label="Elsewhere">
          {socialLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <motion.div
        className="hero-panel__body"
        variants={fadeUpStagger}
        initial={prefersReducedMotion ? false : "hidden"}
        animate="show"
      >
        <motion.div variants={fadeUp} className="hero-panel__stage">
          <HeroSkillOrbit />
          <span className="name-sticker" aria-hidden>
            {portfolio.name}
          </span>
        </motion.div>

        <motion.h1
          id="hero-heading"
          variants={fadeUp}
          className="hero-panel__title"
        >
          <span className="sr-only">{portfolio.name}, </span>
          Building <span className="tone-soft">fintech</span> platforms,{" "}
          <span className="tone-soft">trade-finance</span> systems, and{" "}
          <span className="tone-soft">applied</span> AI.
        </motion.h1>

        <motion.p variants={fadeUp} className="hero-panel__role">
          {portfolio.role} · {portfolio.location}
        </motion.p>

        <motion.div variants={fadeUp} className="hero-panel__actions">
          <button
            type="button"
            onClick={() =>
              smoothScrollTo("contact", Boolean(prefersReducedMotion))
            }
            className="btn-primary"
          >
            Let’s talk this week
            <ArrowUpRight className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() =>
              smoothScrollTo("experience", Boolean(prefersReducedMotion))
            }
            className="btn-secondary"
          >
            See what I’ve shipped
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
