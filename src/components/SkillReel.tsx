"use client";

import { useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

const ringMotion = [
  { duration: "42s", reverse: false },
  { duration: "34s", reverse: true },
  { duration: "28s", reverse: false },
  { duration: "22s", reverse: true },
];

export function SkillReel() {
  const prefersReducedMotion = useReducedMotion();
  const [active, setActive] = useState<string | null>(null);
  const count = portfolio.skillGroups.reduce(
    (total, group) => total + group.skills.length,
    0,
  );

  return (
    <div
      className={`skill-cosmos${prefersReducedMotion ? " is-still" : ""}`}
      aria-label="Skills"
    >
      {portfolio.skillGroups.map((group, ringIndex) => {
        const motion = ringMotion[ringIndex] ?? ringMotion[0];

        return (
          <div
            key={group.id}
            className={`skill-cosmos__ring${motion.reverse ? " is-reverse" : ""}`}
            style={
              {
                "--ring": String(ringIndex),
                "--dur": motion.duration,
              } as CSSProperties
            }
          >
            {group.skills.map((skill, index) => (
              <button
                key={skill}
                type="button"
                className="skill-cosmos__star"
                style={
                  {
                    "--a": `${(360 / group.skills.length) * index}deg`,
                  } as CSSProperties
                }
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
          </div>
        );
      })}

      <div className="skill-cosmos__core">
        <p>Skills</p>
        <strong>{active ?? `${count} in orbit`}</strong>
      </div>

      <p className="sr-only">
        {portfolio.skillGroups
          .map((group) => `${group.title}: ${group.skills.join(", ")}`)
          .join(". ")}
      </p>
    </div>
  );
}
