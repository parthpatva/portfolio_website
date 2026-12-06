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

  const textY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.55, 1], [1, 0.55, 0]);

  const imageY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imageOpacity = useTransform(
    scrollYProgress,
    [0, 0.7, 1],
    [1, 0.85, 0.35],
  );
  const photoScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.22]);

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 160]);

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
      {!prefersReducedMotion ? (
        <motion.div
          aria-hidden
          style={{ y: bgY }}
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -left-[12%] top-[18%] h-[28rem] w-[28rem] rounded-full bg-accent/[0.07] blur-[100px]" />
          <div className="absolute -right-[8%] top-[-6%] h-[24rem] w-[24rem] rounded-full bg-accent-2/[0.12] blur-[90px]" />
        </motion.div>
      ) : null}

      <div className="site-shell relative grid min-h-[100svh] items-center gap-10 pt-[calc(var(--nav-h)+2rem)] pb-16 lg:grid-cols-12 lg:gap-12">
        <motion.div
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          style={
            prefersReducedMotion
              ? undefined
              : { y: textY, scale: textScale, opacity: textOpacity }
          }
          className="origin-left will-change-transform lg:col-span-7"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-semibold uppercase tracking-[0.14em] text-accent"
          >
            {portfolio.role}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display mt-5 text-[clamp(3.25rem,9vw,5.75rem)] font-extrabold leading-[0.95] tracking-tightest text-foreground"
          >
            {portfolio.name.split(" ")[0]}
            <br />
            <span className="text-foreground/70">
              {portfolio.name.split(" ").slice(1).join(" ")}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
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

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
          style={
            prefersReducedMotion
              ? undefined
              : { y: imageY, scale: imageScale, opacity: imageOpacity }
          }
          className="relative origin-center will-change-transform lg:col-span-5"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-soft-md border border-border bg-elevated lg:ml-auto lg:max-w-none">
            <motion.div
              className="absolute inset-0"
              style={prefersReducedMotion ? undefined : { scale: photoScale }}
            >
              <Image
                src="/profile.jpg"
                alt={portfolio.name}
                fill
                priority
                unoptimized
                className="object-cover object-[center_18%]"
                sizes="(max-width: 1024px) 70vw, 28vw"
              />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
