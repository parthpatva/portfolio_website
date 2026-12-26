"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

function evenPlaces(count: number) {
  const leftCount = Math.ceil(count / 2);
  const columns = 3;
  const rows = Math.ceil(leftCount / columns);
  const places: { x: number; y: number }[] = [];

  const fill = (side: "left" | "right", total: number) => {
    for (let index = 0; index < total; index += 1) {
      const column = index % columns;
      const row = Math.floor(index / columns);
      const x =
        side === "left" ? 6 + column * 6.5 : 94 - column * 6.5;
      const y = rows === 1 ? 50 : 18 + (row * 64) / (rows - 1);
      places.push({ x, y });
    }
  };

  fill("left", leftCount);
  fill("right", count - leftCount);
  return places;
}

export function SkillCosmos() {
  const prefersReducedMotion = useReducedMotion();
  const labelId = useId();
  const skills = useMemo(
    () => portfolio.skillGroups.flatMap((group) => group.skills),
    [],
  );
  const places = useMemo(() => evenPlaces(skills.length), [skills.length]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setSlot(document.getElementById("skill-now"));
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || paused || skills.length === 0) return;
    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % skills.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion, skills.length]);

  const current = skills[active] ?? skills[0];

  return (
    <div className="skill-sky">
      <ul className="sr-only" aria-labelledby={labelId}>
        <li id={labelId}>Skills</li>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <div className="skill-sky__field">
        {skills.map((skill, index) => {
          const place = places[index];
          const lit = index === active;
          return (
            <button
              key={skill}
              type="button"
              className={`skill-sky__star${lit ? " is-lit" : ""}`}
              style={{ left: `${place.x}%`, top: `${place.y}%` }}
              aria-label={skill}
              aria-pressed={lit}
              tabIndex={-1}
              onMouseEnter={() => {
                setPaused(true);
                setActive(index);
              }}
              onMouseLeave={() => setPaused(false)}
              onClick={() => setActive(index)}
            >
              <span className="skill-cosmos__mark" />
              <span className="skill-sky__name">{skill}</span>
            </button>
          );
        })}
      </div>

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
