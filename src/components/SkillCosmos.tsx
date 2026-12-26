"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

type Speck = {
  radius: number;
  theta: number;
  arm: number;
  size: number;
  dust: boolean;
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
  return Array.from({ length: count }, (_, index) => {
    const dust = index % 5 === 0;
    return {
      radius: 0.28 + Math.pow(rand(), 0.85) * 0.72,
      theta: rand() * Math.PI * 2,
      arm: index % 3,
      size: dust ? 0.55 + rand() * 0.45 : 0.7 + rand() * 0.7,
      dust,
    };
  });
}

function CosmosField({ still }: { still: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const specks = makeSpecks(window.innerWidth < 720 ? 420 : 980);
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

      const portrait = document.querySelector(".skill-field")?.getBoundingClientRect();
      const canvasBoxNow = canvas.getBoundingClientRect();
      const cx =
        (portrait
          ? portrait.left + portrait.width / 2 - canvasBoxNow.left
          : width * 0.5) +
        (pointer.x - 0.5) * 10;
      const cy =
        (portrait
          ? portrait.top + portrait.height / 2 - canvasBoxNow.top
          : height * 0.42) +
        (pointer.y - 0.5) * 8 -
        progress * height * 0.04;
      const outer =
        Math.min(width * 0.46, height * 0.62) * (1 + progress * 0.12);
      const hole = portrait ? portrait.width * 0.62 : Math.min(width, height) * 0.2;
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
            left: box.left - canvasBox.left - 16,
            right: box.right - canvasBox.left + 16,
            top: box.top - canvasBox.top - 12,
            bottom: box.bottom - canvasBox.top + 12,
          },
        ];
      });
      const covered = (x: number, y: number) =>
        quiet.some(
          (box) =>
            x >= box.left && x <= box.right && y >= box.top && y <= box.bottom,
        );

      const project = (radius: number, theta: number) => {
        const bowl = Math.pow(radius / outer, 1.35) * height * 0.045;
        return {
          x: cx + Math.cos(theta) * radius,
          y: cy + Math.sin(theta) * radius * 0.38 - bowl,
        };
      };

      ctx.strokeStyle = accent;
      for (const ring of [0.42, 0.62, 0.82, 1]) {
        ctx.beginPath();
        ctx.globalAlpha = 0.08;
        ctx.lineWidth = 1;
        ctx.ellipse(cx, cy, outer * ring, outer * ring * 0.38, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (const speck of specks) {
        const radius = hole + speck.radius * (outer - hole);
        const spin = time * (0.05 + 0.22 / Math.max(radius / outer, 0.28));
        const theta =
          speck.theta + Math.log(radius / hole) * 0.42 + speck.arm * 0.08 + spin;
        const head = project(radius, theta);
        const dx = head.x - cx;
        const dy = (head.y - cy) / 0.38;
        if (Math.hypot(dx, dy) < hole * 0.98) continue;
        if (covered(head.x, head.y)) continue;

        const depth = (Math.sin(theta) + 1) / 2;
        const alpha = (speck.dust ? 0.24 : 0.4) + depth * 0.28;

        if (!speck.dust) {
          ctx.beginPath();
          ctx.strokeStyle = accent;
          ctx.lineWidth = 1.05;
          let started = false;
          for (let step = 5; step >= 0; step -= 1) {
            const point = project(radius, theta - step * 0.028);
            if (covered(point.x, point.y)) {
              started = false;
              continue;
            }
            if (!started) {
              ctx.moveTo(point.x, point.y);
              started = true;
            } else {
              ctx.lineTo(point.x, point.y);
            }
          }
          ctx.globalAlpha = Math.min(0.78, alpha);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.fillStyle = accent;
        ctx.globalAlpha = Math.min(0.88, alpha + 0.08);
        ctx.arc(head.x, head.y, speck.size * (0.65 + depth * 0.4), 0, Math.PI * 2);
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
