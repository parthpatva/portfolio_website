"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

type Speck = {
  phase: number;
  theta: number;
  jitter: number;
  lift: number;
  size: number;
  ring: boolean;
  streak: boolean;
};

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function makeSpecks(count: number): Speck[] {
  const rand = seeded(29);
  return Array.from({ length: count }, (_, index) => ({
    phase: rand(),
    theta: rand() * Math.PI * 2,
    jitter: (rand() - 0.5) * 0.08,
    lift: (rand() - 0.5) * 0.7,
    size: 0.7 + rand() * 1.5,
    ring: index % 7 === 0,
    streak: index % 5 === 0,
  }));
}

function CosmosField({ still }: { still: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const specks = makeSpecks(window.innerWidth < 720 ? 520 : 1280);
    const pointer = { x: 0.5, y: 0.5 };
    let frame = 0;
    let running = true;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointer = (event: PointerEvent) => {
      pointer.x = event.clientX / Math.max(window.innerWidth, 1);
      pointer.y = event.clientY / Math.max(window.innerHeight, 1);
    };

    const draw = (now: number) => {
      if (!running) return;
      const hero = canvas.closest("#hero");
      const heroBox = hero?.getBoundingClientRect();
      const progress = heroBox
        ? Math.min(1, Math.max(0, -heroBox.top / Math.max(heroBox.height, 1)))
        : 0;
      const time = still ? 8 : now / 1000;
      const accent =
        getComputedStyle(canvas).getPropertyValue("--accent").trim() || "#1d4dff";

      ctx.clearRect(0, 0, width, height);

      const cx = width * (0.5 + (pointer.x - 0.5) * 0.03);
      const cy = height * (0.42 + (pointer.y - 0.5) * 0.02) - progress * height * 0.08;
      const outer = Math.max(width, height) * (0.62 + progress * 0.28);
      const hole = Math.min(width, height) * 0.17;
      const canvasBox = canvas.getBoundingClientRect();
      const quiet = [
        ".hero-disc__identity",
        ".hero-panel__title",
        ".hero-panel__actions",
        ".skill-sky__now",
      ].flatMap((selector) => {
        const node = document.querySelector(selector);
        if (!node) return [];
        const box = node.getBoundingClientRect();
        return [
          {
            left: box.left - canvasBox.left - 10,
            right: box.right - canvasBox.left + 10,
            top: box.top - canvasBox.top - 8,
            bottom: box.bottom - canvasBox.top + 8,
          },
        ];
      });
      const covered = (x: number, y: number) =>
        quiet.some(
          (box) => x >= box.left && x <= box.right && y >= box.top && y <= box.bottom,
        );

      for (const speck of specks) {
        const life = speck.ring ? 0.42 : (speck.phase + time / 46) % 1;
        const radius =
          outer * Math.pow(1 - life * 0.82, 1.35) * (1 + speck.jitter);
        if (radius < hole) continue;

        const spin = time * (0.18 + 1.8 / Math.max(radius / 40, 0.7));
        const theta = speck.theta + (speck.ring ? time * 0.12 : spin);
        const bowl = Math.pow(radius / outer, 1.4) * height * 0.08;
        const x = cx + Math.cos(theta) * radius;
        const y =
          cy +
          Math.sin(theta) * radius * 0.46 -
          bowl +
          speck.lift * (4 + radius * 0.01);
        const depth = (Math.sin(theta) + 1) / 2;
        const ring =
          Math.exp(-Math.pow((radius - outer * 0.46) / (outer * 0.08), 2)) * 0.55;
        const fade =
          life < 0.06 ? life / 0.06 : life > 0.9 ? (1 - life) / 0.1 : 1;
        const alpha = Math.min(0.72, (0.16 + depth * 0.38 + ring) * fade);
        if (covered(x, y)) continue;

        if (speck.streak) {
          const back = theta - 0.05 - 0.22 / Math.max(radius / 50, 1);
          const bx = cx + Math.cos(back) * radius;
          const by = cy + Math.sin(back) * radius * 0.46 - bowl;
          if (!covered(bx, by) && !covered((bx + x) / 2, (by + y) / 2)) {
            ctx.beginPath();
            ctx.strokeStyle = accent;
            ctx.globalAlpha = alpha * 0.4;
            ctx.lineWidth = 0.7;
            ctx.moveTo(bx, by);
            ctx.lineTo(x, y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.fillStyle = accent;
        ctx.globalAlpha = alpha;
        ctx.arc(x, y, speck.size * (0.55 + depth * 0.7), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (!still) frame = window.requestAnimationFrame(draw);
    };

    resize();
    draw(performance.now());
    const observer = new ResizeObserver(() => {
      resize();
      if (still) draw(performance.now());
    });
    observer.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [still]);

  return <canvas ref={canvasRef} className="skill-sky__canvas" aria-hidden />;
}

export function SkillCosmos() {
  const prefersReducedMotion = useReducedMotion();
  const labelId = useId();
  const skills = useMemo(
    () => portfolio.skillGroups.flatMap((group) => group.skills),
    [],
  );
  const [active, setActive] = useState(0);
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setSlot(document.getElementById("skill-now"));
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || skills.length === 0) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % skills.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, skills.length]);

  const current = skills[active] ?? skills[0];

  return (
    <div className="skill-sky">
      <ul className="sr-only" aria-labelledby={labelId}>
        <li id={labelId}>Skills</li>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <CosmosField still={Boolean(prefersReducedMotion)} />
      {slot
        ? createPortal(
            <p className="skill-sky__now" aria-live="polite">
              <span className="skill-cosmos__mark" aria-hidden />
              <span>{current}</span>
            </p>,
            slot,
          )
        : null}
    </div>
  );
}
