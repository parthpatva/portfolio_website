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
import { stickerDot, stickerWash } from "@/lib/stickers";

const floatingStickers = [
  { label: "FinTech", tone: 0, x: "-6%", y: "14%", rotate: -6 },
  { label: "AI / ML", tone: 2, x: "78%", y: "10%", rotate: 5 },
  { label: "Mumbai", tone: 3, x: "70%", y: "78%", rotate: -4 },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -20]);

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
      <div className="site-shell relative z-10 grid min-h-[100svh] content-center gap-12 pt-[calc(var(--nav-h)+2.75rem)] pb-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <motion.div
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          style={prefersReducedMotion ? undefined : { y: textY }}
          className="lg:col-span-6 xl:col-span-5"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted"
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
            className="font-display mt-5 text-[clamp(3rem,7.5vw,4.75rem)] font-semibold leading-[1.04] tracking-tightest text-foreground"
          >
            {first}
            {last ? (
              <>
                <br />
                <span className="relative inline-block">
                  {last}
                  <span
                    aria-hidden
                    className="absolute bottom-[0.12em] left-0 h-[0.18em] w-full rounded-full opacity-70"
                    style={{ background: "var(--sticker-coral)" }}
                  />
                </span>
              </>
            ) : null}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-md text-xl leading-snug text-foreground sm:text-[1.35rem]"
          >
            Builds the rails financial products run on.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg"
          >
            Platforms, workflows, and event-driven systems —{" "}
            {portfolio.location}.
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
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.05 }}
          style={prefersReducedMotion ? undefined : { y: imageY }}
          className="relative mx-auto w-full max-w-md lg:col-span-6 lg:mx-0 lg:max-w-none xl:col-span-7"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[24rem] lg:ml-auto lg:max-w-[26rem]">
            <div className="relative h-full overflow-hidden rounded-soft-md border border-border bg-elevated shadow-soft">
              <Image
                src="/profile.jpg"
                alt={portfolio.name}
                fill
                priority
                unoptimized
                className="object-cover object-[center_18%]"
                sizes="(max-width: 1024px) 80vw, 26rem"
              />
            </div>

            {floatingStickers.map((sticker, i) => (
              <motion.span
                key={sticker.label}
                aria-hidden
                className="pointer-events-none absolute z-10 hidden sticker lg:inline-flex"
                style={{
                  left: sticker.x,
                  top: sticker.y,
                  rotate: sticker.rotate,
                  background: stickerWash(sticker.tone),
                }}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: prefersReducedMotion ? 0 : 0.28 + i * 0.07,
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {sticker.label}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
