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
  { label: "FinTech", tone: 0, x: "4%", y: "8%", rotate: -7, float: "" },
  {
    label: "Spring Boot",
    tone: 1,
    x: "68%",
    y: "6%",
    rotate: 6,
    float: "sticker-float-delay",
  },
  {
    label: "AI / ML",
    tone: 2,
    x: "72%",
    y: "48%",
    rotate: -4,
    float: "sticker-float-delay-2",
  },
  {
    label: "Kafka",
    tone: 4,
    x: "6%",
    y: "56%",
    rotate: 5,
    float: "sticker-float-delay",
  },
  { label: "Mumbai", tone: 3, x: "58%", y: "84%", rotate: -3, float: "" },
];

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
      <div className="site-shell relative z-10 grid min-h-[100svh] content-center pt-[calc(var(--nav-h)+2.75rem)] pb-16">
        <div className="site-grid items-center">
          <motion.div
            variants={fadeUpStagger}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="show"
            style={prefersReducedMotion ? undefined : { y: textY }}
            className="col-span-12 lg:col-span-5"
          >
            <motion.div
              variants={fadeUp}
              className="sticker inline-flex"
              style={{ background: stickerWash(3) }}
            >
              <span
                className="mr-2 size-2 rounded-full"
                style={{ background: stickerDot(3) }}
                aria-hidden
              />
              {portfolio.role}
            </motion.div>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              className="font-display mt-6 text-[clamp(3.4rem,9vw,5.75rem)] font-bold leading-[0.98] tracking-tightest text-foreground"
            >
              {first}
              {last ? (
                <>
                  <br />
                  <span className="relative inline-block">
                    {last}
                    <span
                      aria-hidden
                      className="absolute bottom-[0.08em] left-0 h-[0.22em] w-full rounded-full"
                      style={{ background: "var(--sticker-coral)" }}
                    />
                  </span>
                </>
              ) : null}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-md text-[1.35rem] font-medium leading-snug text-foreground sm:text-[1.6rem]"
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

            <motion.ul
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-2 lg:hidden"
            >
              {["FinTech", "AI / ML", "Spring Boot", "Mumbai"].map(
                (label, i) => (
                  <li
                    key={label}
                    className="sticker"
                    style={{ background: stickerWash(i) }}
                  >
                    {label}
                  </li>
                ),
              )}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={
              prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: 18 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.05,
            }}
            style={prefersReducedMotion ? undefined : { y: imageY }}
            className="col-span-12 lg:col-span-7"
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:ml-auto lg:mr-0 lg:max-w-[28rem]">
              <div className="relative h-full overflow-hidden rounded-soft-md border border-border bg-elevated shadow-soft">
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
                  className={`pointer-events-none absolute z-10 hidden sticker lg:inline-flex ${
                    prefersReducedMotion
                      ? ""
                      : `sticker-float ${sticker.float}`
                  }`}
                  style={{
                    left: sticker.x,
                    top: sticker.y,
                    rotate: sticker.rotate,
                    background: stickerWash(sticker.tone),
                  }}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.3 + i * 0.06,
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
      </div>
    </section>
  );
}
