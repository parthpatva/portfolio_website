"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

const skills = portfolio.skillGroups.flatMap((group) => group.skills);

export function SkillReel({ still }: { still: boolean }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const current = skills[index] ?? skills[0];
  const lap = String(index + 1).padStart(2, "0");
  const total = String(skills.length).padStart(2, "0");

  useEffect(() => {
    if (still || paused) return;
    const id = window.setInterval(() => {
      setIndex((value) => (value + 1) % skills.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [paused, still]);

  return (
    <div
      className={`pass-line${still ? " is-still" : ""}${paused ? " is-paused" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <ul className="sr-only">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <div className="pass-line__rail" aria-hidden>
        <span className="pass-line__marker" />
      </div>

      <div className="pass-line__readout">
        <p className="pass-line__skill" aria-live="polite">
          {current}
        </p>
        <p className="pass-line__count">
          {lap}
          <span>{total}</span>
        </p>
        <div className="pass-line__steps">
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
    </div>
  );
}
