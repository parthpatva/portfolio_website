"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,color-mix(in_oklab,var(--accent)_8%,transparent),transparent_58%)]"
      />

      <div className="site-shell relative grid min-h-[100svh] items-center gap-10 pt-[calc(var(--nav-h)+2rem)] pb-16 lg:grid-cols-12 lg:gap-10">
        <motion.div
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          className="lg:col-span-7"
        >
          <motion.p
            variants={fadeUp}
            className="text-sm font-medium tracking-wide text-accent"
          >
            {portfolio.role}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display mt-4 text-[clamp(3rem,8vw,5.4rem)] font-semibold leading-[0.95] tracking-tightest text-foreground"
          >
            {portfolio.name.split(" ")[0]}
            <br />
            <span className="text-foreground/75">
              {portfolio.name.split(" ").slice(1).join(" ")}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            {portfolio.headline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background hover:opacity-90"
            >
              View work
              <ArrowDownRight className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-border bg-elevated px-5 text-sm font-semibold text-foreground hover:border-foreground/25"
            >
              Get in touch
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-8 text-sm text-muted">
            {portfolio.focusLine}
          </motion.p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[1.35rem] border border-border bg-elevated shadow-[0_16px_48px_-20px_rgba(13,148,136,0.22),0_6px_18px_-10px_rgba(18,24,28,0.1)] lg:ml-auto lg:max-w-none">
            <Image
              src="/profile.jpg"
              alt={portfolio.name}
              fill
              priority
              unoptimized
              className="object-cover object-[center_18%]"
              sizes="(max-width: 1024px) 70vw, 28vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
