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
  { label: "FinTech", tone: 0, x: "8%", y: "12%", rotate: -8 },
  { label: "Spring Boot", tone: 1, x: "72%", y: "8%", rotate: 6 },
  { label: "AI / ML", tone: 2, x: "78%", y: "58%", rotate: -5 },
  { label: "Mumbai", tone: 3, x: "4%", y: "62%", rotate: 7 },
  { label: "Kafka", tone: 4, x: "62%", y: "78%", rotate: -3 },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -24]);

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
      <div className="site-shell relative z-10 grid min-h-[100svh] content-center gap-12 pt-[calc(var(--nav-h)+2.5rem)] pb-16 lg:grid-cols-12 lg:items-center lg:gap-10">
        <motion.div
          variants={fadeUpStagger}
          initial={prefersReducedMotion ? false : "hidden"}
          animate="show"
          style={prefersReducedMotion ? undefined : { y: textY }}
          className="lg:col-span-6 xl:col-span-5"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-soft-lg bg-[var(--wash-amber)] px-3 py-1.5 text-sm font-semibold text-foreground"
          >
            <span
              className="size-2 rounded-full"
              style={{ background: stickerDot(3) }}
              aria-hidden
            />
            {portfolio.role}
          </motion.div>

          <motion.h1
            id="hero-heading"
            variants={fadeUp}
            className="font-display mt-5 text-[clamp(3.1rem,8vw,5.25rem)] font-semibold leading-[1.02] tracking-tightest text-foreground"
          >
            {first}
            {last ? (
              <>
                <br />
                <span className="relative inline-block">
                  {last}
                  <span
                    aria-hidden
                    className="absolute -bottom-1 left-0 h-3 w-full rounded-full opacity-70 sm:h-3.5"
                    style={{ background: stickerWash(0) }}
                  />
                </span>
              </>
            ) : null}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-md text-xl leading-snug text-foreground sm:text-2xl"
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

          <motion.ul
            variants={fadeUp}
            className="mt-8 flex flex-wrap gap-2 lg:hidden"
          >
            {["FinTech", "AI / ML", "Spring Boot", "Mumbai"].map((label, i) => (
              <li
                key={label}
                className="sticker"
                style={{ background: stickerWash(i) }}
              >
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.06 }}
          style={prefersReducedMotion ? undefined : { y: imageY }}
          className="relative mx-auto w-full max-w-md lg:col-span-6 lg:mx-0 lg:max-w-none xl:col-span-7"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] lg:ml-auto lg:max-w-[28rem]">
            <div
              aria-hidden
              className="absolute -inset-6 rounded-[2rem] opacity-80 blur-2xl sm:-inset-8"
              style={{
                background: `conic-gradient(from 210deg, ${stickerWash(0)}, ${stickerWash(1)}, ${stickerWash(2)}, ${stickerWash(3)}, ${stickerWash(0)})`,
              }}
            />

            <div className="relative h-full overflow-hidden rounded-[1.5rem] border border-border bg-elevated shadow-soft">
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

            {floatingStickers.map((sticker, i) => (
              <motion.span
                key={sticker.label}
                aria-hidden
                className="pointer-events-none absolute z-10 hidden sticker shadow-soft lg:inline-flex"
                style={{
                  left: sticker.x,
                  top: sticker.y,
                  rotate: sticker.rotate,
                  background: stickerWash(sticker.tone),
                }}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: prefersReducedMotion ? 0 : 0.25 + i * 0.06,
                  duration: 0.45,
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
