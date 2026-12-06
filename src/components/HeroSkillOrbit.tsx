"use client";

import { useCallback, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { stickerDot, stickerWash } from "@/lib/stickers";

type SkillNode = {
  id: string;
  label: string;
  x: number;
  y: number;
  tone: number;
  delay: number;
};

const SKILLS: Omit<SkillNode, "id">[] = [
  { label: "Java 21", x: 6, y: 18, tone: 0, delay: 0 },
  { label: "Spring Boot", x: 88, y: 14, tone: 2, delay: 1.2 },
  { label: "Kafka", x: 4, y: 48, tone: 4, delay: 2.4 },
  { label: "Angular", x: 92, y: 42, tone: 1, delay: 0.6 },
  { label: "Flutter", x: 10, y: 78, tone: 3, delay: 1.8 },
  { label: "NestJS", x: 86, y: 72, tone: 5, delay: 3 },
  { label: "PostgreSQL", x: 22, y: 8, tone: 2, delay: 3.6 },
  { label: "Systems Design", x: 74, y: 88, tone: 4, delay: 0.9 },
  { label: "ML", x: 48, y: 4, tone: 1, delay: 2.1 },
  { label: "Redis", x: 58, y: 92, tone: 0, delay: 2.8 },
  { label: "Docker", x: 96, y: 58, tone: 3, delay: 1.5 },
  { label: "Python", x: 2, y: 64, tone: 5, delay: 3.3 },
];

const NODES: SkillNode[] = SKILLS.map((skill) => ({
  ...skill,
  id: skill.label,
}));

/** Irregular graph edges — not a ring */
const LINKS: [number, number][] = [
  [0, 2],
  [0, 6],
  [1, 3],
  [1, 8],
  [2, 4],
  [3, 5],
  [3, 10],
  [4, 7],
  [5, 7],
  [6, 8],
  [7, 9],
  [9, 5],
  [10, 5],
  [11, 2],
  [11, 4],
];

export function HeroSkillOrbit() {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState<string | null>(null);

  const onPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({ x: x * 8, y: y * -6 });
  }, []);

  const onPointerLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  return (
    <div
      ref={rootRef}
      className="hero-prism"
      role="img"
      aria-label={`${portfolio.name} — skill prism: ${NODES.map((n) => n.label).join(", ")}`}
      onPointerMove={prefersReducedMotion ? undefined : onPointerMove}
      onPointerLeave={prefersReducedMotion ? undefined : onPointerLeave}
    >
      <div className="hero-prism__plane" aria-hidden />
      <div className="hero-prism__grid" aria-hidden />

      {!prefersReducedMotion ? (
        <svg className="hero-prism__links" viewBox="0 0 100 100" aria-hidden>
          <defs>
            <linearGradient id="prism-link" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop
                offset="0%"
                stopColor="var(--sticker-sky)"
                stopOpacity="0.35"
              />
              <stop
                offset="100%"
                stopColor="var(--sticker-teal)"
                stopOpacity="0.2"
              />
            </linearGradient>
          </defs>
          {LINKS.map(([a, b]) => {
            const from = NODES[a];
            const to = NODES[b];
            if (!from || !to) return null;
            return (
              <line
                key={`${from.id}-${to.id}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="url(#prism-link)"
                strokeWidth="0.28"
                strokeDasharray="1.2 1.8"
                className="hero-prism__link"
              />
            );
          })}
        </svg>
      ) : null}

      <div
        className="hero-prism__slab liquid-glass-frame"
        style={
          prefersReducedMotion
            ? undefined
            : {
                transform: `perspective(900px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
              }
        }
      >
        <div className="hero-prism__photo">
          <Image
            src="/profile.jpg"
            alt={portfolio.name}
            fill
            priority
            unoptimized
            className="object-cover object-[center_18%]"
            sizes="(max-width: 1024px) 70vw, 26rem"
          />
        </div>
        {!prefersReducedMotion ? (
          <span className="hero-prism__scan" aria-hidden />
        ) : null}
        <span className="hero-prism__notch" aria-hidden />
        <span className="hero-prism__mark" aria-hidden>
          PP
        </span>
      </div>

      {prefersReducedMotion ? (
        <ul className="hero-prism__static">
          {NODES.slice(0, 8).map((node) => (
            <li
              key={node.id}
              className="skill-chip is-open liquid-glass"
              style={{
                ["--chip-ink" as string]: stickerDot(node.tone),
                background: stickerWash(node.tone),
              }}
            >
              <span className="skill-chip__dot" aria-hidden />
              <span className="skill-chip__label">{node.label}</span>
            </li>
          ))}
        </ul>
      ) : (
        NODES.map((node) => {
          const open = active === node.id;
          return (
            <button
              key={node.id}
              type="button"
              className={`hero-prism__node skill-chip liquid-glass${
                open ? " is-open" : ""
              }`}
              style={{
                left: `${node.x}%`,
                top: `${node.y}%`,
                ["--chip-ink" as string]: stickerDot(node.tone),
                ["--chip-wash" as string]: stickerWash(node.tone),
                ["--float-delay" as string]: `${node.delay}s`,
              }}
              aria-label={node.label}
              onMouseEnter={() => setActive(node.id)}
              onFocus={() => setActive(node.id)}
              onMouseLeave={() => setActive(null)}
              onBlur={() => setActive(null)}
            >
              <span className="skill-chip__dot" aria-hidden />
              <span className="skill-chip__label">{node.label}</span>
            </button>
          );
        })
      )}
    </div>
  );
}
