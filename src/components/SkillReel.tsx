"use client";

import { useEffect, useMemo, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

type Point = { x: number; y: number; z: number };

const groupLabel: Record<string, string> = {
  fintech: "FinTech",
  ai: "AI",
  data: "Data",
  delivery: "Systems",
};

const items = portfolio.skillGroups.flatMap((group) =>
  group.skills.map((skill) => ({
    skill,
    group: groupLabel[group.id] ?? group.title,
  })),
);

function spherePoint(index: number, total: number): Point {
  const y = 1 - (index / Math.max(total - 1, 1)) * 2;
  const radius = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = Math.PI * (3 - Math.sqrt(5)) * index;
  return {
    x: Math.cos(theta) * radius,
    y,
    z: Math.sin(theta) * radius,
  };
}

export function SkillReel() {
  const prefersReducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const points = useMemo(
    () => items.map((_, index) => spherePoint(index, items.length)),
    [],
  );

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const context = canvas.getContext("2d");
    const caption = root.querySelector<HTMLElement>(".skill-sphere__caption");
    const groupEl = caption?.querySelector("span");
    const skillEl = caption?.querySelector("strong");
    if (!context) return;

    const xs = new Float32Array(points.length);
    const ys = new Float32Array(points.length);
    const zs = new Float32Array(points.length);
    const order = points.map((_, index) => index);

    let width = 0;
    let height = 0;
    let capWidth = caption?.offsetWidth ?? 120;
    let frame = 0;
    let alive = true;
    let visible = true;
    let tiltX = 0.38;
    let tiltY = 0;
    let targetTiltX = 0.38;
    let targetTiltY = 0;
    let focus = -1;
    let lit = -1;

    const resize = () => {
      width = root.clientWidth;
      height = root.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const observerSize = new ResizeObserver(resize);
    observerSize.observe(root);
    resize();

    const writeCaption = (index: number) => {
      if (!caption || !groupEl || !skillEl || index < 0) return;
      const item = items[index];
      if (skillEl.textContent === item.skill) return;
      groupEl.textContent = item.group;
      skillEl.textContent = item.skill;
      capWidth = caption.offsetWidth;
    };

    const placeCaption = (index: number) => {
      if (!caption || index < 0) return;
      const half = capWidth / 2;
      const left = Math.min(width - half - 8, Math.max(half + 8, xs[index]));
      const below = ys[index] < height - 72;
      const top = ys[index] + (below ? 16 : -16);
      caption.dataset.side = below ? "below" : "above";
      caption.style.transform = below
        ? `translate3d(${left}px, ${top}px, 0) translate(-50%, 0)`
        : `translate3d(${left}px, ${top}px, 0) translate(-50%, -100%)`;
    };

    const hitTest = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      let best = -1;
      let bestDist = 16;
      for (let index = 0; index < points.length; index += 1) {
        if (zs[index] < -0.02) continue;
        const dist = Math.hypot(xs[index] - x, ys[index] - y);
        if (dist < bestDist) {
          bestDist = dist;
          best = index;
        }
      }
      return best;
    };

    const onPointer = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      targetTiltY =
        ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.5;
      targetTiltX =
        0.38 +
        ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.32;
      focus = hitTest(event.clientX, event.clientY);
      canvas.style.cursor = focus >= 0 ? "pointer" : "default";
      if (prefersReducedMotion) draw(performance.now());
    };

    const onLeave = () => {
      focus = -1;
      canvas.style.cursor = "default";
    };

    const draw = (now: number) => {
      if (!alive) return;
      if (!visible || document.hidden) {
        frame = requestAnimationFrame(draw);
        return;
      }

      tiltX += (targetTiltX - tiltX) * 0.08;
      tiltY += (targetTiltY - tiltY) * 0.08;
      const spin = prefersReducedMotion
        ? 0.7
        : (now / (focus >= 0 ? 64000 : 26000)) * Math.PI * 2;
      const cosY = Math.cos(spin + tiltY);
      const sinY = Math.sin(spin + tiltY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const radius = width * 0.4;
      const cx = width / 2;
      const cy = height / 2;
      let frontIndex = 0;
      let frontZ = -2;

      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];
        const x1 = point.x * cosY + point.z * sinY;
        const z1 = -point.x * sinY + point.z * cosY;
        const y2 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;
        xs[index] = cx + x1 * radius;
        ys[index] = cy + y2 * radius;
        zs[index] = z2;
        if (z2 > frontZ) {
          frontZ = z2;
          frontIndex = index;
        }
      }

      const nextLit = focus >= 0 ? focus : frontIndex;
      if (nextLit !== lit) {
        lit = nextLit;
        writeCaption(nextLit);
      }
      placeCaption(nextLit);

      order.sort((a, b) => zs[a] - zs[b]);
      context.clearRect(0, 0, width, height);

      for (const index of order) {
        const depth = (zs[index] + 1) / 2;
        const front = zs[index] > -0.02;
        const size = (front ? 2.1 : 1.3) + depth * 2.4;
        const alpha = front ? 0.34 + depth * 0.66 : 0.12 + depth * 0.18;
        context.beginPath();
        context.fillStyle = `rgba(247, 243, 236, ${alpha})`;
        context.arc(xs[index], ys[index], size, 0, Math.PI * 2);
        context.fill();

        if (index === lit) {
          context.beginPath();
          context.fillStyle = "rgba(255, 196, 128, 0.2)";
          context.arc(xs[index], ys[index], size + 7, 0, Math.PI * 2);
          context.fill();
          context.beginPath();
          context.fillStyle = "#ffffff";
          context.arc(xs[index], ys[index], size + 1.4, 0, Math.PI * 2);
          context.fill();
        }
      }

      if (!prefersReducedMotion) frame = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "80px" },
    );
    observer.observe(root);

    root.addEventListener("pointermove", onPointer, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    draw(performance.now());

    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      observerSize.disconnect();
      observer.disconnect();
      root.removeEventListener("pointermove", onPointer);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, [points, prefersReducedMotion]);

  return (
    <div
      ref={rootRef}
      className={`skill-sphere${prefersReducedMotion ? " is-still" : ""}`}
      aria-label="Skills"
    >
      <span className="skill-sphere__limb" aria-hidden />
      <canvas ref={canvasRef} className="skill-sphere__canvas" aria-hidden />
      <p className="skill-sphere__caption" data-side="below" aria-live="polite">
        <span>{items[0].group}</span>
        <strong>{items[0].skill}</strong>
      </p>
      <ul className="sr-only">
        {items.map((item) => (
          <li key={item.skill}>{item.skill}</li>
        ))}
      </ul>
    </div>
  );
}
