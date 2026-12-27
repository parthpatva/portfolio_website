"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

type Point = { x: number; y: number; z: number };

const skills = portfolio.skillGroups.flatMap((group) => group.skills);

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
    () => skills.map((_, index) => spherePoint(index, skills.length)),
    [],
  );
  const [active, setActive] = useState<string | null>(null);
  const [facing, setFacing] = useState(skills[0]);
  const activeRef = useRef<string | null>(null);
  const facingRef = useRef(skills[0]);
  activeRef.current = active;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const nodes = Array.from(
      root.querySelectorAll<HTMLButtonElement>(".skill-sphere__point"),
    );
    let frame = 0;
    let tiltX = 0.42;
    let tiltY = 0;
    let targetTiltX = 0.42;
    let targetTiltY = 0;

    const onPointer = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      targetTiltY = ((event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 0.55;
      targetTiltX =
        0.42 +
        ((event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 0.35;
    };

    const tick = (now: number) => {
      const rect = root.getBoundingClientRect();
      const radius = rect.width * 0.31;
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

      nodes.forEach((node, index) => {
        const point = points[index];
        const x1 = point.x * cosY + point.z * sinY;
        const z1 = -point.x * sinY + point.z * cosY;
        const y2 = point.y * cosX - z1 * sinX;
        const z2 = point.y * sinX + z1 * cosX;
        const depth = (z2 + 1) / 2;
        const front = z2 > -0.08;
        if (z2 > frontZ) {
          frontZ = z2;
          frontIndex = index;
        }
        node.style.transform = `translate3d(${cx + x1 * radius}px, ${cy + y2 * radius}px, 0) translate(-50%, -50%) scale(${0.7 + depth * 0.9})`;
        node.style.opacity = String(0.28 + depth * 0.72);
        node.style.zIndex = String(Math.round(depth * 40));
        node.style.pointerEvents = front ? "auto" : "none";
        node.tabIndex = front ? 0 : -1;
      });

      const nextFacing = skills[frontIndex];
      if (!activeRef.current && frontZ > 0.45 && facingRef.current !== nextFacing) {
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
      {skills.map((skill) => (
        <button
          key={skill}
          type="button"
          className="skill-sphere__point"
          aria-label={skill}
          onMouseEnter={() => setActive(skill)}
          onFocus={() => setActive(skill)}
          onClick={() => setActive(skill)}
          onMouseLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
        >
          <i />
        </button>
      ))}
      <p className="skill-sphere__caption" aria-live="polite">
        {active ?? facing}
      </p>
      <p className="sr-only">
        {portfolio.skillGroups
          .map((group) => `${group.title}: ${group.skills.join(", ")}`)
          .join(". ")}
      </p>
    </div>
  );
}
