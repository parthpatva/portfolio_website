"use client";

import { useReducedMotion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

const SKILLS = portfolio.skillGroups.flatMap((group) => group.skills);

function SkillLine({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="skill-pulse__line" aria-hidden={hidden || undefined}>
      {SKILLS.map((skill) => (
        <li key={skill} className="skill-pulse__item">
          {skill}
          <span className="skill-pulse__dot" aria-hidden>
            /
          </span>
        </li>
      ))}
    </ul>
  );
}

export function SkillPulse() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      className={`skill-pulse${prefersReducedMotion ? " is-still" : ""}`}
      aria-label="Skills"
    >
      <div className="skill-pulse__track">
        <SkillLine />
        {prefersReducedMotion ? null : <SkillLine hidden />}
      </div>
    </section>
  );
}
