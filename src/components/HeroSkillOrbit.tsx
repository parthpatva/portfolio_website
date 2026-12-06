"use client";

import { useCallback, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { stickerDot, stickerWash } from "@/lib/stickers";

type SkillNode = {
  id: string;
  label: string;
  ring: 0 | 1;
  angle: number;
  tone: number;
};

const INNER = [
  "Java 21",
  "Spring Boot",
  "Kafka",
  "Angular",
  "NestJS",
  "Flutter",
] as const;

const OUTER = [
  "Python",
  "ML",
  "PostgreSQL",
  "Redis",
  "Docker",
  "Systems Design",
] as const;

function buildNodes(): SkillNode[] {
  const inner = INNER.map((label, i) => ({
    id: `in-${label}`,
    label,
    ring: 0 as const,
    angle: (360 / INNER.length) * i - 12,
    tone: i,
  }));
  const outer = OUTER.map((label, i) => ({
    id: `out-${label}`,
    label,
    ring: 1 as const,
    angle: (360 / OUTER.length) * i + 18,
    tone: i + 2,
  }));
  return [...inner, ...outer];
}

const NODES = buildNodes();

export function HeroSkillOrbit() {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });

  const onPointerMove = useCallback((e: PointerEvent<HTMLDivElement>) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setMagnet({ x: x * 12, y: y * 10 });
  }, []);

  const onPointerLeave = useCallback(() => {
    setMagnet({ x: 0, y: 0 });
  }, []);

  return (
    <div
      ref={rootRef}
      className="skill-field"
      role="img"
      aria-label={`${portfolio.name} — skill signal field: ${NODES.map((n) => n.label).join(", ")}`}
      onPointerMove={prefersReducedMotion ? undefined : onPointerMove}
      onPointerLeave={prefersReducedMotion ? undefined : onPointerLeave}
    >
      <div className="skill-field__halo" aria-hidden />
      <div className="skill-field__grid" aria-hidden />

      {!prefersReducedMotion ? (
        <>
          <svg
            className="skill-field__wires"
            viewBox="0 0 100 100"
            aria-hidden
          >
            <defs>
              <linearGradient
                id="wire-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="var(--sticker-violet)"
                  stopOpacity="0.4"
                />
                <stop
                  offset="50%"
                  stopColor="var(--sticker-sky)"
                  stopOpacity="0.22"
                />
                <stop
                  offset="100%"
                  stopColor="var(--sticker-coral)"
                  stopOpacity="0.4"
                />
              </linearGradient>
            </defs>
            {NODES.map((node, i) => {
              const next = NODES[(i + 3) % NODES.length];
              if (!next) return null;
              const r1 = node.ring === 0 ? 32 : 44;
              const r2 = next.ring === 0 ? 32 : 44;
              const a1 = ((node.angle - 90) * Math.PI) / 180;
              const a2 = ((next.angle - 90) * Math.PI) / 180;
              return (
                <line
                  key={`w-${node.id}`}
                  x1={50 + Math.cos(a1) * r1}
                  y1={50 + Math.sin(a1) * r1}
                  x2={50 + Math.cos(a2) * r2}
                  y2={50 + Math.sin(a2) * r2}
                  stroke="url(#wire-grad)"
                  strokeWidth="0.35"
                  className="skill-field__wire"
                />
              );
            })}
          </svg>

          <div className="skill-field__sweep" aria-hidden />

          <div className="skill-field__ring skill-field__ring--inner">
            {NODES.filter((n) => n.ring === 0).map((node) => (
              <SkillChip
                key={node.id}
                node={node}
                radiusVar="--ring-inner"
                duration={36}
              />
            ))}
          </div>

          <div className="skill-field__ring skill-field__ring--outer">
            {NODES.filter((n) => n.ring === 1).map((node) => (
              <SkillChip
                key={node.id}
                node={node}
                radiusVar="--ring-outer"
                duration={52}
                reverse
              />
            ))}
          </div>
        </>
      ) : (
        <ul className="skill-field__static">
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
      )}

      <div
        className="skill-field__core liquid-glass-frame"
        style={{
          transform: `translate(${magnet.x}px, ${magnet.y}px)`,
        }}
      >
        <div className="skill-field__photo">
          <Image
            src="/profile.jpg"
            alt={portfolio.name}
            fill
            priority
            unoptimized
            className="object-cover object-[center_18%]"
            sizes="(max-width: 1024px) 70vw, 22rem"
          />
        </div>
        <span className="skill-field__pulse" aria-hidden />
      </div>
    </div>
  );
}

function SkillChip({
  node,
  radiusVar,
  duration,
  reverse = false,
}: {
  node: SkillNode;
  radiusVar: string;
  duration: number;
  reverse?: boolean;
}) {
  const delay = `${(-(node.angle / 360) * duration).toFixed(3)}s`;

  return (
    <div
      className={`skill-field__slot ${reverse ? "is-reverse" : ""}`}
      style={{
        ["--orbit-a" as string]: `${node.angle}deg`,
        ["--orbit-r" as string]: `var(${radiusVar})`,
        ["--orbit-duration" as string]: `${duration}s`,
        ["--beacon-delay" as string]: delay,
      }}
    >
      <div className="skill-field__keeper">
        <button
          type="button"
          className="skill-chip liquid-glass"
          style={{
            transform: `rotate(calc(-1 * var(--orbit-a)))`,
            ["--chip-ink" as string]: stickerDot(node.tone),
            ["--chip-wash" as string]: stickerWash(node.tone),
            animationDuration: `${duration}s`,
            animationDelay: delay,
          }}
          aria-label={node.label}
        >
          <span className="skill-chip__dot" aria-hidden />
          <span className="skill-chip__label">{node.label}</span>
        </button>
      </div>
    </div>
  );
}
