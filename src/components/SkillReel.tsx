"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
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
  const points = useMemo(
    () => items.map((_, index) => spherePoint(index, items.length)),
    [],
  );
  const [active, setActive] = useState<string | null>(null);
  const [facing, setFacing] = useState(items[0].skill);
  const activeRef = useRef<string | null>(null);
  const facingRef = useRef(items[0].skill);
  activeRef.current = active;

  const shown = items.find((item) => item.skill === (active ?? facing)) ?? items[0];

  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".skill-sphere__point"),
    );
    const caption = root.querySelector<HTMLElement>(".skill-sphere__caption");
    let frame = 0;
    let tiltX = 0.38;
    let tiltY = 0;
    let targetTiltX = 0.38;
    let targetTiltY = 0;

    const onPointer = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      targetTiltY =
        ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.5;
      targetTiltX =
        0.38 +
        ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.32;
    };

    const tick = (now: number) => {
      const rect = root.getBoundingClientRect();
      const radius = rect.width * 0.4;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      tiltX += (targetTiltX - tiltX) * 0.06;
      tiltY += (targetTiltY - tiltY) * 0.06;

      const spin = prefersReducedMotion
        ? 0.7
        : (now / (activeRef.current ? 64000 : 26000)) * Math.PI * 2;
      const cosY = Math.cos(spin + tiltY);
      const sinY = Math.sin(spin + tiltY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      let frontIndex = 0;
      let frontZ = -2;
      let labelX = cx;
      let labelY = cy;
      const focus = activeRef.current;

      nodes.forEach((node, index) => {
        const point = points[index];
        const x1 = point.x * cosY + point.z * sinY;
        const z1 = -point.x * sinY + point.z * cosY;
        const y2 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2;
        const front = z2 > -0.02;
        const x = cx + x1 * radius;
        const y = cy + y2 * radius;
        if (z2 > frontZ) {
          frontZ = z2;
          frontIndex = index;
        }
        node.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${0.42 + depth * 1.25})`;
        node.style.opacity = String(front ? 0.34 + depth * 0.66 : 0.12 + depth * 0.2);
        node.style.zIndex = String(Math.round(depth * 40));
        node.style.pointerEvents = front ? "auto" : "none";
        node.tabIndex = front ? 0 : -1;
      });

      const litIndex = focus
        ? items.findIndex((item) => item.skill === focus)
        : frontIndex;
      nodes.forEach((node, index) => {
        node.classList.toggle("is-lit", index === litIndex);
      });
      const litMatch = nodes[litIndex]?.style.transform.match(
        /translate3d\(([-\d.]+)px, ([-\d.]+)px/,
      );
      if (litMatch) {
        labelX = Number(litMatch[1]);
        labelY = Number(litMatch[2]);
      }

      if (caption) {
        const capWidth = caption.offsetWidth;
        const left = Math.min(
          rect.width - capWidth / 2 - 8,
          Math.max(capWidth / 2 + 8, labelX),
        );
        const below = labelY < rect.height - 72;
        caption.style.left = `${left}px`;
        caption.style.top = `${labelY + (below ? 16 : -16)}px`;
        caption.dataset.side = below ? "below" : "above";
      }

      const nextFacing = items[frontIndex].skill;
      if (!focus && frontZ > 0.42 && facingRef.current !== nextFacing) {
        facingRef.current = nextFacing;
        setFacing(nextFacing);
      }

      frame = requestAnimationFrame(tick);
    };

    root.addEventListener("pointermove", onPointer);
    tick(performance.now());

    return () => {
      root.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(frame);
    };
  }, [points, prefersReducedMotion]);

  return (
    <div
      ref={rootRef}
      className={`skill-sphere${prefersReducedMotion ? " is-still" : ""}`}
      aria-label="Skills"
    >
      <span className="skill-sphere__limb" aria-hidden />
      {items.map((item) => (
        <button
          key={item.skill}
          type="button"
          className="skill-sphere__point"
          aria-label={item.skill}
          onMouseEnter={() => setActive(item.skill)}
          onFocus={() => setActive(item.skill)}
          onClick={() => setActive(item.skill)}
          onMouseLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
        >
          <i />
        </button>
      ))}
      <p className="skill-sphere__caption" data-side="below" aria-live="polite">
        <span>{shown.group}</span>
        <strong>{shown.skill}</strong>
      </p>
      <p className="sr-only">
        {portfolio.skillGroups
          .map((group) => `${group.title}: ${group.skills.join(", ")}`)
          .join(". ")}
      </p>
    </div>
  );
}
