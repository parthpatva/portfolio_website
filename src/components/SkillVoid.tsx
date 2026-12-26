"use client";

import { useEffect, useRef } from "react";
import { portfolio } from "@/data/portfolio";

const groupLabels: Record<string, string> = {
  fintech: "FinTech",
  ai: "Intelligence",
  data: "Data",
  delivery: "Delivery",
};

function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

export function VoidStars({ still }: { still: boolean }) {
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
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const rand = seeded(41);
      const count = Math.round(Math.min(280, Math.max(140, (width * height) / 6400)));
      stars = Array.from({ length: count }, () => {
        const bright = rand() > 0.92;
        const tone = rand();
        return {
          x: rand() * width,
          y: rand() * height,
          r: bright ? 1.25 + rand() * 0.6 : 0.45 + rand() * 0.6,
          a: bright ? 0.88 + rand() * 0.12 : 0.34 + rand() * 0.42,
          tint:
            tone > 0.86
              ? "186, 206, 255"
              : tone < 0.12
                ? "255, 226, 196"
                : "244, 243, 239",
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
          : 0.82 + Math.sin(time / 1400 + star.phase) * 0.18;
        context.beginPath();
        context.fillStyle = `rgba(${star.tint}, ${star.a * twinkle})`;
        context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        context.fill();
      }
      if (!still) frame = window.requestAnimationFrame(draw);
    };

    resize();
    draw(0);
    const observer = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [still]);

  return <canvas ref={canvasRef} className="hero-void__stars" aria-hidden />;
}

export function SkillStars() {
  return (
    <div className="sky-chart">
      {portfolio.skillGroups.map((group) => (
        <section key={group.id} className="sky-group" aria-label={group.title}>
          <p className="sky-group__label">{groupLabels[group.id] ?? group.title}</p>
          <ul>
            {group.skills.map((skill, index) => (
              <li key={skill} className="sky-skill">
                <span
                  className={`sky-skill__star${index % 4 === 0 ? " is-bright" : ""}`}
                  aria-hidden
                />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
