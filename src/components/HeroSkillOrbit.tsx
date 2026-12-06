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

/** Bright sticker field around a studio card — never over the face */
const SKILLS: Omit<SkillNode, "id">[] = [
  { label: "Java 21", x: 8, y: 12, tone: 1, delay: 0 },
  { label: "Spring Boot", x: 92, y: 10, tone: 2, delay: 0.8 },
  { label: "Kafka", x: 4, y: 38, tone: 4, delay: 1.6 },
  { label: "Angular", x: 96, y: 36, tone: 0, delay: 0.4 },
  { label: "Flutter", x: 6, y: 68, tone: 3, delay: 1.2 },
  { label: "NestJS", x: 94, y: 64, tone: 5, delay: 2 },
  { label: "PostgreSQL", x: 18, y: 90, tone: 2, delay: 2.4 },
  { label: "Systems Design", x: 78, y: 88, tone: 4, delay: 0.6 },
  { label: "ML", x: 42, y: 6, tone: 1, delay: 1.8 },
  { label: "Redis", x: 58, y: 94, tone: 0, delay: 2.8 },
  { label: "Docker", x: 88, y: 78, tone: 3, delay: 1.4 },
  { label: "Python", x: 12, y: 82, tone: 5, delay: 2.2 },
];

const NODES: SkillNode[] = SKILLS.map((skill) => ({
  ...skill,
  id: skill.label,
}));

export function HeroSkillOrbit() {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState<string | null>(null);

  const onPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setShift({ x: x * 10, y: y * 8 });
  }, []);

  const onPointerLeave = useCallback(() => {
    setShift({ x: 0, y: 0 });
  }, []);

  return (
    <div
      ref={rootRef}
      className="hero-studio"
      role="img"
      aria-label={`${portfolio.name} — skills: ${NODES.map((n) => n.label).join(", ")}`}
      onPointerMove={prefersReducedMotion ? undefined : onPointerMove}
      onPointerLeave={prefersReducedMotion ? undefined : onPointerLeave}
    >
      <div className="hero-studio__glow" aria-hidden />

      <div
        className="hero-studio__card"
        style={
          prefersReducedMotion
            ? undefined
            : {
                transform: `translate(${shift.x}px, ${shift.y}px)`,
              }
        }
      >
        <div className="hero-studio__photo">
          <Image
            src="/profile.jpg"
            alt={portfolio.name}
            fill
            priority
            unoptimized
            className="object-cover object-[center_18%]"
            sizes="(max-width: 1024px) 70vw, 24rem"
          />
        </div>
      </div>

      {prefersReducedMotion ? (
        <ul className="hero-studio__static">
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
              className={`hero-studio__sticker skill-chip liquid-glass${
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
