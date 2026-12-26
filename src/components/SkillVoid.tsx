"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { portfolio } from "@/data/portfolio";

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export function VoidStars({
  still,
  fixed = false,
  night = true,
}: {
  still: boolean;
  fixed?: boolean;
  night?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    let frame = 0;
    let stars: Array<{
      x: number;
      y: number;
      r: number;
      a: number;
      tint: string;
      phase: number;
    }> = [];

    const resize = () => {
      const width = fixed ? window.innerWidth : canvas.parentElement?.clientWidth ?? 0;
      const height = fixed
        ? window.innerHeight
        : canvas.parentElement?.clientHeight ?? 0;
      if (!width || !height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const rand = seeded(41);
      const count = Math.round(Math.min(260, Math.max(120, (width * height) / 7200)));
      stars = Array.from({ length: count }, () => {
        const bright = rand() > 0.93;
        const tone = rand();
        return {
          x: rand() * width,
          y: rand() * height,
          r: bright ? 1.15 + rand() * 0.55 : 0.4 + rand() * 0.55,
          a: night
            ? bright
              ? 0.86 + rand() * 0.12
              : 0.28 + rand() * 0.4
            : bright
              ? 0.28 + rand() * 0.1
              : 0.08 + rand() * 0.1,
          tint: night
            ? tone > 0.86
              ? "186, 206, 255"
              : tone < 0.12
                ? "255, 226, 196"
                : "244, 243, 239"
            : tone > 0.7
              ? "29, 77, 255"
              : "70, 78, 96",
          phase: rand() * Math.PI * 2,
        };
      });
    };

    const draw = (time: number) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      context.clearRect(0, 0, width, height);
      for (const star of stars) {
        const twinkle = still
          ? 1
          : 0.84 + Math.sin(time / 1600 + star.phase) * 0.16;
        context.beginPath();
        context.fillStyle = `rgba(${star.tint}, ${star.a * twinkle})`;
        context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        context.fill();
      }
      if (!still) frame = window.requestAnimationFrame(draw);
    };

    resize();
    draw(0);
    const onResize = () => {
      resize();
      if (still) draw(0);
    };
    window.addEventListener("resize", onResize);
    const observer = new ResizeObserver(onResize);
    if (!fixed && canvas.parentElement) observer.observe(canvas.parentElement);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.cancelAnimationFrame(frame);
    };
  }, [still, fixed, night]);

  return (
    <canvas
      ref={canvasRef}
      className={fixed ? "site-sky" : "hero-void__stars"}
      aria-hidden
    />
  );
}

export function SiteSky() {
  const [still, setStill] = useState(false);
  const [night, setNight] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setStill(media.matches);
    const syncTheme = () =>
      setNight(document.documentElement.classList.contains("dark"));
    syncMotion();
    syncTheme();
    media.addEventListener("change", syncMotion);
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => {
      media.removeEventListener("change", syncMotion);
      observer.disconnect();
    };
  }, []);

  return <VoidStars still={still} fixed night={night} />;
}

const orbitOrder = ["ai", "data", "fintech", "delivery"] as const;

const orbitMeta: Record<
  (typeof orbitOrder)[number],
  { label: string; radius: number; start: number; tone: string }
> = {
  ai: { label: "Intelligence", radius: 20.5, start: -118, tone: "#9eb6ff" },
  data: { label: "Data", radius: 27.5, start: -78, tone: "#d7c39a" },
  fintech: { label: "FinTech", radius: 34.5, start: -102, tone: "#e4c48a" },
  delivery: { label: "Delivery", radius: 41, start: -52, tone: "#c9b7e8" },
};

type Box = { x: number; y: number; w: number; h: number };

type Body = {
  skill: string;
  planet: boolean;
  tone: string;
  radius: number;
  angle: number;
  left: string;
  top: string;
  label: CSSProperties;
};

function polar(radius: number, angle: number) {
  const rad = (angle * Math.PI) / 180;
  return {
    x: 50 + Math.cos(rad) * radius,
    y: 50 + Math.sin(rad) * radius,
  };
}

function labelSize(name: string) {
  return {
    w: ((name.length * 0.355 + 0.45) / 48) * 100,
    h: (1.05 / 48) * 100,
  };
}

function overlapArea(a: Box, b: Box) {
  const x = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
  const y = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
  return x * y;
}

function boxFor(
  name: string,
  anchorX: number,
  anchorY: number,
  align: "left" | "right" | "center",
  rise: "above" | "below" | "middle",
): Box {
  const size = labelSize(name);
  let x = anchorX;
  if (align === "center") x -= size.w / 2;
  if (align === "right") x -= size.w;
  let y = anchorY;
  if (rise === "middle") y -= size.h / 2;
  if (rise === "above") y -= size.h;
  return { x, y, w: size.w, h: size.h };
}

function pct(value: number) {
  return `${value.toFixed(3)}%`;
}

function styleFor(box: Box): CSSProperties {
  return {
    left: pct(box.x),
    top: pct(box.y),
    transform: "none",
  };
}

