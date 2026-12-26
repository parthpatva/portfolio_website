"use client";

import type { CSSProperties } from "react";
import { portfolio } from "@/data/portfolio";

const SKILLS = portfolio.skillGroups.flatMap((group) => group.skills);

const DUST = Array.from({ length: 52 }, (_, index) => ({
  x: (index * 37 + 11) % 100,
  y: (index * 53 + 7) % 100,
  size: 1 + (index % 3),
  delay: (index % 8) * 0.35,
}));

export function SkillCosmos() {
  const rows = Math.ceil(SKILLS.length / 2) - 1;

  return (
    <>
      <div className="skill-cosmos" aria-hidden>
        <div className="skill-cosmos__dust">
          {DUST.map((star, index) => (
            <span
              key={index}
              style={
                {
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: star.size,
                  height: star.size,
                  animationDelay: `${star.delay}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <ul className="skill-cosmos__sky">
          {SKILLS.map((skill, index) => {
            const side = index % 2 === 0 ? "left" : "right";
            const row = Math.floor(index / 2);
            const y = 15 + (row / rows) * 70;
            const inset = 2.5 + (row % 3) * 2.2;

            return (
              <li
                key={skill}
                className={`skill-cosmos__star skill-cosmos__star--${side}`}
                style={
                  {
                    top: `${y}%`,
                    [side]: `${inset}%`,
                    animationDelay: `${(index % 6) * 0.4}s`,
                  } as CSSProperties
                }
              >
                <span className="skill-cosmos__mark" />
                {skill}
              </li>
            );
          })}
        </ul>
      </div>

      <ul className="skill-cosmos__band" aria-label="Skills">
        {SKILLS.map((skill) => (
          <li key={skill}>
            <span className="skill-cosmos__mark" aria-hidden />
            {skill}
          </li>
        ))}
      </ul>
    </>
  );
}
