"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { fadeUp, fadeUpStagger } from "@/lib/motion";
import { smoothScrollTo } from "@/components/SmoothScroll";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const first = portfolio.name.split(" ")[0] ?? portfolio.name;
  const last = portfolio.name.split(" ").slice(1).join(" ");

  const scrollTo = (id: string) => {
    smoothScrollTo(id, Boolean(prefersReducedMotion));
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] overflow-hidden"
    >
      {/* Full-bleed photo plane — desktop */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }
        }
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[48%] origin-center will-change-transform lg:block"
      >
        <Image
          src="/profile.jpg"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-[center_16%]"
          sizes="48vw"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/40 to-transparent"
        />
      </motion.div>

      <div className="site-shell relative z-10 grid min-h-[100svh] content-center gap-10 pt-[calc(var(--nav-h)+2rem)] pb-14 lg:grid-cols-12 lg:items-center lg:gap-8">
        <motion.div
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          style={prefersReducedMotion ? undefined : { y: textY }}
          className="origin-left will-change-transform lg:col-span-6 xl:col-span-5"
        >
          <motion.p variants={fadeUp} className="rail-label">
            {portfolio.role}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display mt-4 text-[clamp(2.75rem,8vw,5.25rem)] font-extrabold leading-[0.95] tracking-tightest text-foreground"
          >
            {first}
            {last ? (
              <>
                <br />
                {last}
              </>
            ) : null}
          </motion.h1>

          <motion.div
            variants={fadeUp}
            aria-hidden
            className="mt-6 h-px w-12 bg-accent"
          />

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-[1.125rem] leading-relaxed text-foreground/90 sm:text-xl"
          >
            Builds the rails financial products run on.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-muted"
          >
            Platforms, workflows, and event-driven systems — {portfolio.location}.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="btn-primary"
            >
              View work
              <ArrowDownRight className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="btn-secondary"
            >
              Get in touch
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </motion.div>
        </motion.div>

        {/* Mobile photo — calm full-bleed band */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.1,
          }}
          className="relative -mx-[var(--shell-pad)] aspect-[4/3] w-[calc(100%+2*var(--shell-pad))] overflow-hidden lg:hidden"
        >
          <Image
            src="/profile.jpg"
            alt={portfolio.name}
            fill
            priority
            unoptimized
            className="object-cover object-[center_18%]"
            sizes="100vw"
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
