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
import { stickerDot } from "@/lib/stickers";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 24]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -16]);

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
      className="relative overflow-hidden"
    >
      <div className="site-shell relative z-10 pt-[calc(var(--nav-h)+1.5rem)] pb-8 sm:pb-10">
        <div className="site-grid items-center">
          <motion.div
            variants={fadeUpStagger}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="show"
            style={prefersReducedMotion ? undefined : { y: textY }}
            className="col-span-12 lg:col-span-6"
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2 text-sm font-medium text-muted"
            >
              <span
                className="size-1.5 rounded-full"
                style={{ background: stickerDot(0) }}
                aria-hidden
              />
              {portfolio.role}
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              className="font-display mt-3 text-[clamp(2.75rem,7vw,4.25rem)] font-semibold leading-[1.02] tracking-tightest text-foreground"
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
              className="mt-4 max-w-md text-lg font-medium leading-snug text-foreground sm:text-xl"
            >
              Builds the rails financial products run on.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-md text-base leading-relaxed text-muted"
            >
              Platforms, workflows, and event-driven systems —{" "}
              {portfolio.location}.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-6 flex flex-wrap items-center gap-3"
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
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.05,
            }}
            style={prefersReducedMotion ? undefined : { y: imageY }}
            className="col-span-12 lg:col-span-6"
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-soft-md border border-border bg-elevated lg:ml-auto lg:mr-0 lg:max-w-md">
              <Image
                src="/profile.jpg"
                alt={portfolio.name}
                fill
                priority
                unoptimized
                className="object-cover object-[center_18%]"
                sizes="(max-width: 1024px) 80vw, 28rem"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