function placeLabel(name: string, radius: number, angle: number, occupied: Box[]) {
  const body = polar(radius, angle);
  const candidates: Array<{ box: Box; score: number }> = [];
  const reaches = [radius + 2.6, radius + 4.1, radius + 5.6, radius - 3.2, radius - 4.6];
  const drifts = [0, 6, -6, 11, -11, 16, -16];

  for (const reach of reaches) {
    if (reach < 11 || reach > 47) continue;
    for (const drift of drifts) {
      const point = polar(reach, angle + drift);
      const align: "left" | "right" | "center" =
        point.x > 53 ? "left" : point.x < 47 ? "right" : "center";
      const rise: "above" | "below" | "middle" =
        point.y < 46 ? "above" : point.y > 54 ? "below" : "middle";
      const box = boxFor(name, point.x, point.y, align, rise);
      if (box.x < 1.2 || box.y < 1.2 || box.x + box.w > 98.8 || box.y + box.h > 98.8) {
        continue;
      }
      const padded = { x: box.x - 0.35, y: box.y - 0.3, w: box.w + 0.7, h: box.h + 0.6 };
      let hit = 0;
      for (const other of occupied) hit += overlapArea(padded, other);
      const dx = box.x + box.w / 2 - body.x;
      const dy = box.y + box.h / 2 - body.y;
      const distance = Math.hypot(dx, dy);
      const score = hit * 80 + distance + Math.abs(drift) * 0.08 + (reach < radius ? 1.4 : 0);
      candidates.push({ box, score });
    }
  }

  candidates.sort((a, b) => a.score - b.score);
  const chosen = candidates[0]?.box ?? boxFor(name, body.x, body.y - 3, "center", "above");
  occupied.push({
    x: chosen.x - 0.35,
    y: chosen.y - 0.3,
    w: chosen.w + 0.7,
    h: chosen.h + 0.6,
  });
  return styleFor(chosen);
}

function buildSystem(): Body[] {
  const groups = orbitOrder
    .map((id) => portfolio.skillGroups.find((group) => group.id === id))
    .filter((group) => group !== undefined);

  const seeds = groups.flatMap((group) => {
    const meta = orbitMeta[group.id as (typeof orbitOrder)[number]];
    return group.skills.map((skill, index) => ({
      skill,
      planet: index % 3 === 0,
      tone: meta.tone,
      radius: meta.radius,
      angle: meta.start + (index / group.skills.length) * 360,
    }));
  });

  const occupied: Box[] = [{ x: 42.5, y: 42.5, w: 15, h: 15 }];
  for (const seed of seeds) {
    const point = polar(seed.radius, seed.angle);
    const span = seed.planet ? 2.4 : 1.6;
    occupied.push({ x: point.x - span / 2, y: point.y - span / 2, w: span, h: span });
  }

  const ordered = [...seeds].sort((a, b) => b.skill.length - a.skill.length);
  const labels = new Map<string, CSSProperties>();
  for (const seed of ordered) {
    labels.set(seed.skill, placeLabel(seed.skill, seed.radius, seed.angle, occupied));
  }

  return seeds.map((seed) => {
    const point = polar(seed.radius, seed.angle);
    return {
      ...seed,
      left: pct(point.x),
      top: pct(point.y),
      label: labels.get(seed.skill) ?? {},
    };
  });
}

const system = buildSystem();

export function SolarSystem({ still }: { still: boolean }) {
  const groups = orbitOrder
    .map((id) => portfolio.skillGroups.find((group) => group.id === id))
    .filter((group) => group !== undefined);

  return (
    <div className="orrery-block">
      <div className="orrery-scale">
        <div className={`orrery${still ? " is-still" : ""}`}>
          <ul className="sr-only">
            {portfolio.skillGroups.flatMap((group) =>
              group.skills.map((skill) => <li key={skill}>{skill}</li>),
            )}
          </ul>
          <div className="orrery__sun" aria-hidden>
            <span>Skills</span>
          </div>
          {orbitOrder.map((id) => {
            const meta = orbitMeta[id];
            return (
              <span
                key={id}
                className="orrery__ring"
                aria-hidden
                style={{ width: `${meta.radius * 2}%`, height: `${meta.radius * 2}%` }}
              />
            );
          })}
          {system.map((body) => (
            <span
              key={body.skill}
              className={`orrery__body ${body.planet ? "orrery__planet" : "orrery__star"}`}
              aria-hidden
              style={
                {
                  left: body.left,
                  top: body.top,
                  "--d": body.planet ? "0.98rem" : "0.46rem",
                  "--tone": body.tone,
                } as CSSProperties
              }
            />
          ))}
          {system.map((body) => (
            <span key={`${body.skill}-name`} className="orrery__name" style={body.label}>
              {body.skill}
            </span>
          ))}
        </div>
      </div>
      <ul className="orrery__legend" aria-hidden>
        {orbitOrder.map((id) => (
          <li key={id}>
            <i style={{ background: orbitMeta[id].tone }} />
            {orbitMeta[id].label}
          </li>
        ))}
      </ul>
      <div className="orrery__readout">
        {groups.map((group) => (
          <p key={group.id}>
            <span>{orbitMeta[group.id as (typeof orbitOrder)[number]].label}</span>
            {group.skills.join(" · ")}
          </p>
        ))}
      </div>
    </div>
  );
}
