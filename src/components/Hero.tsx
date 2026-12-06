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
import { WireField } from "@/components/WireField";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const wireOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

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
        style={
          prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }
        }
        className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[46%] origin-center will-change-transform lg:block"
      >
        <Image
          src="/profile.jpg"
          alt=""
          fill
          priority
          unoptimized
          className="object-cover object-[center_18%]"
          sizes="46vw"
        />
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background via-background/80 to-transparent"
        />
      </motion.div>

      <motion.div
        aria-hidden
        style={prefersReducedMotion ? undefined : { opacity: wireOpacity }}
        className="pointer-events-none absolute inset-0 z-0 text-accent"
      >
        <WireField className="h-full w-full opacity-80 lg:w-[58%]" />
      </motion.div>

      <div className="site-shell relative z-10 grid min-h-[100svh] items-center gap-8 pt-[calc(var(--nav-h)+1.5rem)] pb-12 lg:grid-cols-12 lg:gap-10">
        <motion.div
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          style={prefersReducedMotion ? undefined : { y: textY }}
          className="origin-left will-change-transform lg:col-span-7"
        >
          <motion.p variants={fadeUp} className="rail-label">
            Clearance · {portfolio.location}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display mt-5 text-[clamp(3.25rem,10vw,6.5rem)] font-extrabold leading-[0.9] tracking-tightest text-foreground"
          >
            {first}
            {last ? (
              <>
                <br />
                <span className="text-foreground/55">{last}</span>
              </>
            ) : null}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-lg leading-snug text-foreground sm:text-xl"
          >
            Builds the rails financial products run on.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-sm text-base leading-relaxed text-muted"
          >
            {portfolio.role} · platforms, workflows, and event-driven systems.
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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.08,
          }}
          className="relative -mx-[var(--shell-pad)] aspect-[5/4] w-[calc(100%+2*var(--shell-pad))] overflow-hidden lg:hidden"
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
        </motion.div>
      </div>
    </section>
  );
}
