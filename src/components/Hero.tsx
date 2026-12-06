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

  const textY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -28]);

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
      <motion.div
        style={prefersReducedMotion ? undefined : { y: imageY }}
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[46%] lg:block"
      >
        <div className="absolute inset-y-8 right-0 w-full overflow-hidden rounded-soft-md">
          <Image
            src="/profile.jpg"
            alt=""
            fill
            priority
            unoptimized
            className="object-cover object-[center_16%]"
            sizes="46vw"
          />
        </div>
      </motion.div>

      <div className="site-shell relative z-10 grid min-h-[100svh] content-center gap-12 pt-[calc(var(--nav-h)+2.5rem)] pb-16 lg:grid-cols-12 lg:items-center">
        <motion.div
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          style={prefersReducedMotion ? undefined : { y: textY }}
          className="lg:col-span-6 xl:col-span-5"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold text-accent">
            {portfolio.role}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display mt-4 text-[clamp(3rem,8vw,5rem)] font-semibold leading-[1.05] tracking-tightest text-foreground"
          >
            {first}
            {last ? (
              <>
                <br />
                {last}
              </>
            ) : null}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-xl leading-snug text-foreground sm:text-2xl"
          >
            Builds the rails financial products run on.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg"
          >
            Platforms, workflows, and event-driven systems — {portfolio.location}.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-3"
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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-soft-md lg:hidden"
        >
          <Image
            src="/profile.jpg"
            alt={portfolio.name}
            fill
            priority
            unoptimized
            className="object-cover object-[center_18%]"
            sizes="80vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
