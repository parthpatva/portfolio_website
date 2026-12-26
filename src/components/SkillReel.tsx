"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

const skills = portfolio.skillGroups.flatMap((group) => group.skills);

export function SkillReel({ still }: { still: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = skills[index] ?? skills[0];

  useEffect(() => {
    if (still || paused) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % skills.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, [paused, still]);

  return (
    <div
      className="skill-credit"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ul className="sr-only">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <p className="skill-credit__label">Skills</p>
      <p className="skill-credit__now" aria-live="polite">
        {current}
      </p>
      <div className="skill-credit__steps">
        <button
          type="button"
          aria-label="Previous skill"
          onClick={() =>
            setIndex((value) => (value - 1 + skills.length) % skills.length)
          }
        >
          Prev
        </button>
        <button
          type="button"
          aria-label="Next skill"
          onClick={() => setIndex((value) => (value + 1) % skills.length)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
