"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

const PLACES = [
  { x: 7, y: 18 },
  { x: 15, y: 28 },
  { x: 5, y: 40 },
  { x: 12, y: 52 },
  { x: 8, y: 66 },
  { x: 16, y: 76 },
  { x: 6, y: 86 },
  { x: 18, y: 16 },
  { x: 11, y: 34 },
  { x: 17, y: 46 },
  { x: 4, y: 58 },
  { x: 14, y: 62 },
  { x: 9, y: 74 },
  { x: 19, y: 84 },
  { x: 13, y: 22 },
  { x: 93, y: 18 },
  { x: 85, y: 28 },
  { x: 95, y: 40 },
  { x: 88, y: 52 },
  { x: 92, y: 66 },
  { x: 84, y: 76 },
  { x: 94, y: 84 },
  { x: 82, y: 16 },
  { x: 89, y: 34 },
  { x: 83, y: 46 },
  { x: 96, y: 58 },
  { x: 86, y: 62 },
  { x: 91, y: 74 },
  { x: 81, y: 84 },
  { x: 87, y: 22 },
] as const;

export function SkillCosmos() {
  const prefersReducedMotion = useReducedMotion();
  const labelId = useId();
  const skills = useMemo(
    () => portfolio.skillGroups.flatMap((group) => group.skills),
    [],
  );
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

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
          const place = PLACES[index] ?? PLACES[index % PLACES.length];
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

      <p className="skill-sky__now" aria-live="polite">
        <span className="skill-cosmos__mark" aria-hidden />
        <span>{current}</span>
      </p>
    </div>
  );
}
